import { useEffect } from "react";

import { useFetcher, useLoaderData } from "react-router-dom";

import { getOrder, updateOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import { OrderItem } from "../";
import { Button } from "../../ui";

function Order() {
  const data = useLoaderData();
  const fetcher = useFetcher();

  const {
    id,
    status,
    priority,
    cart,
    estimatedDelivery,
    priorityPrice,
    orderPrice,
  } = data;
  const totalPrice = priorityPrice + orderPrice;

  useEffect(
    function () {
      if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu");
    },
    [fetcher],
  );

  return (
    <div className="px-3 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">Order #{id} status</h2>
        <div className="space-x-2">
          {priority && (
            <span className="inline-block rounded-full bg-red-500 px-3 py-1 text-sm tracking-wide text-red-50 uppercase">
              Priority
            </span>
          )}
          <span className="inline-block rounded-full bg-green-500 px-3 py-1 text-sm tracking-wide text-red-50 uppercase">
            {status} order
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between bg-stone-200 px-6 py-5">
        <span className="font-medium">
          {calcMinutesLeft(estimatedDelivery) > 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </span>
        <span className="text-xs text-stone-500">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </span>
      </div>

      <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
        {cart.map((item) => (
          <OrderItem
            key={item.pizzaId}
            isLoadingIngredients={fetcher.state === "loading"}
            ingredients={
              fetcher?.data?.length > 0
                ? (fetcher.data.find((pizza) => pizza.id === item.pizzaId)
                    .ingredients ?? [])
                : []
            }
            {...item}
          />
        ))}
      </ul>

      <div className="mt-8 flex flex-col space-y-2 bg-stone-200 px-6 py-5 text-sm">
        <span className="font-medium text-stone-600">
          Price pizza: {formatCurrency(orderPrice)}
        </span>
        {priorityPrice ? (
          <span className="font-medium text-stone-600">
            Price priority: {formatCurrency(priorityPrice)}
          </span>
        ) : null}
        <span className="text-base font-semibold">
          To pay on delivery: {formatCurrency(totalPrice)}
        </span>
      </div>

      {!priority ? (
        <div className="mt-8 text-right">
          <fetcher.Form method="PATCH">
            <Button buttonType="submit" type="primary">
              Make priority
            </Button>
          </fetcher.Form>
        </div>
      ) : null}
    </div>
  );
}

export default Order;

export async function loader({ params }) {
  const data = await getOrder(params.orderId);
  return data;
}

export async function action({ params }) {
  const data = { priority: true };
  const { orderId } = params;
  await updateOrder(orderId, data);
  return null;
}

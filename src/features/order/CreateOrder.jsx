import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";

import { Button, LinkButton } from "../../ui";
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress, getUser, getUsername } from "../user/userSlice";
import { clearCart, getCart, getCartTotalPrice } from "../cart/cartSlice";
import store from "../../store";
import { createOrder } from "../../services/apiRestaurant";

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);

  const formErrors = useActionData();

  const username = useSelector(getUsername);
  const {
    status: addressLoadingStatus,
    address,
    error,
    position,
  } = useSelector(getUser);
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getCartTotalPrice);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const isAddressLoading = addressLoadingStatus === "loading";
  const isSubmitting = navigation.state === "submitting";

  if (!cart.length) {
    return (
      <div className="px-3 py-3">
        <LinkButton />
        <p className="mt-4 font-medium">
          Your cart is still empty. Start adding some pizzas! 🍕
        </p>
      </div>
    );
  }

  return (
    <div className="px-3 py-6">
      <h2 className="mb-6 text-xl font-medium">Ready to order? Let's go!</h2>

      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:space-x-2">
          <label className="md:sm:basis-40">First name</label>
          <div className="grow">
            <input
              type="text"
              name="customer"
              className="w-full rounded-full border border-stone-200 px-4 py-2 text-sm transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none md:text-base"
              defaultValue={username}
              required
            />
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:space-x-2">
          <label className="md:sm:basis-40">Phone number</label>
          <div className="grow space-y-2">
            <input
              type="text"
              name="phone"
              className="w-full rounded-full border border-stone-200 px-4 py-2 text-sm transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none md:text-base"
              required
            />
            {formErrors?.phone && (
              <p className="rounded-md bg-red-100 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 md:flex-row md:items-center md:space-x-2">
          <label className="md:sm:basis-40">Address</label>
          <div className="grow space-y-2">
            <input
              type="text"
              name="address"
              className="w-full rounded-full border border-stone-200 px-4 py-2 text-sm transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none md:text-base"
              defaultValue={address ? address : ""}
              required
            />
            {error && (
              <p className="rounded-md bg-red-100 p-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>
          <span className="absolute top-[3px] right-[3px] md:top-[3px] md:right-[12px]">
            {(address === "" || addressLoadingStatus === "error") && (
              <Button
                disabled={isAddressLoading || isSubmitting}
                onClick={() => dispatch(fetchAddress())}
                type="small"
              >
                Get position
              </Button>
            )}
          </span>
        </div>

        <div className="mb-12 flex items-center gap-4">
          <input
            className="h-6 w-6 accent-yellow-400 transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={`latitude=${position.latitude},longitude=${position.longitude}`}
          />
          <Button
            disabled={isAddressLoading || isSubmitting}
            buttonType="submit"
            type="primary"
          >
            Order now for{" "}
            {formatCurrency(
              withPriority
                ? totalCartPrice + totalCartPrice * 0.2
                : totalCartPrice,
            )}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default CreateOrder;

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const errors = {};

  if (!isValidPhone(data.phone)) {
    errors.phone =
      "Please give us your correct phone number. We might need to contact you.";
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  const newOrder = {
    ...data,
    priority: data.priority === "true",
    cart: JSON.parse(data.cart),
  };

  const order = await createOrder(newOrder);

  store.dispatch(clearCart());

  return redirect(`/order/${order.id}`);
}

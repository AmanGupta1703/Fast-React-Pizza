import { useSelector } from "react-redux";

import { Button, LinkButton } from "../../ui";
import CartItem from "./CartItem";
import { getUsername } from "../user/userSlice";
import { getCart } from "./cartSlice";

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  const username = useSelector(getUsername);
  const cart = useSelector(getCart);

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
    <div className="px-3 py-3">
      <LinkButton />

      <h2 className="mt-6 text-xl font-medium">Your cart, {username}</h2>

      <ul className="divide-y divide-stone-200 border-b border-stone-200">
        {cart.map((item) => (
          <CartItem key={item.pizzaId} {...item} />
        ))}
      </ul>

      <div className="mt-6 flex items-center space-x-4">
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>

        <Button type="secondary">Clear Cart</Button>
      </div>
    </div>
  );
}

export default Cart;

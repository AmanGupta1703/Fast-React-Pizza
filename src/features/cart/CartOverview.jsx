import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { formatCurrency } from "../../utils/helpers";
import { getCart, getCartItemQuantity, getCartTotalPrice } from "./cartSlice";

function CartOverview() {
  const cart = useSelector(getCart);
  const totalCartItemQuantity = useSelector(getCartItemQuantity);
  const totalCartPrice = useSelector(getCartTotalPrice);

  if (!cart.length) return null;

  return (
    <div className="flex items-center justify-between bg-stone-800 px-3 py-4 text-stone-100 uppercase xl:px-6">
      <p className="space-x-3 md:space-x-6">
        <span>{totalCartItemQuantity} pizza(s)</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>
      <Link to="/cart">Open Cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;

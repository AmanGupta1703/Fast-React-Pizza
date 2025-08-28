import { formatCurrency } from "../../utils/helpers";
import { UpdateCartQuantity } from "../";
import { Button } from "../../ui";

function CartItem({ ...props }) {
  const { pizzaId, name, quantity, unitPrice, totalPrice } = props;

  return (
    <li className="flex flex-col space-y-0.5 py-3 md:flex-row md:items-center md:justify-between">
      <span className="text-sm md:text-base">
        {quantity} &times; {name}
      </span>

      <div className="flex items-center justify-between space-x-4 md:space-x-6">
        <span className="text-sm font-semibold">
          {formatCurrency(unitPrice)}
        </span>
        <UpdateCartQuantity quantity={quantity} pizzaId={pizzaId} />
        <Button type="small">Delete</Button>
      </div>
    </li>
  );
}

export default CartItem;

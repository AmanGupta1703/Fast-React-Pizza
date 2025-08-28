import { formatCurrency } from "../../utils/helpers";

function OrderItem({ isLoadingIngredients, ingredients, ...props }) {
  const { pizzaId, name, quantity, unitPrice, totalPrice } = props;

  return (
    <li className="flex items-center justify-between py-3 text-sm">
      <p className="flex flex-col space-y-1">
        <span>
          <span className="font-bold">{quantity}&times;</span> {name}
        </span>
        <span className="text-stone-500 capitalize italic">
          {isLoadingIngredients ? "Loading..." : ingredients.join(", ")}
        </span>
      </p>
      <span className="self-start font-bold">{formatCurrency(totalPrice)}</span>
    </li>
  );
}

export default OrderItem;

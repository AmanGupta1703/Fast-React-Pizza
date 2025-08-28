import { useDispatch, useSelector } from "react-redux";

import { Button } from "../../ui";
import { formatCurrency } from "../../utils/helpers";
import { addItem, getCartItemQuantityById } from "../cart/cartSlice";
import { UpdateCartQuantity } from "../";

function MenuItem({ ...props }) {
  const { id, name, unitPrice, imageUrl, ingredients, soldOut } = props;

  const dispatch = useDispatch();
  const totalCartItemQuantity = useSelector(getCartItemQuantityById(id));

  function onAddCartItem() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newItem));
  }

  return (
    <li className="flex space-x-4 py-2">
      <img
        className={`h-24 ${soldOut ? "opacity-50 grayscale" : ""}`}
        src={imageUrl}
        alt={name}
      />
      <div className="flex grow flex-col pt-0.5">
        <h2 className="font-medium">{name}</h2>
        <span className="text-sm text-stone-500 capitalize italic">
          {ingredients.join(", ")}
        </span>

        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <>
              <span className="text-sm">{formatCurrency(unitPrice)}</span>
              <div className="flex items-center space-x-3 md:space-x-5">
                {totalCartItemQuantity < 1 && (
                  <Button type="small" onClick={onAddCartItem}>
                    Add to cart
                  </Button>
                )}
                {totalCartItemQuantity >= 1 && (
                  <>
                    <UpdateCartQuantity
                      pizzaId={id}
                      quantity={totalCartItemQuantity}
                    />
                    <Button type="small">Delete</Button>
                  </>
                )}
              </div>
            </>
          ) : (
            <span className="text-sm font-medium text-stone-500 uppercase">
              Sold out
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;

import { useDispatch } from "react-redux";

import { Button } from "../../ui";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";

function UpdateCartQuantity({ pizzaId, quantity }) {
  const dispatch = useDispatch();

  return (
    <div className="space-x-3 md:space-x-4">
      <Button
        type="round"
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
      >
        -
      </Button>
      <span className="text-sm font-medium">{quantity}</span>
      <Button
        type="round"
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
      >
        +
      </Button>
    </div>
  );
}

export default UpdateCartQuantity;

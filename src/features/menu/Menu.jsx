import { useLoaderData } from "react-router-dom";

import { getMenu } from "../../services/apiRestaurant";
import { MenuItem } from "../";

function Menu() {
  const data = useLoaderData();

  return (
    <ul className="divide-y divide-stone-200 px-3">
      {data.map((item) => (
        <MenuItem key={item.id} {...item} />
      ))}
    </ul>
  );
}

export default Menu;

export async function loader() {
  const data = await getMenu();
  return data;
}

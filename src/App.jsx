import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { AppLayout, Home } from "./ui";
import {
  Cart,
  CreateOrder,
  createOrderAction,
  Menu,
  menuLoader,
  Order,
  orderAction,
  orderLoader,
} from "./features";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: menuLoader,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: createOrderAction,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: orderLoader,
        action: orderAction,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

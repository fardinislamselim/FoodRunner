import { createBrowserRouter } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import SingUp from "../pages/auth/SingUp";

const router = createBrowserRouter([
  {
    path: "auth",
    Component: AuthLayout,
    children: [
      {
        path: "singup",
        Component: SingUp,
      },
    ],
  },
]);


export default router
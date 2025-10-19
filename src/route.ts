import type { RouteObject } from "react-router";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import { createBrowserRouter } from "react-router";
import { NotFound } from "./pages/shared/NotFound";
import UserList from "./pages/admin/UserList";
import UserCreate from "./pages/admin/UserCreate";
import UserUpdate from "./pages/admin/UserUpdate";

const routes: RouteObject[] = [
  {
    path: "auth/login",
    Component: Login,
  },
  {
    path: "auth/register",
    Component: Register,
  },
  {
    path: "admin",
    children: [
      {
        path: "user/list",
        Component: UserList,
      },
      {
        path: "user/create",
        Component: UserCreate,
      },
      {
        path: "user/update/:id",
        Component: UserUpdate,
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
];

const router = createBrowserRouter(routes);

export default router;

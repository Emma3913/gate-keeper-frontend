import { createBrowserRouter } from "react-router-dom";

import ProtectedRoute from "@/shared/components/ProtectedRoute";

// Pages

import AuthPage from "@/shared/pages/AuthPage";
import NotFoundPage from "@/shared/pages/NotFound";
import InitialView from "@/shared/pages/InitialView";
import RolesPage from "@/shared/pages/RolesPage";
import UsersPage from "@/shared/pages/UsersPage";
import PermissionsPage from "@/shared/pages/PermissionsPage";
import SettingsPage from "@/shared/pages/SettingsPage";
import { Index } from "@/shared/pages/Index";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthPage />,
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Index />,

        children: [
          {
            index: true,
            element: <InitialView />,
          },
          {
            path: "roles",
            element: <RolesPage />,
          },
          {
            path: "users",
            element: <UsersPage />,
          },
          {
            path: "permissions",
            element: <PermissionsPage />,
          },
          {
            path: "settings",
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },

  // 404
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

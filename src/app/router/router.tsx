import { createBrowserRouter } from "react-router-dom";

import NotFoundPage from "@/shared/pages/NotFound";
import Index from "@/shared/pages/Index";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

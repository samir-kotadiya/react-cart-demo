import { createBrowserRouter } from "react-router-dom";
import RootLayout, { rootLoader } from "./layout/RootLayout";
import Login, { action as loginAction } from "./pages/Login";
import Register, { action as registerAction } from "./pages/Register";
import Profile, { action as profileAction } from "./pages/Profile";

import ProductList, { loader as productLoader } from "./pages/products/ProductList";
import AddProduct, { action as addProductAction } from "./pages/products/AddProduct";
import EditProduct, { loader as editLoader, action as editAction } from "./pages/products/EditProduct";
import { protectedLoader, publicLoader, requireAdmin } from "./auth/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    id: 'root',
    loader: rootLoader,
    children: [
      { path: "login", element: <Login />, loader: publicLoader, action: loginAction },
      { path: "register", element: <Register />, loader: publicLoader, action: registerAction },
      { path: "profile", element: <Profile />, loader: protectedLoader, action: profileAction },

      {
        path: "products",
        loader: protectedLoader,
        children: [
          { index: true, element: <ProductList />, loader: productLoader },
          { path: "new", element: <AddProduct />, loader: requireAdmin, action: addProductAction },
          { path: ":id/edit", element: <EditProduct />, loader: editLoader, action: editAction },
        ],
      },
    ],
  },
]);
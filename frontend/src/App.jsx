import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Products from "./pages/products.jsx"
import MainLayout from "./layouts/mainLayout.jsx"
import Home from "./pages/Home.jsx"
import ProductDetails from "./pages/ProductDetails.jsx";
import { Toaster } from "sonner"
import Cart from "./pages/Cart.jsx"
import Register from "./pages/Register.jsx"
import Login from "./pages/Login.jsx"
import ProtectedRoute from "./components/ProtectedRoute"
import AdminDashboard from "./pages/AdminDashboard.jsx"
import AdminProducts from "./pages/AdminProducts.jsx"
import AdminLayout from "./layouts/AdminLayout.jsx"
import EditProduct from "./pages/EditProduct.jsx";
import AdminCategories from "./pages/AdminCategories.jsx";
import AdminOrders from "./pages/AdminOrder.jsx";
import AdminOrderDetails from "./pages/AdminOrderDetails.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import AdminProductDetails from "./pages/AdminProductDetails.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import NewProduct from "./pages/NewProduct.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

const router = createBrowserRouter([
  // Customer layout
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:productId",
        element: <ProductDetails />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "order-confirmation",
        element: <OrderConfirmation />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        element: <ProtectedRoute allowedRoles={["customer"]} />,
        children: [
          {
            path: "checkout",
            element: <Checkout />,
          },
          {
            path: "my-orders",
            element: <MyOrders />,
          },
        ],
      },
    ],
  },

  // Admin layout
  {
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <AdminDashboard />,
          },
          {
            path: "products",
            element: <AdminProducts />,
          },
          {
            path: "products/new",
            element: <NewProduct />,
          },
          {
            path: "products/edit/:productId",
            element: <EditProduct />,
          },
          {
            path: "products/:productId",
            element: <AdminProductDetails />,
          },
          {
            path: "categories",
            element: <AdminCategories />,
          },
          {
            path: "orders",
            element: <AdminOrders />,
          },
          {
            path: "orders/:orderId",
            element: <AdminOrderDetails />,
          },
          {
            path: "users",
            element: <AdminUsers />,
          },
        ],
      },
    ],
  },

  // 404
  {
    path: "*",
    element: <h1 className="p-4 text-xl">404 - Page Not Found</h1>,
  },
]);

function App() {

  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </>
  )
}

export default App

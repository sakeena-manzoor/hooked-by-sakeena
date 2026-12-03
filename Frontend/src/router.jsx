import { createBrowserRouter, Navigate } from "react-router-dom";
import AdminMenu from "./AdminMenu.jsx";
import CustomerMenu from "./CustomerMenu.jsx";
import Home from "./assets/Home.jsx";
import AddProduct from "./forms/AddProduct.jsx";
import CheckoutForm from "./forms/CheckoutForm.jsx";
import CustomOrderForm from "./forms/CustomOrderForm.jsx";
import DeleteProduct from "./forms/DeleteProduct.jsx";
import FeedbackForm from "./forms/FeedbackForm.jsx";
import LoginForm from "./forms/LoginForm.jsx";
import ManageOrders from "./forms/ManageOrders.jsx";
import ReportIssue from "./forms/ReportIssue.jsx";
import RiderLogin from "./forms/RiderLogin.jsx";
import RiderSignUp from "./forms/RiderSignUp.jsx";
import SignupForm from "./forms/SignupForm.jsx";
import UpdateDeliveryStatus from "./forms/UpdateDeliveryStatus.jsx";
import UpdateProduct from "./forms/UpdateProduct.jsx";
import ViewProduct from "./forms/ViewProduct.jsx";
import RiderMenu from "./RiderMenu.jsx";
import AdminData from "./forms/AdminData.jsx";
import { clearAuthSession } from "./services/api.js";
import AdminLogin from "./forms/AdminLogin.jsx";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
  const loginPaths = {
    admin: "/admin-login",
    customer: "/login",
    rider: "/rider-login",
  };

  if (!token || userRole !== role) {
    clearAuthSession();
    return <Navigate to={loginPaths[role] || "/login"} replace />;
  }

  return children;
}

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/admin", element: <ProtectedRoute role="admin"><AdminMenu /></ProtectedRoute> },
  { path: "/add-product", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><AddProduct /></div></></ProtectedRoute> },
  { path: "/update-product", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><UpdateProduct /></div></></ProtectedRoute> },
  { path: "/delete-product", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><DeleteProduct /></div></></ProtectedRoute> },
  { path: "/view-product", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><ViewProduct /></div></></ProtectedRoute> },
  { path: "/manage-orders", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><ManageOrders /></div></></ProtectedRoute> },
  { path: "/admin/data", element: <ProtectedRoute role="admin"><><AdminMenu /><div className="container py-5"><AdminData /></div></></ProtectedRoute> },
  { path: "/admin-login", element: <><div className="container py-5"><AdminLogin /></div></> },
  { path: "/customer", element: <CustomerMenu /> },
  { path: "/login", element: <><CustomerMenu /><div className="container py-5"><LoginForm /></div></> },
  { path: "/signup", element: <><CustomerMenu /><div className="container py-5"><SignupForm /></div></> },
  { path: "/custom-order", element: <ProtectedRoute role="customer"><><CustomerMenu /><div className="container py-5"><CustomOrderForm /></div></></ProtectedRoute> },
  { path: "/checkout", element: <ProtectedRoute role="customer"><><CustomerMenu /><div className="container py-5"><CheckoutForm /></div></></ProtectedRoute> },
  { path: "/feedback", element: <ProtectedRoute role="customer"><><CustomerMenu /><div className="container py-5"><FeedbackForm /></div></></ProtectedRoute> },
  { path: "/rider", element: <Navigate to="/update-delivery-status" replace /> },
  { path: "/rider-login", element: <><RiderMenu /><div className="container py-5"><RiderLogin /></div></> },
  { path: "/rider-signin", element: <><RiderMenu /><div className="container py-5"><RiderSignUp /></div></> },
  { path: "/rider-signup", element: <><RiderMenu /><div className="container py-5"><RiderSignUp /></div></> },
  { path: "/update-delivery-status", element: <ProtectedRoute role="rider"><><RiderMenu /><div className="container py-5"><UpdateDeliveryStatus /></div></></ProtectedRoute> },
  { path: "/report-issue", element: <ProtectedRoute role="rider"><><RiderMenu /><div className="container py-5"><ReportIssue /></div></></ProtectedRoute> },
]);

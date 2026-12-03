import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const api = axios.create({ baseURL: API_URL });

export function clearAuthSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("customerName");
  localStorage.removeItem("riderId");
}

function getLoginPathForCurrentRoute() {
  const path = window.location.pathname;
  const adminRoutes = [
    "/admin",
    "/add-product",
    "/update-product",
    "/delete-product",
    "/view-product",
    "/manage-orders",
  ];
  const riderRoutes = ["/rider", "/update-delivery-status", "/report-issue"];
  const customerRoutes = ["/custom-order", "/checkout", "/feedback"];

  if (adminRoutes.some((route) => path === route || path.startsWith(`${route}/`))) {
    return "/admin-login";
  }
  if (riderRoutes.some((route) => path === route || path.startsWith(`${route}/`))) {
    return "/rider-login";
  }
  if (customerRoutes.includes(path)) {
    return "/login";
  }
  return null;
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const loginPath = getLoginPathForCurrentRoute();
    if (
      [401, 403].includes(error.response?.status) &&
      !url.includes("/login") &&
      !url.includes("/signup") &&
      loginPath
    ) {
      clearAuthSession();
      window.location.href = loginPath;
    }
    return Promise.reject(error);
  },
);

export async function addProductAxiosFunction(data) {
  console.log("addProductAxiosFunction called");
  const productData = { ...data,
    productImage: data.productImage[0].name,
  };
  return await api.post("/add_product", productData);
}

export async function getProductsAxiosFunction() {
  return await api.get("/add_product");
}

export async function updateProductAxiosFunction(id, data) {
  return await api.patch(`/add_product/${id}`, data);
}

export async function deleteProductAxiosFunction(id) {
  return await api.delete(`/add_product/${id}`);
}

export async function getOrdersAxiosFunction() {
  return await api.get("/orders");
}

export async function getCustomersAxiosFunction() {
  return await api.get("/customers");
}

export async function getCheckoutsAxiosFunction() {
  return await api.get("/customers/checkout");
}

export async function getFeedbackAxiosFunction() {
  return await api.get("/customers/feedback");
}

export async function getDeliveryIssuesAxiosFunction() {
  return await api.get("/riders/report-issue");
}

export async function updateOrderStatusAxiosFunction(id, orderStatus) {
  return await api.patch(`/orders/${id}/status`, { orderStatus });
}

export async function signupAxiosFunction(data) {
  return await api.post("/customers/signup", data);
}

export async function loginAxiosFunction(data) {
  return await api.post("/customers/login", data);
}

export async function placeOrderAxiosFunction(data) {
  return await api.post("/orders", data);
}

export async function checkoutAxiosFunction(data) {
  return await api.post("/customers/checkout", data);
}

export async function feedbackAxiosFunction(data) {
  return await api.post("/customers/feedback", data);
}

export async function riderLoginAxiosFunction(data) {
  return await api.post("/riders/login", data);
}

export async function adminLoginAxiosFunction(data) {
  return await api.post("/admins/login", data);
}

export async function riderSignupAxiosFunction(data) {
  return await api.post("/riders/signup", data);
}

export async function updateDeliveryStatusAxiosFunction(id, deliveryStatus) {
  return await api.patch(`/riders/orders/${id}/status`, { deliveryStatus });
}

export async function reportIssueAxiosFunction(data) {
  return await api.post("/riders/report-issue", data);
}
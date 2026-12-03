import { useCallback, useEffect, useState } from "react";
import {
  getCheckoutsAxiosFunction,
  getCustomersAxiosFunction,
  getDeliveryIssuesAxiosFunction,
  getFeedbackAxiosFunction,
  getOrdersAxiosFunction,
  getProductsAxiosFunction,
} from "../services/api.js";

const views = [
  {
    key: "products",
    label: "Products",
    columns: [
      { label: "Product", value: (item) => item.productName },
      { label: "Category", value: (item) => item.productCategory },
      { label: "Price", value: (item) => item.productPrice },
      { label: "Stock", value: (item) => item.productStock },
    ],
  },
  {
    key: "orders",
    label: "Orders",
    columns: [
      { label: "Customer", value: (item) => item.customerName },
      { label: "Product", value: (item) => item.productName },
      { label: "Quantity", value: (item) => item.orderQty },
      { label: "Request", value: (item) => item.orderDetails },
      { label: "Order status", value: (item) => item.orderStatus },
      { label: "Delivery status", value: (item) => item.deliveryStatus },
    ],
  },
  {
    key: "customers",
    label: "Customers",
    columns: [
      { label: "Name", value: (item) => item.signupName },
      { label: "Email", value: (item) => item.signupEmail },
    ],
  },
  {
    key: "checkouts",
    label: "Checkouts",
    columns: [
      { label: "Name", value: (item) => item.checkoutName },
      { label: "Phone", value: (item) => item.checkoutPhone },
      { label: "Address", value: (item) => item.checkoutAddress },
      { label: "Payment", value: (item) => item.checkoutPayment },
    ],
  },
  {
    key: "feedback",
    label: "Feedback",
    columns: [
      { label: "Name", value: (item) => item.feedbackName },
      { label: "Rating", value: (item) => item.feedbackRating },
      { label: "Comment", value: (item) => item.feedbackComment },
    ],
  },
  {
    key: "deliveryIssues",
    label: "Delivery issues",
    columns: [
      { label: "Order", value: (item) => item.issueOrder },
      { label: "Issue", value: (item) => item.issueType },
      { label: "Details", value: (item) => item.issueDetails },
    ],
  },
];

function AdminData() {
  const [data, setData] = useState({});
  const [activeView, setActiveView] = useState("products");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchData = useCallback(async () => {
    const [
      products,
      orders,
      customers,
      checkouts,
      feedback,
      deliveryIssues,
    ] = await Promise.all([
      getProductsAxiosFunction(),
      getOrdersAxiosFunction(),
      getCustomersAxiosFunction(),
      getCheckoutsAxiosFunction(),
      getFeedbackAxiosFunction(),
      getDeliveryIssuesAxiosFunction(),
    ]);

    return {
        products: products.data,
        orders: orders.data,
        customers: customers.data,
        checkouts: checkouts.data,
        feedback: feedback.data,
        deliveryIssues: deliveryIssues.data,
    };
  }, []);

  useEffect(() => {
    let isCurrent = true;

    fetchData()
      .then((records) => {
        if (isCurrent) {
          setData(records);
          setErrorMessage("");
        }
      })
      .catch((error) => {
        if (isCurrent) {
          console.error("Error loading admin data:", error);
          setErrorMessage(
            error.response?.data?.message || "Failed to load records. Please try again.",
          );
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [fetchData]);

  function handleRefresh() {
    setIsLoading(true);
    setErrorMessage("");
    fetchData()
      .then((records) => setData(records))
      .catch((error) => {
        console.error("Error loading admin data:", error);
        setErrorMessage(
          error.response?.data?.message || "Failed to load records. Please try again.",
        );
      })
      .finally(() => setIsLoading(false));
  }

  const currentView = views.find((view) => view.key === activeView);
  const currentRecords = data[activeView] || [];

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="mb-1">Store Data</h2>
          <p className="text-muted mb-0">View products, customers, and submitted records.</p>
        </div>
        <button
          type="button"
          className="btn btn-brand"
          onClick={handleRefresh}
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Refresh"}
        </button>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Record types">
        {views.map((view) => (
          <button
            key={view.key}
            type="button"
            className={`btn ${activeView === view.key ? "btn-brand" : "btn-outline-secondary"}`}
            role="tab"
            aria-selected={activeView === view.key}
            onClick={() => setActiveView(view.key)}
          >
            {view.label} ({data[view.key]?.length ?? 0})
          </button>
        ))}
      </div>

      {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}

      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="h5 mb-3">{currentView.label}</h3>
          {isLoading ? (
            <p className="mb-0" role="status">Loading records...</p>
          ) : currentRecords.length === 0 ? (
            <p className="text-muted mb-0">No {currentView.label.toLowerCase()} found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle mb-0">
                <thead>
                  <tr>
                    {currentView.columns.map((column) => (
                      <th key={column.label} scope="col">{column.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentRecords.map((record, index) => (
                    <tr key={record._id || `${activeView}-${index}`}>
                      {currentView.columns.map((column) => (
                        <td key={column.label}>{column.value(record) ?? "-"}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminData;

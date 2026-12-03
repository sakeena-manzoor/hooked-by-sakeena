import { useEffect, useState } from "react";
import { getProductsAxiosFunction } from "../services/api.js";

function ViewProduct() {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    getProductsAxiosFunction()
      .then((response) => setProducts(response.data))
      .catch((error) => {
        console.error("Error loading products:", error);
        setProductsError(error.response?.data?.message || "Failed to load products.");
      })
      .finally(() => setIsLoadingProducts(false));
  }, []);

  const selectedProduct = products.find(
    (product) => product._id === selectedProductId,
  );

  return (
    <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "600px" }}>
      <h3 className="mb-4">Admin: View Product</h3>
      {productsError && (
        <p className="text-danger" role="alert">{productsError}</p>
      )}
      {isLoadingProducts ? (
        <p role="status">Loading products...</p>
      ) : (
        <>
          {products.length === 0 ? (
            <p className="text-muted">No products found.</p>
          ) : (
            <div className="mb-4">
              <label htmlFor="viewProductSelect" className="form-label">
                Select Product
              </label>
              <select
                className="form-select"
                id="viewProductSelect"
                value={selectedProductId}
                onChange={(event) => setSelectedProductId(event.target.value)}
              >
                <option value="">Choose a product...</option>
                {products.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.productName}
                  </option>
                ))}
              </select>
            </div>
          )}

          {selectedProduct && (
            <div className="border rounded p-3">
              <img
                src={`/${encodeURIComponent(selectedProduct.productImage)}`}
                className="pattern-img mb-3"
                alt={selectedProduct.productName}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/pic1.png";
                }}
              />
              <h4 className="mb-3">{selectedProduct.productName}</h4>
              <p className="mb-2">
                <strong>Price:</strong> Rs. {selectedProduct.productPrice}
              </p>
              <p className="mb-2">
                <strong>Stock:</strong> {selectedProduct.productStock}
              </p>
              <p className="mb-0">
                <strong>Category:</strong> {selectedProduct.productCategory}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ViewProduct;

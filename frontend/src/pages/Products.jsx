import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
function Products({ search, addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  const urlSearch = params.get("search") || "";
  useEffect(() => {
    fetch("http://localhost:5001/api/products")
      .then((r) => {
        if (!r.ok) throw new Error("Could not get products");
        return r.json();
      })
      .then(setProducts)
      .catch(() => setError("Could not load products. Start the backend first."))
      .finally(() => setLoading(false));
  }, []);
  const shown = products.filter(
    (p) =>
      p.name.toLowerCase().includes((urlSearch || search || "").toLowerCase()) &&
      (!category || p.category === category),
  );
  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <h2>{category || "All Products"}</h2>
          <p>Choose a product you like</p>
        </div>
        <span>{shown.length} products</span>
      </div>
      {loading ? (
        <p className="empty-message">Loading products...</p>
      ) : error ? (
        <p className="empty-message">{error}</p>
      ) : (
        <div className="product-grid">
          {shown.map((p) => (
            <ProductCard key={p._id} product={p} addToCart={addToCart} />
          ))}
        </div>
      )}
      {!loading && !error && shown.length === 0 && (
        <p className="empty-message">No products found.</p>
      )}
    </div>
  );
}
export default Products;

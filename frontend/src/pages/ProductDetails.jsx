import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    setProduct(null);
    setError("");
    fetch(`http://localhost:5001/api/products/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Product not found");
        return r.json();
      })
      .then(setProduct)
      .catch(() => setError("Product not found."));
  }, [id]);
  if (error) return <p className="page-message">{error}</p>;
  if (!product) return <p className="page-message">Loading product...</p>;
  return (
    <div className="container details-layout">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="details-info">
        <p className="muted">{product.category}</p>
        <h1>{product.name}</h1>
        <span className="rating">{product.rating} ★</span>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>
        <p>{product.description}</p>
        <p>Available stock: {product.stock}</p>
        <button className="primary-button" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
export default ProductDetails;

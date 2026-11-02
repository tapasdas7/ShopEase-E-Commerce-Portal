
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
    return (
        <div className="product-card">

            <Link
                to={`/products/${product._id}`}
                className="product-image-wrap"
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
            </Link>

            <div className="product-info">

                <Link
                    to={`/products/${product._id}`}
                    className="product-name"
                >
                    {product.name}
                </Link>

                <span className="rating">
                    {product.rating || 4} ★
                </span>

                <div className="price-row">
                    <strong>₹{product.price}</strong>

                    {product.oldPrice > 0 && (
                        <del>₹{product.oldPrice}</del>
                    )}
                </div>

                <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default ProductCard;

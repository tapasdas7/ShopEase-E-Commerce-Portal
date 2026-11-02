
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const categories = ["Electronics", "Fashion", "Accessories", "Home"];

function Home({ search, addToCart }) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/api/products")
            .then((response) => {
                if (!response.ok) throw new Error("Could not load products");
                return response.json();
            })
            .then((data) => {
                setProducts(data);
            })
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    }, []);

    const shown = products.filter((product) =>
        product.name.toLowerCase().includes((search || "").toLowerCase())
    );

    return (
        <div className="container">
            <section className="hero">
                <div>
                    <p className="hero-small">SHOP SMART FOR EVERY DAY</p>
                    <h1>Shop smarter. Live better.</h1>
                    <p className="hero-description">
                        Discover useful products at prices you will love.
                    </p>
                    <Link to="/products" className="primary-button">Shop now</Link>
                </div>
            </section>

            <section className="section">
                <div className="section-heading">
                    <h2>Shop by Category</h2>
                    <Link to="/products">View all</Link>
                </div>
                <div className="category-cards">
                    {categories.map((category) => (
                        <Link
                            className="category-card"
                            to={`/products?category=${category}`}
                            key={category}
                        >
                            <strong>{category}</strong>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="section">
                <div className="section-heading">
                    <div>
                        <h2>Featured products</h2>
                        <p>Find something you will love</p>
                    </div>
                    <Link to="/products">View all →</Link>
                </div>
                {loading ? (
                    <p className="empty-message">Loading products...</p>
                ) : (
                    <div className="product-grid">

                        {shown.slice(0, 8).map((product) => (
                            <ProductCard key={product._id} product={product} addToCart={addToCart} />
                        ))}
                    </div>
                )}
                {!loading && shown.length === 0 && (
                    <p className="empty-message">No products available.</p>
                )}
            </section>
            <footer className="footer">
                <p>© 2026 ShopEase. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default Home;

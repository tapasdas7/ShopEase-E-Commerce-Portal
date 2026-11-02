import { Link } from "react-router-dom";
function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  return (
    <div className="container page-section">
      <h2>My Shopping Cart</h2>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Find something you like and add it to your cart.</p>
          <Link to="/products" className="primary-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((p, i) => (
              <div className="cart-item" key={`${p._id}-${i}`}>
                <img src={p.image} alt={p.name} />
                <div>
                  <h3>{p.name}</h3>
                  <strong>₹{p.price.toLocaleString("en-IN")}</strong>
                  <br />
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(i)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h3>Price Details</h3>
            <p>Total items: {cart.length}</p>
            <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
            <p className="muted">
              Checkout/payment is not included in this learning project.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
export default Cart;

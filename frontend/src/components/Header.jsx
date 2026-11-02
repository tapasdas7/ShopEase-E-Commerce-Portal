import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header({ setSearch, cartCount }) {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("search") || "";
  const [searchText, setSearchText] = useState(query);
  const [user, setUser] = useState(() => readStoredUser());

  useEffect(() => {
    setSearchText(query);
    setSearch(query);
  }, [query, setSearch]);

  useEffect(() => {
    function handleStorageChange() {
      setUser(readStoredUser());
    }

    handleStorageChange();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-change", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", handleStorageChange);
    };
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    const value = searchText.trim();
    setSearch(value);
    navigate(
      value ? `/products?search=${encodeURIComponent(value)}` : "/products",
    );
  }

  function logoutUser() {
    localStorage.removeItem("shopease-token");
    localStorage.removeItem("shopease-user");
    setUser(null);
    window.dispatchEvent(new Event("auth-change"));
  }

  return (
    <>
      <header className="main-header">
        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          ShopEase
        </Link>

        <form className="search-area" onSubmit={submitSearch}>
          <input
            type="text"
            placeholder="Search for products, brands..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setSearch(e.target.value);
            }}
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>

        <div className="header-actions">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={logoutUser}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">
                Login
              </Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}

          <Link to="/cart">Cart ({cartCount})</Link>
        </div>
      </header>

      <nav className="category-nav" aria-label="Main navigation">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">
          Home
        </Link>
        <Link
          className={
            location.pathname === "/products" && !location.search
              ? "active"
              : ""
          }
          to="/products"
        >
          All Products
        </Link>
        <Link
          className={location.pathname === "/about" ? "active" : ""}
          to="/about"
        >
          About
        </Link>
      </nav>
    </>
  );
}

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem("shopease-user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("shopease-user");
    return null;
  }
}

export default Header;

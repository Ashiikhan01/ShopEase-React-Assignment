import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">Shop<span>Ease</span></NavLink>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{cartCount}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}

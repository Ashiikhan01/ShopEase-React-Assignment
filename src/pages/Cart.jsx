import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, changeQuantity, totalPrice } = useCart();

  if (!cartItems.length) {
    return <section className="empty-state section"><div className="empty-icon">♡</div><h1>Your cart is empty</h1><p className="muted">Add a few products and they will appear here.</p><Link to="/products" className="primary-button">Browse products</Link></section>;
  }

  return (
    <section className="section">
      <p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info"><h3>{item.title}</h3><p>${item.price.toFixed(2)} each</p><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
              <div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button></div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="summary"><h2>Order summary</h2><div className="summary-row"><span>Items</span><span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span></div><div className="summary-row total"><span>Total</span><strong>${totalPrice.toFixed(2)}</strong></div><p className="muted tiny">Demo project: checkout/payment is not connected.</p><Link to="/products" className="primary-button full-button">Continue shopping</Link></aside>
      </div>
    </section>
  );
}

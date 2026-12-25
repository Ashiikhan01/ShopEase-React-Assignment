import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, image, category, rating } = product;

  return (
    <article className="product-card">
      <Link to={`/products/${id}`} className="image-wrap">
        <img src={image} alt={title} loading="lazy" />
      </Link>
      <div className="product-info">
        <p className="category">{category}</p>
        <Link to={`/products/${id}`} className="product-title">{title}</Link>
        <div className="rating">★ {rating?.rate ?? "N/A"} <span>({rating?.count ?? 0} reviews)</span></div>
        <div className="card-bottom">
          <strong>${price.toFixed(2)}</strong>
          <button onClick={() => addToCart(product)} className="small-button">Add</button>
        </div>
      </div>
    </article>
  );
}

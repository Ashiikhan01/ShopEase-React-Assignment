import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Product not found");
        return response.json();
      })
      .then((data) => setProduct(data))
      .catch(() => setError("This product could not be found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="status section">Loading product details...</p>;
  if (error || !product) return <p className="error section">{error || "Product not found."}</p>;

  const { title, image, price, description, category, rating } = product;
  return (
    <section className="detail-layout section">
      <div className="detail-image"><img src={image} alt={title} /></div>
      <div className="detail-info">
        <Link to="/products" className="text-link">← Back to products</Link>
        <p className="category detail-category">{category}</p>
        <h1>{title}</h1>
        <p className="rating">★ {rating?.rate} <span>({rating?.count} reviews)</span></p>
        <h2 className="detail-price">${price.toFixed(2)}</h2>
        <p className="description">{description}</p>
        <button className="primary-button" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </section>
  );
}

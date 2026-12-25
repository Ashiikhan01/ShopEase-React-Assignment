import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=4")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load products.");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Products could not be loaded. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">EVERYDAY FINDS, MADE EASY</p>
          <h1>Find something<br /><span>you’ll love.</span></h1>
          <p className="hero-copy">Explore useful products across popular categories and enjoy a simple shopping experience.</p>
          <Link to="/products" className="primary-button">Explore products</Link>
        </div>
        <div className="hero-art"><div className="hero-circle">S</div><span className="float-tag">Your daily shop</span></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>Popular products</h2></div><Link to="/products" className="text-link">View all →</Link></div>
        {loading && <p className="status">Loading products...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
    </>
  );
}

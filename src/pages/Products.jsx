import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("API request failed");
        const data = await response.json();
        setProducts(data);
        setCategories([...new Set(data.map((product) => product.category))]);
      } catch (err) {
        setError("Unable to fetch products. Check your internet connection and refresh.");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== "all") {
      result = result.filter((product) => product.category === category);
    }
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section className="section products-page">
      <p className="eyebrow">THE SHOP</p>
      <h1>All products</h1>
      <p className="muted">Search the collection and filter by category or price.</p>
      <form className="filters" onSubmit={(event) => event.preventDefault()}>
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." aria-label="Search products" />
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter category">
          <option value="all">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort by price">
          <option value="default">Sort by: Default</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </form>
      {loading && <p className="status">Loading products...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <>
          <p className="results-count">{visibleProducts.length} products found</p>
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state">No products match your search.</div>}
        </>
      )}
    </section>
  );
}

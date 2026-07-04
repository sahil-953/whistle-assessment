import { useEffect, useState } from "react";
import "./ProductSection.css";

const LIMIT = 4;

const ProductSection = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const skip = (page - 1) * LIMIT;

      const response = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch products.");
      }

      const data = await response.json();

      setProducts(data.products);
      setTotal(data.total);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    document.querySelector(".products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [page]);

  const totalPages = Math.ceil(total / LIMIT);

  const pageNumbers = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else {
    if (page <= 3) {
      pageNumbers.push(1, 2, 3, "...", totalPages);
    } else if (page >= totalPages - 2) {
      pageNumbers.push(
        1,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages
      );
    } else {
      pageNumbers.push(
        1,
        "...",
        page - 1,
        page,
        page + 1,
        "...",
        totalPages
      );
    }
  }

  return (
    <section className="products">
      <div className="container">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {loading ? (
            [...Array(4)].map((_, index) => (
              <div className="skeleton-card" key={index}>
                <div className="skeleton-image"></div>

                <div className="skeleton-title"></div>

                <div className="skeleton-text"></div>

                <div className="skeleton-bottom"></div>
              </div>
            ))
          ) : error ? (
            <div className="error-card">
              <h3>⚠️ Something went wrong</h3>

              <p>{error}</p>

              <button onClick={fetchProducts}>Try Again</button>
            </div>
          ) : (
            products.map((item) => (
              <div className="product-card" key={item.id}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="product-content">
                  <h3>{item.title}</h3>

                  <p>{item.brand || "No Brand"}</p>

                  <div className="product-info">
                    <span>⭐ {item.rating}</span>

                    <span>${item.price}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!loading && !error && (
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {pageNumbers.map((number, index) =>
              number === "..." ? (
                <span className="dots" key={index}>
                  ...
                </span>
              ) : (
                <button
                  key={number}
                  className={page === number ? "active" : ""}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              )
            )}

            <button
              disabled={page === totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
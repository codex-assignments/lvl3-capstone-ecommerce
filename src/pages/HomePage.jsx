import React, { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import ProductCard from "../components/ProductCard";

function HomePage({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; 

  const categories = [
    "All",
    "smartphones",
    "laptops",
    "fragrances",
    "skincare",
      "home-decoration",
    "furniture",
    "tops",
    "womens-dresses",
    "womens-shoes",
  ];

// async function seedProducts() {
//   try {
//     const response = await fetch("https://dummyjson.com/products?limit=0");
//     const data = await response.json();

//     const productsToInsert = data.products.map((product) => ({
//       title: product.title,
//       description: product.description,
//       price: product.price,
//       category: product.category,
//       thumbnail: product.thumbnail,
//     }));

//     const { data: insertedData, error } = await supabase
//       .from("products")
//       .insert(productsToInsert);

//     if (error) throw error;
//     console.log(`Successfully inserted ${productsToInsert.length} products!`);
//   } catch (err) {
//     console.error("Error seeding data:", err);
//   }
// }

// seedProducts();

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("id", { ascending: true });

        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        console.error("Error fetching products:", err.message);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, []);

  // when user types in searchbar, reset to page 1
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filteredProducts = products
    .filter(
      (item) => activeCategory === "All" || item.category === activeCategory,
    )
    .filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) {
    return <div className="loading-spinner">Syncing inventory database...</div>;
  }

  return (
    <div className="container">
      <div style={{ maxWidth: "500px", margin: "0 auto 24px auto" }}>
        <label
          className="form-label"
          style={{ textAlign: "center", display: "block" }}
        >
          Looking for something specific?
        </label>
        <input
          type="text"
          placeholder="🔍 Search products by title..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="form-input"
          style={{ padding: "12px", width: "100%", fontSize: "16px" }}
        />
      </div>

      {/* category buttons */}
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
          >
            {cat.replace("-", " ")}
          </button>
        ))}
      </div>

      <p className="item-counter">
        Showing items {filteredProducts.length > 0 ? indexOfFirstItem + 1 : 0} -{" "}
        {Math.min(indexOfLastItem, filteredProducts.length)} of{" "}
        {filteredProducts.length} total
      </p>

      {/* products grid */}
      {currentItems.length === 0 ? (
        <div
          style={{ textAlign: "center", color: "#64748b", padding: "48px 0" }}
        >
          ❌ No products found matching your criteria.
        </div>
      ) : (
        <div className="products-grid">
          {currentItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}

      {/* pagenation controls*/}
      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            items: "center",
            gap: "8px",
            marginTop: "40px",
            padding: "16px 0",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="filter-btn"
            style={{ borderRadius: "8px" }}
          >
            Previous
          </button>

          {/* array of page buttons based on number of items */}
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => setCurrentPage(index + 1)}
              className={`filter-btn ${currentPage === index + 1 ? "active" : ""}`}
              style={{ borderRadius: "8px", padding: "8px 14px" }}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="filter-btn"
            style={{ borderRadius: "8px" }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default HomePage;

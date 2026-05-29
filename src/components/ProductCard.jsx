import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="card-img"
          onError={(e) => {
            e.target.src = "https://placehold.co/400x400?text=No+Image";
          }}
        />
      </div>

      <div className="card-body">
        <span className="card-tag">{product.category}</span>
        <h3 className="card-title">{product.title}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="card-price">
            ${parseFloat(product.price).toFixed(2)}
          </span>
          <button onClick={() => addToCart(product)} className="btn-primary">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

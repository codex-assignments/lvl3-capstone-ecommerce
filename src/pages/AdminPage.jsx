import React, { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    thumbnail: "",
  });
  const [productToDelete, setProductToDelete] = useState(null);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

async function confirmDelete() {
  if (!productToDelete) return;

  try {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productToDelete.id);

    if (error) throw error;

    setProducts(products.filter((p) => p.id !== productToDelete.id));
    setProductToDelete(null); 
  } catch (err) {
    alert("Error: " + err.message);
  }
}

  function handleOpenCreate() {
    setEditingProduct(null);
    setFormData({
      title: "",
      price: "",
      category: "",
      description: "",
      thumbnail: "",
    });
    setIsFormOpen(true);
  }

  function handleOpenEdit(product) {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      price: product.price,
      category: product.category,
      description: product.description,
      thumbnail: product.thumbnail || "",
    });
    setIsFormOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      title: formData.title,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      thumbnail:
        formData.thumbnail || "https://placehold.co/400x400?text=No+Image",
    };

    try {
      if (editingProduct) {
        const { error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", editingProduct.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("products").insert([payload]);
        if (error) throw error;
      }
      setIsFormOpen(false);
      fetchProducts();
    } catch (err) {
      alert("Error: " + err.message);
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Inventory Management</h2>
          <p className="page-subtitle">Add, edit, or remove catalog records</p>
        </div>
        <button onClick={handleOpenCreate} className="btn-primary">
          + Add New Item
        </button>
      </div>

      {isFormOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">
              {editingProduct ? "✏️ Edit Record" : "✨ Create Record"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="form-input"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  value={formData.thumbnail}
                  onChange={(e) =>
                    setFormData({ ...formData, thumbnail: e.target.value })
                  }
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="form-textarea"
                />
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="btn-secondary"
                >
                  Dismiss
                </button>
                <button type="submit" className="btn-primary">
                  Save Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {productToDelete && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title" style={{ color: "#e63946" }}>
              Delete Record
            </h3>
            <p style={{ margin: "15px 0", color: "#4a4a4a" }}>
              Are you sure you want to delete{" "}
              <strong>{productToDelete.title}</strong>?
            </p>
            <div className="form-actions">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button onClick={confirmDelete} className="btn-danger">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-spinner">Loading rows...</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="table-product-cell">
                    <img src={product.thumbnail} alt="" className="table-img" />
                    <div>
                      <span className="table-product-title">
                        {product.title}
                      </span>
                      <span className="table-product-id">
                        ID: #{product.id}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="badge-tag">{product.category}</span>
                  </td>
                  <td style={{ fontWeight: "700" }}>
                    ${parseFloat(product.price).toFixed(2)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setProductToDelete(product)}
                      className="btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminPage;

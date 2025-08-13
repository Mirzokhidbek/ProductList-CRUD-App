import React, { useEffect, useState } from "react";
import axios from "axios";

const AppTodo = () => {
  const [product, setProduct] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/item/product-list"
      );
      setProduct(res.data);
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/item/product/${id}`);
      alert("Product has been deleted.");
      fetchProduct();
    } catch (error) {
      console.log("Error deleting product:", error);
    }
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ name: "", price: "", description: "" });
  };

  const handleSubmit = async () => {
    try {
      if (editId) {
        // Update product
        await axios.put(
          `http://localhost:5000/api/item/product/${editId}`,
          form
        );
        alert("Product updated");
      } else {
        // Add new product
        await axios.post("http://localhost:5000/api/item/add-new-item", form);
        alert("Product added");
      }

      fetchProduct();
      setForm({ name: "", price: "", description: "" });
      setEditId(null);
    } catch (error) {
      console.log("Error submitting product", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">
        📋 Product List
      </h1>

      <div className="max-w-md mx-auto mb-12 bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
          {editId ? "✏️ Edit Product" : "➕ Add Product"}
        </h2>

        <div>
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Product name"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Product price"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows="3"
              placeholder="Write a short description..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-2 text-sm rounded-md font-semibold hover:bg-blue-700 transition duration-300"
            >
              {editId ? "✏️ Update Product" : "➕ Add Product"}
            </button>

            {editId && (
              <button
                onClick={cancelEdit}
                className="w-full bg-gray-400 text-white py-2 text-sm rounded-md font-semibold hover:bg-gray-500 transition duration-300"
              >
                ❌ Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {product.map((value) => (
          <div
            key={value._id}
            className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 hover:shadow-xl transition duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {value.name}
            </h2>
            <p className="text-gray-600 mb-1">
              💵 <span className="font-medium">Price:</span> ${value.price}
            </p>
            <p className="text-gray-600 mb-1">
              📝 <span className="font-medium">Description:</span>{" "}
              {value.description}
            </p>
            <p className="text-gray-500 text-sm mt-2">
              🕒 <span className="font-medium">Created:</span>{" "}
              {new Date(value.createdAt).toLocaleString()}
            </p>
            <p className="text-gray-500 text-sm">
              🔄 <span className="font-medium">Updated:</span>{" "}
              {new Date(value.updatedAt).toLocaleString()}
            </p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleEdit(value)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-sm hover:bg-yellow-600 hover:shadow-md transition duration-300"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDelete(value._id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700 hover:shadow-md transition duration-300"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppTodo;

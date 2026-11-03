import { useEffect, useState } from "react";
import { addProduct, deleteProduct, errorMessage, getProducts, updateProduct } from "./Apis/itemApi";

const EMPTY_FORM = { name: "", price: "", description: "" };

const formatPrice = (price) =>
  Number(price || 0).toLocaleString("en-US", { style: "currency", currency: "USD" });

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [notice, setNotice] = useState(null); // { type: "success" | "error", text }

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => {
        setLoadFailed(true);
        setNotice({ type: "error", text: errorMessage(error) });
      })
      .finally(() => setLoading(false));
  }, []);

  // Hide success messages after 3 seconds. Errors stay until the next action.
  useEffect(() => {
    if (notice?.type !== "success") return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setEditId(null);
    setForm(EMPTY_FORM);
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name ?? "",
      price: product.price ?? "",
      description: product.description ?? "",
    });
    setNotice(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const price = Number(form.price);

    if (!name) return setNotice({ type: "error", text: "Please enter a product name." });
    if (form.price === "" || Number.isNaN(price) || price < 0) {
      return setNotice({ type: "error", text: "Please enter a price of 0 or more." });
    }

    const data = { name, price, description: form.description.trim() };
    setSaving(true);
    try {
      if (editId) {
        const updated = await updateProduct(editId, data);
        setProducts((list) => list.map((p) => (p._id === editId ? updated : p)));
        setNotice({ type: "success", text: "Product updated." });
      } else {
        const created = await addProduct(data);
        setProducts((list) => [created, ...list]);
        setNotice({ type: "success", text: "Product added." });
      }
      resetForm();
    } catch (error) {
      setNotice({ type: "error", text: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await deleteProduct(product._id);
      setProducts((list) => list.filter((p) => p._id !== product._id));
      if (editId === product._id) resetForm();
      setNotice({ type: "success", text: "Product deleted." });
    } catch (error) {
      setNotice({ type: "error", text: errorMessage(error) });
    }
  };

  const inputClass =
    "w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">📋 Product List</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto mb-6 bg-white p-6 rounded-xl shadow-md border border-gray-200"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
          {editId ? "✏️ Edit Product" : "➕ Add Product"}
        </h2>

        <label className="block mb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product name"
            maxLength={100}
            className={inputClass}
          />
        </label>

        <label className="block mb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">Price ($)</span>
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="Product price"
            className={inputClass}
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium text-gray-700 mb-1">Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            maxLength={500}
            placeholder="Write a short description..."
            className={`${inputClass} resize-none`}
          />
        </label>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-600 text-white py-2 text-sm rounded-md font-semibold hover:bg-blue-700 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? "Saving..." : editId ? "✏️ Update Product" : "➕ Add Product"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full bg-gray-400 text-white py-2 text-sm rounded-md font-semibold hover:bg-gray-500 transition duration-300 cursor-pointer"
            >
              ❌ Cancel
            </button>
          )}
        </div>
      </form>

      <div className="max-w-md mx-auto mb-8 min-h-12">
        {notice && (
          <div
            role={notice.type === "error" ? "alert" : "status"}
            className={`px-4 py-3 rounded-lg text-sm font-medium ${
              notice.type === "error" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
            }`}
          >
            {notice.text}
          </div>
        )}
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading products...</p>
      ) : loadFailed && products.length === 0 ? (
        <p className="text-center text-gray-500">Products could not be loaded. Start the backend and refresh.</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500">No products yet. Add your first one above.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product._id}
              className={`bg-white rounded-2xl shadow-md p-6 border hover:shadow-xl transition duration-300 ${
                editId === product._id ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-200"
              }`}
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2 break-words">{product.name}</h2>
              <p className="text-gray-600 mb-1">
                💵 <span className="font-medium">Price:</span> {formatPrice(product.price)}
              </p>
              <p className="text-gray-600 mb-1 break-words">
                📝 <span className="font-medium">Description:</span> {product.description || "—"}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                🕒 <span className="font-medium">Created:</span> {new Date(product.createdAt).toLocaleString()}
              </p>
              <p className="text-gray-500 text-sm">
                🔄 <span className="font-medium">Updated:</span> {new Date(product.updatedAt).toLocaleString()}
              </p>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-sm hover:bg-yellow-600 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(product)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;

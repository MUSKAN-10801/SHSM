
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function AddProduct() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("Books");
    const [price, setPrice] = useState("");
    const [condition, setCondition] = useState("Good");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post(
                "/products/add",
                {
                    name,
                    category,
                    price: Number(price),
                    condition,
                    description,
                    images: []
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message || "Product added successfully!"
            );

            setTimeout(() => navigate("/"), 1200);

        } catch (err) {
            setMessage(
                err.response?.data?.message || "Failed to add product."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="marketplace">
            <header className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-icon">S</span>
                    <span>Campus<span className="brand-highlight">Cart</span></span>
                </Link>

                <Link to="/">← Back to Marketplace</Link>
            </header>

            <main className="products-section">
                <div className="section-heading">
                    <span className="section-tag">SELL ON CAMPUSCART</span>
                    <h2>List Your Product 🛍️</h2>
                    <p>Give your unused items a new home.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Product Name</label>
                    <input
                        type="text"
                        placeholder="Enter product name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="Books">Books</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Notes">Notes</option>
                        <option value="Furniture">Furniture</option>
                        <option value="Others">Others</option>
                    </select>

                    <label>Price (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter price"
                        min="1"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />

                    <label>Condition</label>
                    <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                    >
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                    </select>

                    <label>Description</label>
                    <textarea
                        placeholder="Describe your product..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="view-button"
                        disabled={loading}
                    >
                        {loading ? "Adding Product..." : "Add Product"}
                    </button>

                    {message && <p>{message}</p>}
                </form>
            </main>
        </div>
    );
}

export default AddProduct;

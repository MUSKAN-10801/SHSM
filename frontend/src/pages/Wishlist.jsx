
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Wishlist() {
    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchWishlist = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await API.get("/wishlist", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setWishlist(response.data.wishlist || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load wishlist."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    const handleRemove = async (productId) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/wishlist/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setWishlist((previous) =>
                previous.filter((item) => item.id !== productId)
            );
        } catch (err) {
            alert(
                err.response?.data?.message || "Failed to remove product."
            );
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
                    <div>
                        <span className="section-tag">YOUR SAVED ITEMS</span>
                        <h2>My Wishlist ❤️</h2>
                        <p>Products you want to buy later.</p>
                    </div>
                </div>

                {loading ? (
                    <p>Loading wishlist...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : wishlist.length === 0 ? (
                    <div className="empty-message">
                        <h3>Your wishlist is empty!</h3>
                        <p>Explore the marketplace and save products you like.</p>
                        <Link to="/">Explore Marketplace</Link>
                    </div>
                ) : (
                    <div className="product-grid">
                        {wishlist.map((item) => (
                            <article className="product-card" key={item.wishlistId}>
                                <div className="product-image">
                                    {item.images?.[0] ? (
                                        <img src={item.images[0]} alt={item.name} />
                                    ) : (
                                        <span>📦</span>
                                    )}
                                </div>

                                <div className="product-info">
                                    <span className="product-category">
                                        {item.category}
                                    </span>

                                    <h3>{item.name}</h3>

                                    <p>Sold by {item.sellerName}</p>

                                    <div className="product-bottom">
                                        <strong>₹{item.price}</strong>
                                        <button
                                            className="view-button"
                                            onClick={() => navigate(`/product/${item.id}`)}
                                        >
                                            View
                                        </button>
                                    </div>

                                    <button
                                        className="nav-button"
                                        onClick={() => handleRemove(item.id)}
                                    >
                                        Remove ❤️
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Wishlist;



import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [wishlistMessage, setWishlistMessage] = useState("");

    const [message, setMessage] = useState("");
    const [messageStatus, setMessageStatus] = useState("");

    // Meetup states
    const [location, setLocation] = useState("");
    const [meetupDate, setMeetupDate] = useState("");
    const [meetupTime, setMeetupTime] = useState("");
    const [meetupStatus, setMeetupStatus] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await API.get(`/products/${id}`);
                setProduct(response.data.product || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load product."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // Add product to wishlist
    const handleAddToWishlist = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await API.post(
                "/wishlist/add",
                { productId: Number(id) },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWishlistMessage(
                response.data.message || "Product added to wishlist!"
            );
        } catch (err) {
            setWishlistMessage(
                err.response?.data?.message || "Failed to add product."
            );
        }
    };

    // Send message to seller
    const handleSendMessage = async (e) => {
        e.preventDefault();
        setMessageStatus("");

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        if (Number(product.sellerId) === Number(
            JSON.parse(localStorage.getItem("user"))?.id
        )) {
            setMessageStatus("You cannot message yourself.");
            return;
        }

        try {
            const response = await API.post(
                "/messages/send",
                {
                    receiverId: product.sellerId,
                    productId: Number(id),
                    message: message
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessageStatus(
                response.data.message || "Message sent successfully!"
            );

            setMessage("");

        } catch (err) {
            setMessageStatus(
                err.response?.data?.message || "Failed to send message."
            );
        }
    };

    // Request a campus meetup
    const handleRequestMeetup = async (e) => {
        e.preventDefault();
        setMeetupStatus("");

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await API.post(
                "/meetups/request",
                {
                    productId: Number(id),
                    location,
                    meetupDate,
                    meetupTime
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMeetupStatus(
                response.data.message || "Meetup request created successfully!"
            );

            setLocation("");
            setMeetupDate("");
            setMeetupTime("");

        } catch (err) {
            setMeetupStatus(
                err.response?.data?.message || "Failed to request meetup."
            );
        }
    };

    if (loading) {
        return <p>Loading product details...</p>;
    }

    if (error || !product) {
        return (
            <div>
                <h2>{error || "Product not found"}</h2>
                <Link to="/">Back to Marketplace</Link>
            </div>
        );
    }

    const currentUser = JSON.parse(localStorage.getItem("user") || "null");
    const isSeller =
        Number(product.sellerId) === Number(currentUser?.id);

    return (
        <div className="marketplace">

            <header className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-icon">S</span>
                    <span>
                        Campus<span className="brand-highlight">Cart</span>
                    </span>
                </Link>

                <Link to="/">← Back to Marketplace</Link>
            </header>

            <main className="products-section">

                <div className="product-card">

                    <div className="product-image">
                        {product.images?.[0] ? (
                            <img
                                src={product.images[0]}
                                alt={product.name}
                            />
                        ) : (
                            <span>📦</span>
                        )}
                    </div>

                    <div className="product-info">

                        <span className="product-category">
                            {product.category}
                        </span>

                        <h1>{product.name}</h1>

                        <h2>₹{product.price}</h2>

                        <p>
                            <strong>Condition:</strong> {product.condition}
                        </p>

                        <p>
                            <strong>Description:</strong> {product.description}
                        </p>

                        <p>
                            <strong>Seller:</strong> {product.sellerName}
                        </p>

                        <p>
                            <strong>Status:</strong> {product.status}
                        </p>

                        {/* Wishlist */}
                        <button
                            className="view-button"
                            onClick={handleAddToWishlist}
                        >
                            ❤️ Add to Wishlist
                        </button>

                        {wishlistMessage && <p>{wishlistMessage}</p>}

                        {/* Message Seller */}
                        {!isSeller && (
                            <div style={{ marginTop: "25px" }}>
                                <h3>💬 Contact Seller</h3>

                                <form onSubmit={handleSendMessage}>
                                    <textarea
                                        placeholder="Write your message to the seller..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                        rows="4"
                                        style={{
                                            width: "100%",
                                            padding: "12px",
                                            borderRadius: "10px",
                                            border: "1px solid #ddd",
                                            resize: "vertical",
                                            font: "inherit"
                                        }}
                                    />

                                    <button
                                        type="submit"
                                        className="view-button"
                                        disabled={!message.trim()}
                                    >
                                        Send Message
                                    </button>

                                    {messageStatus && <p>{messageStatus}</p>}
                                </form>
                            </div>
                        )}

                        {/* Request Meetup */}
                        {!isSeller && product.status === "Available" && (
                            <div style={{ marginTop: "30px" }}>
                                <h3>🤝 Request a Campus Meetup</h3>

                                <form onSubmit={handleRequestMeetup}>
                                    <label>Meeting Location</label>
                                    <input
                                        type="text"
                                        placeholder="Example: University Main Gate"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        required
                                    />

                                    <label>Meetup Date</label>
                                    <input
                                        type="date"
                                        value={meetupDate}
                                        min={new Date().toLocaleDateString("en-CA")}
                                        onChange={(e) => setMeetupDate(e.target.value)}
                                        required
                                    />

                                    <label>Meetup Time</label>
                                    <input
                                        type="time"
                                        value={meetupTime}
                                        onChange={(e) => setMeetupTime(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="submit"
                                        className="view-button"
                                    >
                                        Request Meetup
                                    </button>

                                    {meetupStatus && (
                                        <p style={{ marginTop: "12px" }}>
                                            {meetupStatus}
                                        </p>
                                    )}
                                </form>
                            </div>
                        )}

                    </div>
                </div>

            </main>
        </div>
    );
}

export default ProductDetails;

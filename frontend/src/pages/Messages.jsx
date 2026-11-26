
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Messages() {
    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [activeTab, setActiveTab] = useState("received");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                setLoading(true);
                setError("");

                const token = localStorage.getItem("token");

                if (!token) {
                    navigate("/login");
                    return;
                }

                const endpoint =
                    activeTab === "received"
                        ? "/messages/received"
                        : "/messages/sent";

                const response = await API.get(endpoint, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setMessages(response.data.messages || []);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load messages."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, [activeTab, navigate]);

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

                <div className="section-heading">
                    <span className="section-tag">YOUR INBOX</span>
                    <h2>Messages 💬</h2>
                    <p>Stay connected with buyers and sellers.</p>
                </div>

                <div style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "25px"
                }}>
                    <button
                        className="view-button"
                        onClick={() => setActiveTab("received")}
                    >
                        Received
                    </button>

                    <button
                        className="view-button"
                        onClick={() => setActiveTab("sent")}
                    >
                        Sent
                    </button>
                </div>

                {loading && <p>Loading messages...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && messages.length === 0 && (
                    <p>No {activeTab} messages yet.</p>
                )}

                {!loading && !error && messages.map((item) => (
                    <div
                        key={item.id}
                        className="product-card"
                        style={{
                            padding: "20px",
                            marginBottom: "15px"
                        }}
                    >
                        <h3>{item.productName || "Product"}</h3>

                        <p>
                            <strong>
                                {activeTab === "received"
                                    ? "From:"
                                    : "To:"}
                            </strong>{" "}
                            {activeTab === "received"
                                ? item.senderName
                                : item.receiverName}
                        </p>

                        <p>{item.message}</p>

                        <small>
                            {item.createdAt}
                        </small>

                        {activeTab === "received" && !item.isRead && (
                            <p style={{ color: "green" }}>
                                ● Unread
                            </p>
                        )}

                        <button
                            className="view-button"
                            style={{ marginTop: "12px" }}
                            onClick={() => navigate(
                                `/messages/${item.productId}/${
                                    activeTab === "received"
                                        ? item.senderId
                                        : item.receiverId
                                }`
                            )}
                        >
                            Open Conversation
                        </button>
                    </div>
                ))}

            </main>
        </div>
    );
}

export default Messages;

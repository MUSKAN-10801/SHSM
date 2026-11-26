
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function Conversation() {
    const { productId, otherUserId } = useParams();
    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [messageStatus, setMessageStatus] = useState("");

    const token = localStorage.getItem("token");
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");

    const fetchConversation = async () => {
        try {
            const response = await API.get(
                `/messages/conversation/${productId}/${otherUserId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const conversation = response.data.conversation || [];
            setMessages(conversation);

            // Mark received unread messages as read
            for (const item of conversation) {
                if (
                    Number(item.receiverId) === Number(currentUser?.id) &&
                    Number(item.isRead) === 0
                ) {
                    await API.patch(
                        `/messages/${item.id}/read`,
                        {},
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );
                }
            }
        } catch (err) {
            setMessageStatus(
                err.response?.data?.message || "Failed to load conversation."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchConversation();
    }, [productId, otherUserId]);

    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!newMessage.trim()) return;

        try {
            const response = await API.post(
                "/messages/send",
                {
                    productId: Number(productId),
                    receiverId: Number(otherUserId),
                    message: newMessage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessageStatus(response.data.message);
            setNewMessage("");

            await fetchConversation();

        } catch (err) {
            setMessageStatus(
                err.response?.data?.message || "Failed to send message."
            );
        }
    };

    return (
        <div className="marketplace">

            <header className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-icon">S</span>
                    <span>
                        Campus<span className="brand-highlight">Cart</span>
                    </span>
                </Link>

                <Link to="/messages">← Back to Messages</Link>
            </header>

            <main className="products-section">

                <div className="section-heading">
                    <span className="section-tag">CAMPUSCART CHAT</span>
                    <h2>Conversation 💬</h2>
                </div>

                {loading ? (
                    <p>Loading conversation...</p>
                ) : (
                    <>
                        <div style={{
                            background: "white",
                            padding: "20px",
                            borderRadius: "12px",
                            minHeight: "250px",
                            marginBottom: "20px"
                        }}>
                            {messages.length === 0 ? (
                                <p>No messages yet.</p>
                            ) : (
                                messages.map((item) => (
                                    <div
                                        key={item.id}
                                        style={{
                                            marginBottom: "18px",
                                            textAlign:
                                                Number(item.senderId) === Number(currentUser?.id)
                                                    ? "right"
                                                    : "left"
                                        }}
                                    >
                                        <div style={{
                                            display: "inline-block",
                                            background:
                                                Number(item.senderId) === Number(currentUser?.id)
                                                    ? "#e0f2fe"
                                                    : "#f1f5f9",
                                            padding: "12px",
                                            borderRadius: "12px",
                                            maxWidth: "75%"
                                        }}>
                                            <strong>{item.senderName}</strong>
                                            <p>{item.message}</p>
                                            <small>{item.createdAt}</small>
                                            {Number(item.senderId) === Number(currentUser?.id) && (
                                                <small>
                                                    {" "}· {Number(item.isRead) === 1 ? "Read" : "Sent"}
                                                </small>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <form onSubmit={handleSendMessage}>
                            <textarea
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type your reply..."
                                rows="3"
                                required
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    borderRadius: "10px",
                                    border: "1px solid #ddd",
                                    font: "inherit"
                                }}
                            />

                            <button
                                type="submit"
                                className="view-button"
                                disabled={!newMessage.trim()}
                            >
                                Send Reply
                            </button>
                        </form>
                    </>
                )}

                {messageStatus && <p>{messageStatus}</p>}

            </main>
        </div>
    );
}

export default Conversation;


import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Meetups() {
    const navigate = useNavigate();

    const [meetups, setMeetups] = useState([]);
    const [activeTab, setActiveTab] = useState("buyer");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    const fetchMeetups = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const endpoint =
                activeTab === "buyer"
                    ? "/meetups/buyer"
                    : "/meetups/seller";

            const response = await API.get(endpoint, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setMeetups(response.data.meetups || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load meetups."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeetups();
    }, [activeTab]);

    const updateStatus = async (meetupId, status) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                `/meetups/${meetupId}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStatusMessage(response.data.message);
            fetchMeetups();

        } catch (err) {
            setStatusMessage(
                err.response?.data?.message ||
                "Failed to update meetup."
            );
        }
    };

    const cancelMeetup = async (meetupId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                `/meetups/${meetupId}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStatusMessage(response.data.message);
            fetchMeetups();

        } catch (err) {
            setStatusMessage(
                err.response?.data?.message ||
                "Failed to cancel meetup."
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

                <Link to="/">← Back to Marketplace</Link>
            </header>

            <main className="products-section">

                <div className="section-heading">
                    <span className="section-tag">SAFE CAMPUS EXCHANGE</span>
                    <h2>My Meetups 🤝</h2>
                    <p>Manage your buyer and seller meetup requests.</p>
                </div>

                <div style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "25px"
                }}>
                    <button
                        className="view-button"
                        onClick={() => {
                            setStatusMessage("");
                            setActiveTab("buyer");
                        }}
                    >
                        My Requests
                    </button>

                    <button
                        className="view-button"
                        onClick={() => {
                            setStatusMessage("");
                            setActiveTab("seller");
                        }}
                    >
                        Received Requests
                    </button>
                </div>

                {statusMessage && <p>{statusMessage}</p>}

                {loading && <p>Loading meetups...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && meetups.length === 0 && (
                    <p>No meetup requests found.</p>
                )}

                {!loading && !error && meetups.map((item) => (
                    <div
                        key={item.id}
                        className="product-card"
                        style={{
                            padding: "20px",
                            marginBottom: "18px"
                        }}
                    >
                        <h3>{item.productName}</h3>

                        <p>
                            <strong>
                                {activeTab === "buyer"
                                    ? "Seller:"
                                    : "Buyer:"}
                            </strong>{" "}
                            {activeTab === "buyer"
                                ? item.sellerName
                                : item.buyerName}
                        </p>

                        <p>
                            <strong>Location:</strong> {item.location}
                        </p>

                        <p>
                            <strong>Date:</strong> {item.meetupDate}
                        </p>

                        <p>
                            <strong>Time:</strong> {item.meetupTime}
                        </p>

                        <p>
                            <strong>Status:</strong> {item.status}
                        </p>

                        {activeTab === "seller" && item.status === "Pending" && (
                            <div style={{ display: "flex", gap: "10px" }}>
                                <button
                                    className="view-button"
                                    onClick={() => updateStatus(item.id, "Accepted")}
                                >
                                    Accept
                                </button>

                                <button
                                    className="view-button"
                                    onClick={() => updateStatus(item.id, "Rejected")}
                                >
                                    Reject
                                </button>
                            </div>
                        )}

                        {activeTab === "buyer" &&
                            ["Pending", "Accepted"].includes(item.status) && (
                                <button
                                    className="view-button"
                                    onClick={() => cancelMeetup(item.id)}
                                >
                                    Cancel Request
                                </button>
                            )}

                        {activeTab === "seller" && item.status === "Accepted" && (
                            <button
                                className="view-button"
                                onClick={() => updateStatus(item.id, "Completed")}
                            >
                                Mark Completed
                            </button>
                        )}
                    </div>
                ))}

            </main>
        </div>
    );
}

export default Meetups;

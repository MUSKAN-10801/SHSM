
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Profile() {
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch user profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUser(response.data.user);
                setName(response.data.user.name || "");
                setStudentId(response.data.user.studentId || "");

            } catch (err) {
                console.error("Profile loading error:", err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Update user profile
    const handleUpdate = async (e) => {
        e.preventDefault();

        console.log("SAVE BUTTON CLICKED");

        setError("");
        setMessage("");
        setSaving(true);

        try {
            const token = localStorage.getItem("token");

            console.log("Sending profile update request...");

            const response = await API.patch(
                "/profile",
                {
                    name: name.trim(),
                    studentId: studentId.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Profile update response:", response.data);

            setUser(response.data.user);
            setName(response.data.user.name);
            setStudentId(response.data.user.studentId);

            const savedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...savedUser,
                    name: response.data.user.name
                })
            );

            setMessage("Profile updated successfully!");

        } catch (err) {
            console.error(
                "Profile update error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <h2>Loading profile...</h2>;
    }

    if (error && !user) {
        return <p style={{ color: "red" }}>{error}</p>;
    }

    return (
        <div className="container">
            <h1>My Profile 👤</h1>

            {user && (
                <div className="profile-card">
                    <form onSubmit={handleUpdate}>

                        <div>
                            <label>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Email</label>
                            <input
                                type="email"
                                value={user.email || ""}
                                readOnly
                            />
                        </div>

                        <div>
                            <label>Student ID</label>
                            <input
                                type="text"
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Role</label>
                            <input
                                type="text"
                                value={user.role || ""}
                                readOnly
                            />
                        </div>

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                    </form>

                    {message && (
                        <p style={{ color: "green" }}>
                            {message}
                        </p>
                    )}

                    {error && (
                        <p style={{ color: "red" }}>
                            {error}
                        </p>
                    )}

                    <Link to="/">Back to Home</Link>
                </div>
            )}
        </div>
    );
}

export default Profile;

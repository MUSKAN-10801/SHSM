
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Home() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get("/products");
                setProducts(response.data.products || []);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const categories = [
        "All",
        "Books",
        "Electronics",
        "Notes",
        "Furniture",
        "Others"
    ];

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="marketplace">

            {/* NAVBAR */}
            <header className="navbar">

                <Link to="/" className="brand">
                    <span className="brand-icon">S</span>
                    <span>
                        Campus<span className="brand-highlight">Cart</span>
                    </span>
                </Link>

                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/messages">Messages 💬</Link>
                    <Link to="/meetups">Meetups 🤝</Link>
                    <Link to="/profile">My Profile 👤</Link>
                </nav>

                <div className="nav-actions">

                    <Link to="/add-product" className="signup-button">
                        + Sell Item
                    </Link>

                    {user ? (
                        <>
                            <span className="welcome-user">
                                Hi, {user.name}
                            </span>

                            <button
                                className="nav-button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-link">
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="signup-button"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}

                </div>
            </header>

            <main>

                {/* HERO SECTION */}
                <section className="hero">

                    <div className="hero-content">

                        <span className="hero-tag">
                            ✨ YOUR CAMPUS, YOUR MARKETPLACE
                        </span>

                        <h1>
                            Buy Smart. Sell Easy.
                            <span> Campus Life Made Better.</span>
                        </h1>

                        <p>
                            Discover affordable books, gadgets, notes and
                            everything you need from fellow students.
                        </p>

                        <button
                            className="hero-button"
                            onClick={() =>
                                document.getElementById("products")
                                    ?.scrollIntoView({
                                        behavior: "smooth"
                                    })
                            }
                        >
                            Explore Marketplace →
                        </button>

                    </div>

                    <div className="hero-art">

                        <div className="hero-circle">
                            <span>🛍️</span>
                        </div>

                        <div className="floating-card card-one">
                            📚 Books
                        </div>

                        <div className="floating-card card-two">
                            💻 Gadgets
                        </div>

                        <div className="floating-card card-three">
                            ✏️ Notes
                        </div>

                    </div>
                </section>

                {/* FEATURES SECTION */}
                <section className="features">

                    <div className="feature-item">
                        <span>💰</span>
                        <div>
                            <strong>Student-friendly prices</strong>
                            <p>Save more on every purchase</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <span>🤝</span>
                        <div>
                            <strong>Buy from students</strong>
                            <p>Connect within your campus</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <span>📍</span>
                        <div>
                            <strong>Campus meetups</strong>
                            <p>Arrange convenient exchanges</p>
                        </div>
                    </div>

                </section>

                {/* PRODUCTS SECTION */}
                <section className="products-section" id="products">

                    <div className="section-heading">
                        <div>
                            <span className="section-tag">
                                FIND YOUR NEXT DEAL
                            </span>

                            <h2>Explore Marketplace</h2>

                            <p>Great finds, student prices.</p>
                        </div>
                    </div>

                    {/* SEARCH */}
                    <div className="search-box">
                        <span>🔍</span>

                        <input
                            type="text"
                            placeholder="Search books, electronics, notes..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* CATEGORY FILTER */}
                    <div className="category-list">

                        {categories.map((item) => (
                            <button
                                key={item}
                                className={`category-button ${
                                    category === item ? "active" : ""
                                }`}
                                onClick={() => setCategory(item)}
                            >
                                {item}
                            </button>
                        ))}

                    </div>

                    {/* PRODUCT LIST */}
                    {loading ? (
                        <p className="empty-message">
                            Loading products...
                        </p>
                    ) : filteredProducts.length > 0 ? (

                        <div className="product-grid">

                            {filteredProducts.map((product) => (

                                <article
                                    className="product-card"
                                    key={product.id}
                                >

                                    <div className="product-image">

                                        {product.images?.[0] ? (
                                            <img
                                                src={product.images[0]}
                                                alt={product.name}
                                            />
                                        ) : (
                                            <span>
                                                {product.category === "Books"
                                                    ? "📚"
                                                    : product.category === "Electronics"
                                                    ? "💻"
                                                    : "🎒"}
                                            </span>
                                        )}

                                        <span className="condition-tag">
                                            {product.condition}
                                        </span>

                                    </div>

                                    <div className="product-info">

                                        <span className="product-category">
                                            {product.category}
                                        </span>

                                        <h3>{product.name}</h3>

                                        <p className="seller-name">
                                            Sold by {product.sellerName}
                                        </p>

                                        <div className="product-bottom">

                                            <strong>
                                                ₹{product.price}
                                            </strong>

                                            <button
                                                className="view-button"
                                                onClick={() =>
                                                    navigate(
                                                        `/product/${product.id}`
                                                    )
                                                }
                                            >
                                                View Details
                                            </button>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                        <div className="empty-message">
                            <span>🔎</span>
                            <h3>No products found</h3>
                            <p>Try another search or category.</p>
                        </div>

                    )}

                </section>

            </main>

            {/* FOOTER */}
            <footer className="footer">

                <h3>CampusCart 💜</h3>

                <p>
                    Making student life easier, one exchange at a time.
                </p>

                <span>
                    © 2026 CampusCart. Made for students.
                </span>

            </footer>

        </div>
    );
}

export default Home;

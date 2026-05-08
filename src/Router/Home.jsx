import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";

const Home = () => {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const user =
        JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("user");

        alert("Logout Successful");

        navigate("/login");
    };

    const handleSearch = (e) => {

        const value = e.target.value;

        setSearch(value);

        localStorage.setItem(
            "search",
            value
        );

        navigate("/products");
    };

    return (

        <div>

            <nav className="nav">

                <div className="logo-section">

                    <img
                        src={Logo}
                        alt="logo"
                        className="logo-img"
                    />

                    <h2 className="logo-text">
                        ShopEase
                    </h2>

                </div>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search products..."
                        className="search"
                        value={search}
                        onChange={handleSearch}
                    />

                </div>

                <ul className="menu_list">

                    <li>
                        <Link to="/">
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link to="/products">
                            Products
                        </Link>
                    </li>

                    <li>
                        <Link to="/cart">
                            Cart
                        </Link>
                    </li>

                    {
                        user ? (

                            <>
                                <li className="user-name">
                                    👋 {user.user}
                                </li>

                                <li>

                                    <button
                                        className="logout-btn"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>

                                </li>
                            </>

                        ) : (

                            <>
                                <li>
                                    <Link to="/login">
                                        Login
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/signup">
                                        Signup
                                    </Link>
                                </li>
                            </>

                        )
                    }

                </ul>

            </nav>

            <div className="dis">

                <Outlet />

            </div>

            <footer className="footer">

                <h3>
                    ShopEase
                </h3>

                <p>
                    Best Shopping Website For Electronics,
                    Fashion & Home Products
                </p>

                <p>
                    © 2026 ShopEase. All Rights Reserved.
                </p>

            </footer>

        </div>
    );
};

export default Home;
import React, { useEffect, useState } from "react";
import dataFile from "./Data.json";
import { useNavigate } from "react-router-dom";

const Products = () => {

    const [products, setProducts] = useState([]);

    const [search, setSearch] = useState(
        localStorage.getItem("search") || ""
    );

    const navigate = useNavigate();

    useEffect(() => {

        const filteredProducts =
            dataFile.products.filter((item) =>
                item.title
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );

        setProducts(filteredProducts);

    }, [search]);

    useEffect(() => {

        const interval = setInterval(() => {

            const updatedSearch =
                localStorage.getItem("search") || "";

            setSearch(updatedSearch);

        }, 300);

        return () => clearInterval(interval);

    }, []);

    const handleOrder = (item) => {

        const user =
            JSON.parse(localStorage.getItem("user"));

        if (!user) {

            alert("Please Login First");

            navigate("/login");

            return;
        }

        let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(
            (cartItem) => cartItem.id === item.id
        );

        if (existingItem) {

            existingItem.quantity += 1;

        } else {

            cart.push({
                ...item,
                quantity: 1
            });
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("Product Added To Cart ✅");

        navigate("/cart");
    };

    return (

        <div className="products-page">

            <div className="products-banner">

                <h1>
                    Explore Products 🛍️
                </h1>

                <p>
                    Find the best products at amazing prices
                </p>

            </div>

            <h2 style={{ marginBottom: "20px" }}>

                {
                    search
                        ? `Search Results for "${search}"`
                        : "All Products"
                }

            </h2>

            <div className="product-grid">

                {
                    products.length > 0 ? (

                        products.map((item) => (

                            <div
                                className="product-card"
                                key={item.id}
                            >

                                <img
                                    src={item.images?.[0]}
                                    alt={item.title}
                                />

                                <h3>
                                    {item.title}
                                </h3>

                                <p>
                                    Premium Quality Product
                                </p>

                                <h4>
                                    ₹ {item.price}
                                </h4>

                                <button
                                    onClick={() =>
                                        handleOrder(item)
                                    }
                                >
                                    Order Now
                                </button>

                            </div>

                        ))

                    ) : (

                        <div className="empty-search">

                            <h2>
                                No Products Found 😢
                            </h2>

                            <p>
                                Try searching another product
                            </p>

                        </div>

                    )
                }

            </div>

        </div>
    );
};

export default Products;
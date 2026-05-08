import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import dataFile from "./Data.json";

const MainHome = () => {

  const [state] = useState(dataFile);

  const [currentSlide, setCurrentSlide] = useState(0);

  const navigate = useNavigate();

  const banners = [
    {
      title: "Mega Electronics Sale 🔥",
      subtitle: "Up to 70% OFF on Mobiles & Laptops",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Fashion Week 👕",
      subtitle: "Trending styles at amazing prices",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Home Essentials 🏠",
      subtitle: "Upgrade your home with smart products",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>
        prev === banners.length - 1
          ? 0
          : prev + 1
      );

    }, 3000);

    return () => clearInterval(interval);

  }, [banners.length]);

  const addToCart = (item) => {

    const user =
      JSON.parse(localStorage.getItem("user"));

    if (!user) {

      alert("Please login first");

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
        quantity: 1,
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Product added to cart ✅");
  };

  return (

    <div className="home-page">

      <div className="hero-carousel">

        <img
          src={banners[currentSlide].image}
          alt="banner"
          className="hero-image"
        />

        <div className="hero-overlay">

          <h1>
            {banners[currentSlide].title}
          </h1>

          <p>
            {banners[currentSlide].subtitle}
          </p>

          <Link to="/products">

            <button>
              Shop Now
            </button>

          </Link>

        </div>

      </div>

      <div className="services-section">

        <div className="service-card">
          🚚
          <h3>Free Delivery</h3>
          <p>Fast delivery all over India</p>
        </div>

        <div className="service-card">
          💳
          <h3>Secure Payment</h3>
          <p>100% safe payment gateway</p>
        </div>

        <div className="service-card">
          🔄
          <h3>Easy Returns</h3>
          <p>7 days replacement guarantee</p>
        </div>

        <div className="service-card">
          🎧
          <h3>24/7 Support</h3>
          <p>Customer support anytime</p>
        </div>

      </div>

      <div className="categories-section">

        <h2>
          Shop By Category
        </h2>

        <div className="categories-grid">

          <div className="category-box">
            📱
            <p>Mobiles</p>
          </div>

          <div className="category-box">
            💻
            <p>Electronics</p>
          </div>

          <div className="category-box">
            👕
            <p>Fashion</p>
          </div>

          <div className="category-box">
            🏠
            <p>Home</p>
          </div>

          <div className="category-box">
            ⌚
            <p>Accessories</p>
          </div>

          <div className="category-box">
            🎮
            <p>Gaming</p>
          </div>

        </div>

      </div>

      <div className="section">

        <div className="section-title">

          <h2>
            Trending Products
          </h2>

          <Link to="/products">
            View All
          </Link>

        </div>

        <div className="product-grid">

          {
            state.products.map((item) => (

              <div
                className="product-card"
                key={item.id}
              >

                <div className="product-image-box">

                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                  />

                </div>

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
                  onClick={() => addToCart(item)}
                >
                  Add To Cart
                </button>

              </div>

            ))
          }

        </div>

      </div>

      <div className="offer-section">

        <div className="offer-card">

          <h2>
            Summer Sale ☀️
          </h2>

          <p>
            Get extra 20% OFF using coupon SAVE20
          </p>

          <button>
            Explore
          </button>

        </div>

        <div className="offer-card">

          <h2>
            New Arrivals ✨
          </h2>

          <p>
            Check out latest trending products
          </p>

          <button>
            View More
          </button>

        </div>

      </div>

      <div className="testimonial-section">

        <h2>
          What Customers Say 💬
        </h2>

        <div className="testimonial-grid">

          <div className="testimonial-card">

            <p>
              "Amazing shopping experience and fast delivery!"
            </p>

            <h4>
              - Rahul
            </h4>

          </div>

          <div className="testimonial-card">

            <p>
              "Best ecommerce UI and premium products."
            </p>

            <h4>
              - Shiva
            </h4>

          </div>

          <div className="testimonial-card">

            <p>
              "Affordable prices and excellent support."
            </p>

            <h4>
              - Priya
            </h4>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MainHome;
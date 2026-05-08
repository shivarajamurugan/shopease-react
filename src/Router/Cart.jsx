import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const [cart, setCart] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(storedCart);

  }, []);

  /* ================= REMOVE ITEM ================= */

  const removeItem = (id) => {

    const updatedCart =
      cart.filter((item) => item.id !== id);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  /* ================= INCREASE QUANTITY ================= */

  const increaseQty = (id) => {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  /* ================= DECREASE QUANTITY ================= */

  const decreaseQty = (id) => {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  /* ================= ORDER FUNCTION ================= */

  const handleOrder = () => {

    // CHECK LOGIN

    const user =
      JSON.parse(localStorage.getItem("user"));

    if (!user) {

      alert("Please login first");

      navigate("/login");

      return;
    }

    // ORDER SUCCESS

    alert("Order Placed Successfully 🎉");

    // CLEAR CART

    localStorage.removeItem("cart");

    setCart([]);
  };

  /* ================= TOTAL ================= */

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-page">

      <h1 className="cart-title">
        Shopping Cart 🛒
      </h1>

      {
        cart.length === 0 ? (

          <div className="empty-cart">

            <h2>No items in cart</h2>

            <p>
              Add some products to your cart
            </p>

          </div>

        ) : (

          <>
            {/* ================= CART ITEMS ================= */}

            <div className="cart-container">

              {
                cart.map((item) => {

                  return (

                    <div
                      className="cart-card"
                      key={item.id}
                    >

                      {/* IMAGE */}

                      <div className="cart-image">

                        <img
                          src={item.images[0]}
                          alt={item.title}
                        />

                      </div>

                      {/* DETAILS */}

                      <div className="cart-details">

                        <h3>
                          {item.title}
                        </h3>

                        <p className="cart-price">
                          ₹ {item.price}
                        </p>

                        {/* QUANTITY */}

                        <div className="qty-box">

                          <button
                            onClick={() =>
                              decreaseQty(item.id)
                            }
                          >
                            -
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increaseQty(item.id)
                            }
                          >
                            +
                          </button>

                        </div>

                        {/* REMOVE */}

                        <button
                          className="remove-btn"
                          onClick={() =>
                            removeItem(item.id)
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  );
                })
              }

            </div>

            {/* ================= TOTAL ================= */}

            <div className="cart-total">

              <h2>
                Total : ₹ {total.toFixed(2)}
              </h2>

              <button
                onClick={handleOrder}
              >
                Proceed To Checkout
              </button>

            </div>

          </>
        )
      }

    </div>
  );
};

export default Cart;
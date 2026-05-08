import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

  const [state, setState] = useState({
    user: "",
    password: ""
  });

  const navigate = useNavigate();

  const { user, password } = state;

  const handleChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!user || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      const res = await axios.get("http://localhost:5000/users");

      const foundUser = res.data.find(
        (u) => u.user === user && u.password === password
      );

      if (foundUser) {

        localStorage.setItem(
          "user",
          JSON.stringify(foundUser)
        );

        alert("Login Successful");

        navigate("/");

      } else {
        alert("Invalid Credentials");
      }

    } catch (err) {

      console.log("Error:", err);
      alert("Something went wrong");

    }
  };

  return (

    <div className="auth-container">

      {/* LEFT IMAGE SECTION */}
      <div className="auth-image">

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt="login"
        />

      </div>

      {/* RIGHT FORM SECTION */}
      <div className="auth-form-section">

        <form className="auth-box" onSubmit={handleSubmit}>

          <h2>Welcome Back</h2>

          <p>Login to continue shopping with us</p>

          <input
            type="text"
            name="user"
            value={user}
            onChange={handleChange}
            placeholder="Enter Username"
          />

          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Enter Password"
          />

          <button type="submit">
            Login
          </button>

          <div className="auth-links">

            <Link to="/signup">
              Create Account
            </Link>

            <Link to="/">
              Forgot Password
            </Link>

          </div>

        </form>

      </div>

    </div>

  );
};

export default Login;
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

  const [state, setState] = useState({
    user: "",
    password: ""
  });

  const { user, password } = state;

  const navigate = useNavigate();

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

      await axios.post("http://localhost:5000/users", {
        user,
        password
      });

      alert("Signup Successful");

      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="auth-container">

      {/* LEFT IMAGE SECTION */}
      <div className="auth-image">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="signup"
        />
      </div>

      {/* RIGHT FORM SECTION */}
      <div className="auth-form-section">

        <form className="auth-box" onSubmit={handleSubmit}>

          <h2>Create Account</h2>

          <p>Signup to continue shopping with us</p>

          <input
            type="text"
            name="user"
            placeholder="Enter Username"
            value={user}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={handleChange}
          />

          <button type="submit">
            Sign Up
          </button>

          <div className="auth-links">

            <Link to="/login">
              Already have account?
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

export default Signup;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const LoginMERN = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); //this will help to clear the prvious form fields.

    try {
      console.log("Form Data:", formData); // Log the form data
      // Send login data to backend
      const response = await axios.post(
        "http://localhost:5005/login",
        formData,
      );

      if (response.data.success) {
        // Successful login
        // Show alert on successful login
        alert("Login successful!");

        // Redirect to dashboard or any other desired page
        navigate("/GetReg");
      } else {
        // Unsuccessful login
        setError(response.data.error);
      }
    } catch (err) {
      console.error("Error:", err.response.data); // Log the error response details

      if (err.response.data.message) {
        // Show the specific error message from the server in the alert
        alert(err.response.data.message);
      } else {
        // If no specific message, show a generic error message
        alert("An error occurred");
      }
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {/* {/_ <input type="number" inputMode='numeric' pattern='[0-9]_' /> _/} */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Login</button>
        <Link to="/Register">Register Now</Link>
      </form>
    </div>
  );
};

export default LoginMERN;

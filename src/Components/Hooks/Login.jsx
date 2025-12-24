import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    setLogin({ ...login, [e.target.name]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("values"));

    if (
      storedUser &&
      login.email === storedUser.email &&
      login.password === storedUser.password
    ) {
      alert("Login successful");
      
    } else {
      alert("Invalid email or password");
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
        required
      /><br /><br />
      

      <button type="submit">Login</button>
    </form>
  );
};

export default Login;

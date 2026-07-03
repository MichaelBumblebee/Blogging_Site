import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };    

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input placeholder='Email' id='email' name='email'
            onChange={handleChange} />
            <input placeholder='Password' type='password' id='password' name='password'
            onChange={handleChange} />
            <button type='submit'>Login</button>
            </form>
     );
 }

export default Login;
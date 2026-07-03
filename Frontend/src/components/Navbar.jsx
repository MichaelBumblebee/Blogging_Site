import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

    const handleLogout = () => {
      localStorage.removeItem("token");
      navigate("/login");
    };  

    return (
        <div className="navbar">
            <Link to="/">Home</Link>
            {token ? (

                <>
                    <Link to="/create-post">Create Post</Link>
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )}
        </div>
    );
}

export default Navbar;
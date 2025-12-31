import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const auth = useContext(AuthContext);

  if (!auth) return null; // safety guard

  const { user, logout } = auth;

  return (
    <nav className="navbar">
      <h2>Task Manager</h2>

      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <div>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

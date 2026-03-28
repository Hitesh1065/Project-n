// src/components/layout/Navbar.jsx

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./navbar.css";

const Navbar = () => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <Link to="/">
        <img
          className="navbar__logo"
          src="/images/logo/netflix-logo-red.png"
          alt="Netflix"
        />
      </Link>

      <div className="navbar__right">
        <img
          className="navbar__avatar"
          src="/images/avatars/default-avatar.png"
          alt="Profile"
        />

        <button onClick={handleLogout} className="navbar__logout">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

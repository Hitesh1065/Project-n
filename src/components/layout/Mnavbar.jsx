import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./navbar.css";
import { useAuth } from "../../context/AuthContext";
import { buildAssetUrl } from "../../utils/api";

const Navbar = () => {
  const [showBackground, setShowBackground] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowBackground(true);
      } else {
        setShowBackground(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goHome = () => {
    navigate("/");
  };

  return (
    <nav className={`navbar ${showBackground ? "navbar--black" : ""}`}>
      <div className="navbar__left">
        <Link to="/" className="navbar__logoLink" aria-label="Go to home">
          <img
            className="navbar__logo"
            src={buildAssetUrl("/images/logo/netflix-logo-red.svg")}
            alt="Netflix"
          />
        </Link>

        <button type="button" className="navbar__navBtn" onClick={goHome}>
          Home
        </button>
        <button type="button" className="navbar__navBtn" onClick={goHome}>
          Series
        </button>
        <button type="button" className="navbar__navBtn" onClick={goHome}>
          Movies
        </button>
      </div>

      <div className="navbar__right">
        <img
          className="navbar__avatar"
          src={buildAssetUrl("/images/avatars/default-avatar.png")}
          alt="Profile"
        />
        <button className="navbar__logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
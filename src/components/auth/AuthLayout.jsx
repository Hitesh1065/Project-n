// src/components/auth/AuthLayout.jsx
import { assets } from "../../assets";
import "./auth.css";

const AuthLayout = ({ children }) => {
  return (
    <div className="auth">
      <div className="auth__overlay" />

      <header className="auth__header">
        <img
          src={assets.logos.red}
          alt="Netflix"
          className="auth__logo"
        />
      </header>

      <div className="auth__card">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;

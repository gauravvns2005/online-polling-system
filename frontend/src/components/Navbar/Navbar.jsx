import { Link, NavLink } from "react-router-dom";
import { FaPoll, FaPlusCircle, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-innner">
        
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <FaPoll />
          </div>
          <span className="logo-text">PrimePoll</span>
        </Link>

        
        <button 
          className={`hamburger ${menuOpen ? "active" : ""}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

       
        {menuOpen && (
          <div 
            className="menu-overlay" 
            onClick={() => setMenuOpen(false)}
          ></div>
        )}
        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" className="nav-links" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/polls" className="nav-links" onClick={() => setMenuOpen(false)}>
            Polls
          </NavLink>
          {/* normal users ke liye hi Create/Dashboard dikhega, admin sirf admin panel use karega */}
          {user?.role !== "admin" && (
            <NavLink
              to="/create"
              className="nav-links with-icon"
              onClick={() => setMenuOpen(false)}
            >
              <FaPlusCircle className="nav-icon" />
              Create Poll
            </NavLink>
          )}
          {user && user.role !== "admin" && (
            <NavLink
              to="/dashboard"
              className="nav-links"
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className="nav-links"
              onClick={() => setMenuOpen(false)}
            >
              Admin
            </NavLink>
          )}
          <NavLink
            to="/about"
            className="nav-links"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/team"
            className="nav-links"
            onClick={() => setMenuOpen(false)}
          >
            Team
          </NavLink>

          
          <div className="mobile-auth">
            {user ? (
              <>
                <div className="mobile-user-info">
                  <FaUserCircle className="nav-icon" style={{ fontSize: "1.3rem" }} />
                  <span className="user-name">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <NavLink to="/auth" className="nav-profile-btn" onClick={() => setMenuOpen(false)}>
                <FaUserCircle className="nav-icon" />
                Login / Signup
              </NavLink>
            )}
          </div>
        </nav>

        
        <div className="navbar-auth desktop-auth">
          {user ? (
            <div className="logged-user">
              <FaUserCircle className="nav-icon" />
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/auth" className="nav-profile-btn">
              <FaUserCircle className="nav-icon" />
              <span>Login / Signup</span>
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

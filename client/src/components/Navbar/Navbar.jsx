import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Navbar.css";

const navigationItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Awareness", to: "/awareness" },
  { label: "Campaigns", to: "/campaigns" },
  { label: "Directory", to: "/directory" },
  { label: "Pledge", to: "/pledge" },
  { label: "Volunteer", to: "/volunteer/register" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <Link className="brand" to="/" aria-label="OrganConnect home">
          <span className="brand-mark" aria-hidden="true">
            OC
          </span>
          <span>
            <strong>OrganConnect</strong>
            <small>Awareness & community</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        <div
          className={`navbar-content${isOpen ? " navbar-content-open" : ""}`}
          id="primary-menu"
        >
          <div className="nav-links">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            {user ? (
              <>
                <Link className="button button-secondary" to="/dashboard">
                  Dashboard
                </Link>
                <button
                  className="button button-primary"
                  type="button"
                  onClick={logout}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link className="button button-primary" to="/login">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

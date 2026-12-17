import { FiHeart, FiShield } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="footer-brand" to="/">
            <FiHeart aria-hidden="true" />
            <span>OrganConnect</span>
          </Link>
          <p>
            Community-led awareness for informed conversations about organ and
            tissue donation.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/about">About us</Link>
          <Link to="/awareness">Awareness centre</Link>
          <Link to="/campaigns">Campaigns</Link>
        </div>
        <div>
          <h2>Important</h2>
          <p className="footer-note">
            <FiShield aria-hidden="true" />
            OrganConnect provides awareness and community engagement. It does
            not provide medical advice or official donor registration.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} OrganConnect</span>
        <span>Built for awareness, dignity and informed choices.</span>
      </div>
    </footer>
  );
}

export default Footer;

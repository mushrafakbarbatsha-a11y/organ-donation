import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./PageStates.css";

function NotFoundPage() {
  return (
    <section className="page-state">
      <p className="section-kicker">404</p>
      <h1>Page not found</h1>
      <p>The requested OrganConnect page does not exist.</p>
      <Link className="button button-primary" to="/">
        <FiArrowLeft aria-hidden="true" />
        Return home
      </Link>
    </section>
  );
}

export default NotFoundPage;

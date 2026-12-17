import { FiArrowLeft } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import "./PageStates.css";

function getPageTitle(pathname) {
  const pageName = pathname.split("/").filter(Boolean)[0];

  if (!pageName) {
    return "Page";
  }

  return pageName.charAt(0).toUpperCase() + pageName.slice(1);
}

function ComingSoonPage() {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <section className="page-state">
      <p className="section-kicker">Phase 2 foundation</p>
      <h1>{pageTitle}</h1>
      <p>
        This page is part of the OrganConnect roadmap and will be completed in a
        later development phase.
      </p>
      <Link className="button button-primary" to="/">
        <FiArrowLeft aria-hidden="true" />
        Return home
      </Link>
    </section>
  );
}

export default ComingSoonPage;

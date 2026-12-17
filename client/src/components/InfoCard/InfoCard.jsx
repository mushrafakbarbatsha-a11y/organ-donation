import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./InfoCard.css";

function InfoCard({ icon: Icon, title, text, to, linkLabel = "Learn more" }) {
  const content = (
    <>
      {Icon && (
        <span className="info-card-icon">
          <Icon aria-hidden="true" />
        </span>
      )}
      <h2>{title}</h2>
      <p>{text}</p>
      {to && (
        <span className="info-card-link">
          {linkLabel} <FiArrowRight aria-hidden="true" />
        </span>
      )}
    </>
  );

  return to ? (
    <Link className="info-card" to={to}>
      {content}
    </Link>
  ) : (
    <article className="info-card">{content}</article>
  );
}

export default InfoCard;

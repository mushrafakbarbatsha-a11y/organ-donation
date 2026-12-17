import { FiArrowRight, FiBookOpen, FiCalendar, FiUsers } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./HomePage.css";

const featureCards = [
  {
    icon: FiBookOpen,
    title: "Reliable awareness",
    text: "Clear educational content with official source references.",
    link: "/awareness",
  },
  {
    icon: FiUsers,
    title: "Community action",
    text: "Discover campaigns and volunteer opportunities near you.",
    link: "/campaigns",
  },
  {
    icon: FiCalendar,
    title: "Informed participation",
    text: "Understand the process before taking the next step.",
    link: "/about",
  },
];

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="section-kicker">Organ donation awareness</p>
          <h1>Every Heart Matters.</h1>
          <h2>Every Life Deserves Hope.</h2>
          <p className="hero-description">
            OrganConnect helps communities learn, discuss and act with clarity,
            respect and trusted guidance.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/awareness">
              Explore awareness
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link className="button button-secondary" to="/about">
              Learn about OrganConnect
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-heart">
            <span>OC</span>
          </div>
        </div>
      </section>

      <section className="feature-section" aria-labelledby="feature-heading">
        <div className="section-heading">
          <p className="section-kicker">A clearer path forward</p>
          <h2 id="feature-heading">Learn. Discuss. Participate.</h2>
        </div>
        <div className="feature-grid">
          {featureCards.map(({ icon: Icon, title, text, link }) => (
            <Link className="feature-card" to={link} key={title}>
              <span className="feature-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="card-link">
                Learn more <FiArrowRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="awareness-banner">
        <div>
          <p className="section-kicker">Important guidance</p>
          <h2>Awareness is not medical advice.</h2>
          <p>
            Always consult qualified healthcare professionals for medical
            decisions. Official donor registration follows applicable legal and
            governmental procedures.
          </p>
        </div>
        <Link className="button button-secondary" to="/about">
          Read our approach
        </Link>
      </section>
    </div>
  );
}

export default HomePage;

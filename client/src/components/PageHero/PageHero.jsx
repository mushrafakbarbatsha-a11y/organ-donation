import "./PageHero.css";

function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="page-hero">
      <div className="page-hero-content">
        <p className="section-kicker">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
        {children}
      </div>
    </section>
  );
}

export default PageHero;

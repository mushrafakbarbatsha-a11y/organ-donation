import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const myths = [
  {
    myth: "A donor card is always enough for every situation.",
    fact: "Requirements differ by circumstance and applicable law. Official authorization and institutional procedures remain important.",
  },
  {
    myth: "Doctors will stop trying to save a person because they are a donor.",
    fact: "Organ donation decisions do not replace emergency and critical care. Medical teams assess and treat the patient according to clinical needs.",
  },
  {
    myth: "Every person can donate every organ or tissue.",
    fact: "Medical suitability depends on individual circumstances, timing and official clinical assessment.",
  },
  {
    myth: "A family discussion is unnecessary.",
    fact: "Discussing wishes with family can reduce uncertainty, but applicable legal and authorization procedures still apply.",
  },
];

const sources = [
  {
    label: "National Organ and Tissue Transplant Organisation",
    url: "https://notto.mohfw.gov.in/",
  },
];

function MythsPage() {
  return (
    <>
      <PageHero
        eyebrow="Myths and facts"
        title="Separate common misconceptions from careful, verified guidance."
        description="These examples are general awareness statements. Medical and legal details should always be confirmed with qualified professionals and official sources."
      />
      <div className="content-container">
        <section className="content-section content-grid content-grid-two">
          {myths.map((item) => (
            <article className="info-card" key={item.myth}>
              <h2>Myth</h2>
              <p>{item.myth}</p>
              <h2>Fact</h2>
              <p>{item.fact}</p>
            </article>
          ))}
        </section>

        <SourceReferences
          sources={sources}
          lastReviewed="17 December 2026"
        />
      </div>
    </>
  );
}

export default MythsPage;

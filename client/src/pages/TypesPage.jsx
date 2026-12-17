import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const sources = [
  {
    label: "National Organ and Tissue Transplant Organisation",
    url: "https://notto.mohfw.gov.in/",
  },
];

function TypesPage() {
  return (
    <>
      <PageHero
        eyebrow="Types of organ donation"
        title="Different pathways, one shared need for informed consent."
        description="The terms below provide general awareness. Eligibility and legal procedures depend on official medical and governmental processes."
      />
      <div className="content-container">
        <section className="content-section content-grid content-grid-two">
          <article className="info-card">
            <h2>Living donation</h2>
            <p>
              A living person may donate certain organs or tissues under
              applicable law and clinical evaluation. The process requires
              independent authorization and qualified medical assessment.
            </p>
          </article>
          <article className="info-card">
            <h2>Deceased donation</h2>
            <p>
              Donation after death follows applicable consent, authorization,
              medical and legal procedures. Family and institutional roles
              differ by circumstance and jurisdiction.
            </p>
          </article>
          <article className="info-card">
            <h2>Organ donation</h2>
            <p>
              Organs are body parts that perform essential functions. Their
              donation and transplantation are governed by clinical,
              authorization and legal processes.
            </p>
          </article>
          <article className="info-card">
            <h2>Tissue donation</h2>
            <p>
              Tissue donation may involve different tissues and procedures.
              Applicable consent and screening requirements should be confirmed
              through official healthcare sources.
            </p>
          </article>
        </section>

        <section className="content-section">
          <div className="content-callout">
            <p>
              This page does not determine whether anyone is medically eligible
              to donate. Only qualified healthcare professionals can assess
              individual medical circumstances.
            </p>
          </div>
        </section>

        <SourceReferences
          sources={sources}
          lastReviewed="17 December 2026"
        />
      </div>
    </>
  );
}

export default TypesPage;

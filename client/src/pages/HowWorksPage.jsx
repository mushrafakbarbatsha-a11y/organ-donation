import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const sources = [
  {
    label: "National Organ and Tissue Transplant Organisation",
    url: "https://notto.mohfw.gov.in/",
  },
];

function HowWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How donation works"
        title="A general process for informed awareness."
        description="The exact process depends on the type of donation, clinical circumstances and applicable law. This overview does not replace official procedures."
      />
      <div className="content-container">
        <section className="content-section">
          <ol className="steps-list">
            <li>
              <strong>Learn and discuss</strong>
              Understand the basic concepts and discuss wishes with family
              members and trusted healthcare professionals.
            </li>
            <li>
              <strong>Use official guidance</strong>
              Review the applicable government, state and healthcare authority
              resources.
            </li>
            <li>
              <strong>Complete authorized procedures</strong>
              Follow official registration, consent and authorization
              requirements. Do not rely on an internal awareness pledge.
            </li>
            <li>
              <strong>Receive clinical assessment</strong>
              Qualified medical teams assess individual circumstances and
              determine appropriate next steps.
            </li>
            <li>
              <strong>Follow institutional processes</strong>
              Hospitals and authorized organizations apply applicable legal,
              clinical and administrative processes.
            </li>
          </ol>
        </section>

        <section className="content-section">
          <div className="content-callout">
            <p>
              OrganConnect cannot promise a successful transplantation,
              determine eligibility or arrange organ procurement.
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

export default HowWorksPage;

import { FiExternalLink } from "react-icons/fi";
import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const sources = [
  {
    label: "Official NOTTO website",
    url: "https://notto.mohfw.gov.in/",
  },
  {
    label: "Ministry of Health & Family Welfare",
    url: "https://www.mohfw.gov.in/",
  },
];

function OfficialRegistrationPage() {
  return (
    <>
      <PageHero
        eyebrow="Official registration guidance"
        title="Begin with official government resources."
        description="OrganConnect cannot complete official donor registration. Use the applicable government and healthcare channels for authorization and legal procedures."
      />
      <div className="content-container">
        <section className="content-section">
          <ol className="steps-list">
            <li>
              <strong>Review official information</strong>
              Visit the official NOTTO website and read current guidance for
              your location and circumstances.
            </li>
            <li>
              <strong>Confirm the applicable authority</strong>
              Registration and authorization routes may differ by state,
              institution and type of donation.
            </li>
            <li>
              <strong>Discuss with qualified professionals</strong>
              Ask healthcare professionals about medical suitability and
              individual implications.
            </li>
            <li>
              <strong>Complete authorized forms</strong>
              Follow official instructions and provide only the information
              requested by the authorized authority.
            </li>
          </ol>
        </section>

        <section className="content-section">
          <div className="content-callout">
            <p>
              An OrganConnect pledge is an internal voluntary awareness record.
              It is not official donor registration or legally sufficient
              consent.
            </p>
          </div>
          <a
            className="button button-primary"
            href="https://notto.mohfw.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Visit official NOTTO website
            <FiExternalLink aria-hidden="true" />
          </a>
        </section>

        <SourceReferences
          sources={sources}
          lastReviewed="17 December 2026"
        />
      </div>
    </>
  );
}

export default OfficialRegistrationPage;

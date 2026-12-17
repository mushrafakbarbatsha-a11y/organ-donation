import { FiHeart, FiShield, FiUsers } from "react-icons/fi";
import InfoCard from "../components/InfoCard/InfoCard";
import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const sources = [
  {
    label: "National Organ and Tissue Transplant Organisation",
    url: "https://notto.mohfw.gov.in/",
  },
  {
    label: "Ministry of Health & Family Welfare",
    url: "https://www.mohfw.gov.in/",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About OrganConnect"
        title="Clear information can support more informed conversations."
        description="OrganConnect is a community awareness platform focused on education, respectful dialogue and guidance toward official resources."
      />
      <div className="content-container">
        <section className="content-section">
          <h2>Our purpose</h2>
          <p>
            We help people understand organ and tissue donation concepts,
            discuss them with family members and find official information.
            OrganConnect does not provide medical advice, determine eligibility,
            match donors and recipients or arrange transplantation.
          </p>
        </section>

        <section className="content-section content-grid">
          <InfoCard
            icon={FiHeart}
            title="Dignity first"
            text="We use respectful language and avoid promises, pressure or sensational claims."
          />
          <InfoCard
            icon={FiShield}
            title="Official guidance"
            text="We direct users to governmental and healthcare authorities for procedures and legal requirements."
          />
          <InfoCard
            icon={FiUsers}
            title="Community learning"
            text="We support awareness campaigns and informed family discussion."
          />
        </section>

        <section className="content-section">
          <div className="content-callout">
            <p>
              OrganConnect voluntary pledges are internal awareness records.
              They are not official donor registration or legally sufficient
              consent.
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

export default AboutPage;

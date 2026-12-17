import {
  FiBookOpen,
  FiHelpCircle,
  FiInfo,
  FiList,
  FiShield,
} from "react-icons/fi";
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

function AwarenessPage() {
  return (
    <>
      <PageHero
        eyebrow="Awareness centre"
        title="Start with trusted, understandable information."
        description="Explore the basic concepts, common questions and official guidance that can support a thoughtful discussion."
      />
      <div className="content-container">
        <section className="content-section content-grid">
          <InfoCard
            icon={FiList}
            title="Types of donation"
            text="Understand the difference between living and deceased donation, and organ and tissue donation."
            to="/awareness/types"
          />
          <InfoCard
            icon={FiInfo}
            title="Myths and facts"
            text="Review common misconceptions with clear, cautious explanations."
            to="/awareness/myths"
          />
          <InfoCard
            icon={FiHelpCircle}
            title="Frequently asked questions"
            text="Find concise answers about general awareness and official procedures."
            to="/awareness/faqs"
          />
          <InfoCard
            icon={FiBookOpen}
            title="How donation works"
            text="Learn the general sequence without medical promises or eligibility claims."
            to="/how-donation-works"
          />
          <InfoCard
            icon={FiShield}
            title="Official registration guidance"
            text="Use official government resources for registration and legal procedures."
            to="/official-registration"
          />
        </section>

        <section className="content-section">
          <div className="content-callout">
            <p>
              Information on this platform is educational. It cannot replace
              advice from qualified healthcare professionals or official
              government procedures.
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

export default AwarenessPage;

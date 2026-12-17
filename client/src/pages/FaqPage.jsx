import FaqAccordion from "../components/FaqAccordion/FaqAccordion";
import PageHero from "../components/PageHero/PageHero";
import SourceReferences from "../components/SourceReferences/SourceReferences";
import "../styles/content.css";

const faqItems = [
  {
    question: "Is OrganConnect an official donor registration service?",
    answer:
      "No. OrganConnect provides awareness and community engagement. Official donor registration must follow the procedures of the applicable government authority.",
  },
  {
    question: "Can OrganConnect decide whether someone is eligible to donate?",
    answer:
      "No. Medical eligibility requires assessment by qualified healthcare professionals and applicable clinical processes.",
  },
  {
    question: "Does a voluntary pledge create legal consent?",
    answer:
      "No. An internal OrganConnect pledge is not official registration or legally sufficient consent.",
  },
  {
    question: "Where should I seek official registration guidance?",
    answer:
      "Use the official NOTTO website and applicable state or institutional channels. The official-registration page explains where to begin.",
  },
  {
    question: "Can OrganConnect match donors and recipients?",
    answer:
      "No. OrganConnect does not match donors and recipients, allocate organs or arrange procurement.",
  },
];

const sources = [
  {
    label: "National Organ and Tissue Transplant Organisation",
    url: "https://notto.mohfw.gov.in/",
  },
];

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Answers about awareness, not medical decisions."
        description="Use these responses as a starting point. For personal medical or legal questions, consult qualified professionals and official authorities."
      />
      <div className="content-container">
        <section className="content-section">
          <FaqAccordion items={faqItems} />
        </section>

        <SourceReferences
          sources={sources}
          lastReviewed="17 December 2026"
        />
      </div>
    </>
  );
}

export default FaqPage;

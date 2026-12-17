import { useEffect, useState } from "react";
import api from "../services/api";
import "./VolunteerPages.css";

function VolunteerCertificatePage() {
  const [certificate, setCertificate] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/volunteers/certificate")
      .then((response) => setCertificate(response.data.data.certificate))
      .catch((error) => {
        setMessage(
          error.response?.data?.message ||
            "Unable to load certificate information."
        );
      });
  }, []);

  if (!certificate && !message) {
    return <div className="volunteer-loading">Loading certificate...</div>;
  }

  return (
    <section className="volunteer-page">
      <div className="volunteer-container">
        {message && <div className="volunteer-message">{message}</div>}
        {certificate && (
          <article className="certificate print-area">
            <p className="section-kicker">OrganConnect volunteer certificate</p>
            <h1>Certificate of Participation</h1>
            <p>
              This certificate recognizes{" "}
              <strong>{certificate.person.full_name}</strong> for participation
              in the following OrganConnect awareness activities.
            </p>
            <ul>
              {certificate.campaigns.map((campaign) => (
                <li key={`${campaign.title}-${campaign.event_date}`}>
                  {campaign.title} ·{" "}
                  {new Date(campaign.event_date).toLocaleDateString()}
                </li>
              ))}
            </ul>
            <p className="certificate-note">
              This is a community participation certificate, not a medical or
              professional qualification.
            </p>
            <button
              className="button button-primary no-print"
              type="button"
              onClick={() => window.print()}
            >
              Print certificate
            </button>
          </article>
        )}
      </div>
    </section>
  );
}

export default VolunteerCertificatePage;

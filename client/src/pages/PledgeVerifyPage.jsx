import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import "./PledgePage.css";

function PledgeVerifyPage() {
  const { code } = useParams();
  const [pledge, setPledge] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/pledges/verify/${code}`)
      .then((response) => setPledge(response.data.data.pledge))
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "This acknowledgement could not be verified."
        );
      });
  }, [code]);

  return (
    <section className="pledge-page">
      <div className="pledge-container pledge-verification">
        <p className="section-kicker">Acknowledgement verification</p>
        <h1>{pledge ? "Acknowledgement verified" : "Verification result"}</h1>
        {error && <div className="pledge-message">{error}</div>}
        {pledge && (
          <div className="verification-card">
            <dl>
              <div>
                <dt>Acknowledgement number</dt>
                <dd>{pledge.acknowledgementNumber}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{pledge.status}</dd>
              </div>
              <div>
                <dt>Created</dt>
                <dd>{new Date(pledge.createdAt).toLocaleDateString()}</dd>
              </div>
            </dl>
            <p>
              This verification confirms an internal OrganConnect awareness
              pledge only. It is not official donor registration or legal
              consent.
            </p>
          </div>
        )}
        <Link className="button button-primary" to="/official-registration">
          View official registration guidance
        </Link>
      </div>
    </section>
  );
}

export default PledgeVerifyPage;

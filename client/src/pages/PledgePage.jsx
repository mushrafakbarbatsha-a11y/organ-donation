import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import api from "../services/api";
import "./PledgePage.css";

const initialPreferences = {
  organDonation: false,
  tissueDonation: false,
  familyDiscussion: false,
};

function PledgePage() {
  const [pledges, setPledges] = useState([]);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/pledges/me")
      .then((response) => {
        const loadedPledges = response.data.data.pledges;
        setPledges(loadedPledges);
        const active = loadedPledges.find(
          (pledge) => pledge.status === "submitted"
        );

        if (active?.preferences) {
          setPreferences({
            organDonation: Boolean(active.preferences.organDonation),
            tissueDonation: Boolean(active.preferences.tissueDonation),
            familyDiscussion: Boolean(active.preferences.familyDiscussion),
          });
        }
      })
      .catch((error) => {
        setMessage(
          error.response?.data?.message ||
            "Unable to load pledge history."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  function updatePreference(event) {
    setPreferences((current) => ({
      ...current,
      [event.target.name]: event.target.checked,
    }));
  }

  async function createPledge(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await api.post("/pledges", {
        preferences,
        consent_acknowledged: consent,
      });
      setPledges((current) => [response.data.data.pledge, ...current]);
      setConsent(false);
      setPreferences(initialPreferences);
      setMessage("Your voluntary pledge acknowledgement was created.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to create the pledge acknowledgement."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function updatePledge(pledgeId) {
    setMessage("");

    try {
      const response = await api.patch(`/pledges/${pledgeId}`, {
        preferences,
      });
      setPledges((current) =>
        current.map((pledge) =>
          pledge.id === pledgeId
            ? { ...pledge, preferences: response.data.data.preferences }
            : pledge
        )
      );
      setMessage("Pledge preferences updated.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to update pledge preferences."
      );
    }
  }

  async function withdrawPledge(pledgeId) {
    setMessage("");

    try {
      await api.post(`/pledges/${pledgeId}/withdraw`);
      setPledges((current) =>
        current.map((pledge) =>
          pledge.id === pledgeId
            ? { ...pledge, status: "withdrawn" }
            : pledge
        )
      );
      setMessage("Pledge withdrawn.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to withdraw this pledge."
      );
    }
  }

  const activePledge = pledges.find((pledge) => pledge.status === "submitted");

  return (
    <section className="pledge-page">
      <div className="pledge-container">
        <header className="pledge-heading">
          <p className="section-kicker">Voluntary donor pledge</p>
          <h1>Record an awareness pledge.</h1>
          <p>
            This internal pledge is optional and does not provide official donor
            registration or legally sufficient consent.
          </p>
        </header>

        {message && <div className="pledge-message">{message}</div>}

        {!loading && !activePledge && (
          <form className="pledge-form" onSubmit={createPledge}>
            <h2>Your pledge preferences</h2>
            <p>
              Select only the topics you want to record. This form does not
              collect medical information or determine eligibility.
            </p>
            <label className="pledge-checkbox">
              <input
                type="checkbox"
                name="organDonation"
                checked={preferences.organDonation}
                onChange={updatePreference}
              />
              <span>I want to learn more about organ donation.</span>
            </label>
            <label className="pledge-checkbox">
              <input
                type="checkbox"
                name="tissueDonation"
                checked={preferences.tissueDonation}
                onChange={updatePreference}
              />
              <span>I want to learn more about tissue donation.</span>
            </label>
            <label className="pledge-checkbox">
              <input
                type="checkbox"
                name="familyDiscussion"
                checked={preferences.familyDiscussion}
                onChange={updatePreference}
              />
              <span>I want to discuss my wishes with family members.</span>
            </label>
            <label className="pledge-checkbox pledge-consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                required
              />
              <span>
                I understand this is an internal voluntary pledge, not official
                donor registration or legal consent.
              </span>
            </label>
            <button
              className="button button-primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Recording..." : "Create pledge acknowledgement"}
            </button>
          </form>
        )}

        {activePledge && (
          <div className="acknowledgement print-area">
            <div>
              <p className="section-kicker">Pledge acknowledgement</p>
              <h2>{activePledge.acknowledgement_number}</h2>
              <p>
                This acknowledgement records a voluntary awareness pledge only.
                It is not official donor registration or legally sufficient
                consent.
              </p>
              <dl>
                <div>
                  <dt>Status</dt>
                  <dd>{activePledge.status}</dd>
                </div>
                <div>
                  <dt>Created</dt>
                  <dd>
                    {new Date(activePledge.created_at).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
              <div className="pledge-edit-preferences">
                <h3>Edit pledge preferences</h3>
                <label className="pledge-checkbox">
                  <input
                    type="checkbox"
                    name="organDonation"
                    checked={preferences.organDonation}
                    onChange={updatePreference}
                  />
                  <span>Learn more about organ donation</span>
                </label>
                <label className="pledge-checkbox">
                  <input
                    type="checkbox"
                    name="tissueDonation"
                    checked={preferences.tissueDonation}
                    onChange={updatePreference}
                  />
                  <span>Learn more about tissue donation</span>
                </label>
                <label className="pledge-checkbox">
                  <input
                    type="checkbox"
                    name="familyDiscussion"
                    checked={preferences.familyDiscussion}
                    onChange={updatePreference}
                  />
                  <span>Discuss wishes with family members</span>
                </label>
              </div>
            </div>
            <QRCodeSVG
              value={`${window.location.origin}/pledge/verify/${activePledge.verification_code}`}
              size={150}
              level="M"
            />
            <div className="acknowledgement-actions no-print">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => window.print()}
              >
                Print acknowledgement
              </button>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => updatePledge(activePledge.id)}
              >
                Save preference changes
              </button>
              <button
                className="button button-danger"
                type="button"
                onClick={() => withdrawPledge(activePledge.id)}
              >
                Withdraw pledge
              </button>
            </div>
          </div>
        )}

        {!loading && pledges.length > 0 && (
          <section className="pledge-history">
            <h2>Pledge history</h2>
            {pledges.map((pledge) => (
              <article key={pledge.id}>
                <div>
                  <h3>{pledge.acknowledgement_number}</h3>
                  <p>
                    {new Date(pledge.created_at).toLocaleDateString()} ·{" "}
                    {pledge.status}
                  </p>
                </div>
                <span>{pledge.status}</span>
              </article>
            ))}
          </section>
        )}
      </div>
    </section>
  );
}

export default PledgePage;

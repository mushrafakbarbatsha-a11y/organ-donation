import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./VolunteerPages.css";

function VolunteerProfilePage() {
  const [volunteer, setVolunteer] = useState(null);
  const [history, setHistory] = useState([]);
  const [form, setForm] = useState({ availability: "", skills: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/volunteers/me"),
      api.get("/volunteers/campaign-history"),
    ])
      .then(([profileResponse, historyResponse]) => {
        const profile = profileResponse.data.data.volunteer;
        setVolunteer(profile);
        setForm({
          availability: profile.availability || "",
          skills: profile.skills || "",
        });
        setHistory(historyResponse.data.data.campaigns);
      })
      .catch((error) => {
        setMessage(
          error.response?.data?.message ||
            "Unable to load volunteer profile."
        );
      });
  }, []);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await api.patch("/volunteers/me", form);
      setVolunteer((current) => ({ ...current, ...form }));
      setMessage("Volunteer profile updated.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to update volunteer profile."
      );
    }
  }

  if (!volunteer && !message) {
    return <div className="volunteer-loading">Loading volunteer profile...</div>;
  }

  return (
    <section className="volunteer-page">
      <div className="volunteer-container">
        <p className="section-kicker">Volunteer profile</p>
        <h1>{volunteer?.full_name || "Volunteer profile"}</h1>
        {message && <div className="volunteer-message">{message}</div>}
        {volunteer && (
          <>
            <div className="volunteer-status">
              Approval status: <strong>{volunteer.approval_status}</strong>
            </div>
            <form className="volunteer-form" onSubmit={handleSubmit}>
              <label>
                Availability
                <input
                  name="availability"
                  value={form.availability}
                  onChange={updateField}
                  required
                />
              </label>
              <label>
                Skills and interests
                <textarea
                  name="skills"
                  value={form.skills}
                  onChange={updateField}
                  rows="5"
                  required
                />
              </label>
              <button className="button button-primary" type="submit">
                Save profile
              </button>
            </form>
          </>
        )}

        <section className="volunteer-history">
          <h2>Campaign participation history</h2>
          {history.length === 0 && <p>No campaign registrations yet.</p>}
          {history.map((campaign) => (
            <article key={campaign.id}>
              <div>
                <h3>{campaign.title}</h3>
                <p>
                  {new Date(campaign.event_date).toLocaleString()} ·{" "}
                  {campaign.status}
                </p>
              </div>
              <Link to={`/campaigns/${campaign.slug}`}>View campaign</Link>
            </article>
          ))}
        </section>
      </div>
    </section>
  );
}

export default VolunteerProfilePage;

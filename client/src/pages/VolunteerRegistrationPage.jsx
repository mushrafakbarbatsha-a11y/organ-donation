import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./VolunteerPages.css";

function VolunteerRegistrationPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ availability: "", skills: "" });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      await api.post("/volunteers/register", form);
      navigate("/volunteer/profile");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to submit the volunteer application."
      );
      setSubmitting(false);
    }
  }

  return (
    <section className="volunteer-page">
      <div className="volunteer-container">
        <p className="section-kicker">Volunteer registration</p>
        <h1>Support community awareness.</h1>
        <p>
          Submit an application for review. Approval does not create medical
          authorization or eligibility.
        </p>
        {message && <div className="volunteer-message">{message}</div>}
        <form className="volunteer-form" onSubmit={handleSubmit}>
          <label>
            Availability
            <input
              name="availability"
              value={form.availability}
              onChange={updateField}
              placeholder="Example: weekends and evenings"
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
              placeholder="Example: public speaking, event coordination"
              required
            />
          </label>
          <button className="button button-primary" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit volunteer application"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default VolunteerRegistrationPage;

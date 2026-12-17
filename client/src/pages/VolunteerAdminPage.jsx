import { useEffect, useState } from "react";
import api from "../services/api";
import "./VolunteerPages.css";

function VolunteerAdminPage() {
  const [volunteers, setVolunteers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/volunteers/manage")
      .then((response) => setVolunteers(response.data.data.volunteers))
      .catch((error) => {
        setMessage(
          error.response?.data?.message ||
            "Unable to load volunteer applications."
        );
      });
  }, []);

  async function updateApproval(id, status) {
    try {
      await api.patch(`/volunteers/${id}/approval`, { status });
      setVolunteers((current) =>
        current.map((volunteer) =>
          volunteer.id === id
            ? { ...volunteer, approval_status: status }
            : volunteer
        )
      );
      setMessage(`Volunteer application ${status}.`);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to update volunteer approval."
      );
    }
  }

  return (
    <section className="volunteer-page">
      <div className="volunteer-container">
        <p className="section-kicker">Volunteer administration</p>
        <h1>Review volunteer applications.</h1>
        {message && <div className="volunteer-message">{message}</div>}
        <div className="volunteer-admin-list">
          {volunteers.map((volunteer) => (
            <article key={volunteer.id}>
              <div>
                <h2>{volunteer.full_name || volunteer.email}</h2>
                <p>{volunteer.email}</p>
                <p>
                  Availability: {volunteer.availability || "Not provided"}
                </p>
                <p>Skills: {volunteer.skills || "Not provided"}</p>
                <span>Status: {volunteer.approval_status}</span>
              </div>
              {volunteer.approval_status === "pending" && (
                <div className="volunteer-admin-actions">
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => updateApproval(volunteer.id, "approved")}
                  >
                    Approve
                  </button>
                  <button
                    className="button button-danger"
                    type="button"
                    onClick={() => updateApproval(volunteer.id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VolunteerAdminPage;

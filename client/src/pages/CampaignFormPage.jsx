import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./CampaignPages.css";

const initialForm = {
  title: "",
  description: "",
  event_date: "",
  location: "",
  city: "",
  state: "",
  status: "draft",
  capacity: "",
};

function CampaignFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    api
      .get("/campaigns/manage")
      .then((response) => {
        const campaign = response.data.data.campaigns.find(
          (item) => String(item.id) === id
        );

        if (!campaign) {
          setMessage("Campaign not found or not editable.");
          return;
        }

        setForm({
          title: campaign.title,
          description: campaign.description,
          event_date: new Date(campaign.event_date)
            .toISOString()
            .slice(0, 16),
          location: campaign.location,
          city: campaign.city,
          state: campaign.state,
          status: campaign.status,
          capacity: campaign.capacity || "",
        });
      })
      .catch((error) => {
        setMessage(
          error.response?.data?.message || "Unable to load the campaign."
        );
      });
  }, [id]);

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

    const body = {
      ...form,
      capacity: form.capacity ? Number(form.capacity) : null,
    };

    try {
      if (id) {
        await api.patch(`/campaigns/${id}`, body);
      } else {
        await api.post("/campaigns", body);
      }
      navigate("/campaigns/manage");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save the campaign."
      );
      setSubmitting(false);
    }
  }

  return (
    <section className="campaign-page">
      <div className="campaign-form-container">
        <p className="section-kicker">Campaign management</p>
        <h1>{id ? "Edit campaign" : "Create campaign"}</h1>
        {message && <div className="campaign-message">{message}</div>}
        <form className="campaign-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              required
            />
          </label>
          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              rows="5"
              required
            />
          </label>
          <label>
            Event date and time
            <input
              name="event_date"
              type="datetime-local"
              value={form.event_date}
              onChange={updateField}
              required
            />
          </label>
          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={updateField}
              required
            />
          </label>
          <label>
            City
            <input name="city" value={form.city} onChange={updateField} required />
          </label>
          <label>
            State
            <input
              name="state"
              value={form.state}
              onChange={updateField}
              required
            />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={updateField}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </label>
          <label>
            Capacity (optional)
            <input
              name="capacity"
              type="number"
              min="1"
              value={form.capacity}
              onChange={updateField}
            />
          </label>
          <button className="button button-primary" disabled={submitting}>
            {submitting ? "Saving..." : "Save campaign"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default CampaignFormPage;

import { useEffect, useState } from "react";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./CampaignPages.css";

function CampaignDetailsPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [campaign, setCampaign] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get(`/campaigns/${slug}`)
      .then((response) => setCampaign(response.data.data.campaign))
      .catch((error) => {
        setMessage(
          error.response?.data?.message || "Unable to load campaign details."
        );
      });
  }, [slug]);

  async function register() {
    setMessage("");

    try {
      await api.post(`/campaigns/${campaign.id}/register`);
      setRegistered(true);
      setMessage("Your campaign registration is confirmed.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to register for this campaign."
      );
    }
  }

  async function cancel() {
    setMessage("");

    try {
      await api.delete(`/campaigns/${campaign.id}/register`);
      setRegistered(false);
      setMessage("Your campaign registration was cancelled.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to cancel this campaign registration."
      );
    }
  }

  if (!campaign && !message) {
    return <div className="campaign-loading">Loading campaign...</div>;
  }

  if (!campaign) {
    return <div className="campaign-loading">{message}</div>;
  }

  return (
    <section className="campaign-page">
      <div className="campaign-detail">
        <p className="section-kicker">Campaign details</p>
        <h1>{campaign.title}</h1>
        <p className="campaign-description">{campaign.description}</p>
        <div className="campaign-meta">
          <span>
            <FiCalendar aria-hidden="true" />
            {new Date(campaign.event_date).toLocaleString()}
          </span>
          <span>
            <FiMapPin aria-hidden="true" />
            {campaign.location}, {campaign.city}, {campaign.state}
          </span>
        </div>
        {message && <div className="campaign-message">{message}</div>}
        {user ? (
          registered ? (
            <button
              className="button button-secondary"
              type="button"
              onClick={cancel}
            >
              Cancel registration
            </button>
          ) : (
            <button
              className="button button-primary"
              type="button"
              onClick={register}
            >
              Register for campaign
            </button>
          )
        ) : (
          <p>Sign in to register for this campaign.</p>
        )}
      </div>
    </section>
  );
}

export default CampaignDetailsPage;

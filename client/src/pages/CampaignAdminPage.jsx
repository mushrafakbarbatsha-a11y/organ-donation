import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./CampaignPages.css";

function CampaignAdminPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/campaigns/manage")
      .then(async (response) => {
        const managed = response.data.data.campaigns;
        setCampaigns(managed);
        const entries = await Promise.all(
          managed.map(async (campaign) => {
            const analyticsResponse = await api.get(
              `/campaigns/${campaign.id}/analytics`
            );
            return [
              campaign.id,
              analyticsResponse.data.data.analytics,
            ];
          })
        );
        setAnalytics(Object.fromEntries(entries));
      })
      .catch((error) => {
        setMessage(
          error.response?.data?.message ||
            "Unable to load managed campaigns."
        );
      });
  }, []);

  async function deleteCampaign(id) {
    try {
      await api.delete(`/campaigns/${id}`);
      setCampaigns((current) =>
        current.filter((campaign) => campaign.id !== id)
      );
      setMessage("Campaign deleted.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete the campaign."
      );
    }
  }

  return (
    <section className="campaign-page">
      <div className="campaign-container">
        <div className="campaign-admin-heading">
          <div>
            <p className="section-kicker">Campaign management</p>
            <h1>Manage campaigns</h1>
          </div>
          <Link className="button button-primary" to="/campaigns/create">
            Create campaign
          </Link>
        </div>
        {message && <div className="campaign-message">{message}</div>}
        <div className="campaign-admin-list">
          {campaigns.map((campaign) => (
            <article key={campaign.id}>
              <div>
                <h2>{campaign.title}</h2>
                <p>
                  {new Date(campaign.event_date).toLocaleString()} ·{" "}
                  {campaign.status}
                </p>
                {analytics[campaign.id] && (
                  <p>
                    Registrations: {analytics[campaign.id].total} · Confirmed:{" "}
                    {analytics[campaign.id].statusCounts.confirmed} · Attended:{" "}
                    {analytics[campaign.id].statusCounts.attended}
                  </p>
                )}
              </div>
              <div className="campaign-admin-actions">
                <Link
                  className="button button-secondary"
                  to={`/campaigns/${campaign.id}/edit`}
                >
                  Edit
                </Link>
                <button
                  className="button button-danger"
                  type="button"
                  onClick={() => deleteCampaign(campaign.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CampaignAdminPage;

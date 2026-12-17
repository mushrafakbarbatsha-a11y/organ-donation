import { useEffect, useState } from "react";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import "./CampaignPages.css";

function CampaignsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [campaigns, setCampaigns] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    city: searchParams.get("city") || "",
    state: searchParams.get("state") || "",
  });

  useEffect(() => {
    setLoading(true);
    api
      .get("/campaigns", {
        params: {
          search: searchParams.get("search") || undefined,
          city: searchParams.get("city") || undefined,
          state: searchParams.get("state") || undefined,
          status: "published",
          page: searchParams.get("page") || 1,
          limit: 12,
        },
      })
      .then((response) => {
        setCampaigns(response.data.data.campaigns);
        setPagination(response.data.data.pagination);
        setError("");
      })
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "Unable to load campaigns."
        );
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  function updateFilter(event) {
    setFilters((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function applyFilters(event) {
    event.preventDefault();
    const params = {};

    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim()) {
        params[key] = value.trim();
      }
    });

    setSearchParams(params);
  }

  function changePage(page) {
    const params = Object.fromEntries(searchParams.entries());
    params.page = String(page);
    setSearchParams(params);
  }

  return (
    <section className="campaign-page">
      <div className="campaign-container">
        <header className="campaign-heading">
          <p className="section-kicker">Campaigns and events</p>
          <h1>Join community awareness activities.</h1>
          <p>
            Search published campaigns and register for an activity that fits
            your location and availability.
          </p>
        </header>

        <form className="campaign-filters" onSubmit={applyFilters}>
          <label>
            Search
            <input
              name="search"
              value={filters.search}
              onChange={updateFilter}
              placeholder="Campaign title or topic"
            />
          </label>
          <label>
            City
            <input
              name="city"
              value={filters.city}
              onChange={updateFilter}
            />
          </label>
          <label>
            State
            <input
              name="state"
              value={filters.state}
              onChange={updateFilter}
            />
          </label>
          <button className="button button-primary" type="submit">
            Apply filters
          </button>
        </form>

        {error && <div className="campaign-message">{error}</div>}
        {loading && <p>Loading campaigns...</p>}
        {!loading && campaigns.length === 0 && (
          <p>No published campaigns match these filters.</p>
        )}

        <div className="campaign-grid">
          {campaigns.map((campaign) => (
            <Link
              className="campaign-card"
              to={`/campaigns/${campaign.slug}`}
              key={campaign.id}
            >
              <p className="campaign-status">{campaign.status}</p>
              <h2>{campaign.title}</h2>
              <p>{campaign.description}</p>
              <span>
                <FiCalendar aria-hidden="true" />
                {new Date(campaign.event_date).toLocaleString()}
              </span>
              <span>
                <FiMapPin aria-hidden="true" />
                {campaign.location}, {campaign.city}, {campaign.state}
              </span>
            </Link>
          ))}
        </div>

        {pagination && pagination.totalPages > 1 && (
          <div className="campaign-pagination">
            {Array.from(
              { length: pagination.totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                className={page === pagination.page ? "active" : ""}
                onClick={() => changePage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default CampaignsPage;

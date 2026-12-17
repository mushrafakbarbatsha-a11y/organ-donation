import { FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function DashboardPage() {
  const { user } = useAuth();

  return (
    <section className="dashboard-page">
      <div className="dashboard-card">
        <span className="dashboard-icon">
          <FiUser aria-hidden="true" />
        </span>
        <p className="section-kicker">User dashboard</p>
        <h1>Welcome, {user.fullName || user.email}</h1>
        <p>
          Your account is active. Community features will be added in the
          following development phases.
        </p>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{user.role}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default DashboardPage;

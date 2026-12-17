import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function ResetPasswordPage() {
  const { resetPassword } = useAuth();
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const token = searchParams.get("token") || "";

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      await resetPassword({ token, password });
      setMessage("Your password has been reset. You can now sign in.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to reset your password. The link may have expired."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="section-kicker">Choose a new password</p>
        <h1>Reset password</h1>
        {!token && (
          <div className="form-error">
            The reset link is missing its secure token.
          </div>
        )}
        {message && <div className="form-success">{message}</div>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="reset-password">New password</label>
          <input
            id="reset-password"
            type="password"
            autoComplete="new-password"
            minLength="8"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <small>Use 8+ characters with uppercase, lowercase and a number.</small>
          <button
            className="button button-primary"
            disabled={submitting || !token}
          >
            {submitting ? "Resetting..." : "Reset password"}
          </button>
        </form>
        <div className="auth-links">
          <Link to="/login">Return to sign in</Link>
        </div>
      </div>
    </section>
  );
}

export default ResetPasswordPage;

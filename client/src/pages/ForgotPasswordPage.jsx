import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await forgotPassword(email);
      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to submit the request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="section-kicker">Password recovery</p>
        <h1>Forgot your password?</h1>
        <p>Enter your account email. We will not reveal whether it exists.</p>
        {message && <div className="form-success">{message}</div>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="forgot-email">Email address</label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button className="button button-primary" disabled={submitting}>
            {submitting ? "Sending..." : "Send reset instructions"}
          </button>
        </form>
        <div className="auth-links">
          <Link to="/login">Return to sign in</Link>
        </div>
      </div>
    </section>
  );
}

export default ForgotPasswordPage;

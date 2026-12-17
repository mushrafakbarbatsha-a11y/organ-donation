import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function RegisterPage() {
  const { register, authError, clearAuthError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    language: "en",
  });
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    clearAuthError();
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      await register(form);
      navigate("/login?registered=1");
    } catch (_error) {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="section-kicker">Join the community</p>
        <h1>Create your account</h1>
        <p>
          Registration enables community features. It does not create official
          donor registration.
        </p>
        {authError && <div className="form-error">{authError}</div>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            name="full_name"
            type="text"
            autoComplete="name"
            value={form.full_name}
            onChange={updateField}
            required
          />
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateField}
            required
          />
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength="8"
            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}"
            title="Use 8+ characters with uppercase, lowercase and a number."
            value={form.password}
            onChange={updateField}
            required
          />
          <small>Use 8+ characters with uppercase, lowercase and a number.</small>
          <label htmlFor="register-language">Preferred language</label>
          <select
            id="register-language"
            name="language"
            value={form.language}
            onChange={updateField}
          >
            <option value="en">English</option>
            <option value="ta">Tamil</option>
            <option value="hi">Hindi</option>
          </select>
          <button className="button button-primary" disabled={submitting}>
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>
        <div className="auth-links">
          <Link to="/login">Already have an account? Sign in</Link>
        </div>
      </div>
    </section>
  );
}

export default RegisterPage;

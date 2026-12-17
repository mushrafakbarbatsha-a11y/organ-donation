import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function VerifyEmailPage() {
  const { verifyEmail } = useAuth();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const requested = useRef(false);
  const token = searchParams.get("token") || "";

  useEffect(() => {
    if (requested.current) {
      return;
    }

    requested.current = true;

    if (!token) {
      setStatus("error");
      setMessage("The verification link is missing its secure token.");
      return;
    }

    verifyEmail(token)
      .then(() => {
        setStatus("success");
        setMessage("Your email has been verified.");
      })
      .catch((error) => {
        setStatus("error");
        setMessage(
          error.response?.data?.message ||
            "The verification link is invalid or expired."
        );
      });
  }, [token, verifyEmail]);

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="section-kicker">Email verification</p>
        <h1>
          {status === "verifying"
            ? "Verifying..."
            : status === "success"
              ? "Email verified"
              : "Verification unavailable"}
        </h1>
        {message && (
          <div
            className={status === "success" ? "form-success" : "form-error"}
          >
            {message}
          </div>
        )}
        <div className="auth-links">
          <Link to="/login">Continue to sign in</Link>
        </div>
      </div>
    </section>
  );
}

export default VerifyEmailPage;

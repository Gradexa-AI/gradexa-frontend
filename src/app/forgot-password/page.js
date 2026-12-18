
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to process your request. Please try again."
        );
      }

      // Store email for the next two screens.
      sessionStorage.setItem(
        "gradexa_reset_email",
        normalizedEmail
      );

      sessionStorage.removeItem("gradexa_reset_otp");

      setMessage(
        data.message || "If your account is eligible, a password reset OTP has been sent."
      );

      // Move to the OTP screen.
      router.push("/verify-reset-otp");
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>Gradexa</div>

        <div className={styles.icon}>🔐</div>

        <h1>Forgot Password?</h1>

        <p className={styles.description}>
          Don't worry! Enter your registered email address
          and we'll send you an OTP to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          {message && (
            <p className={styles.success}>{message}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => router.push("/signIn")}
        >
          ← Back to Sign In
        </button>
      </div>
    </div>
  );
}

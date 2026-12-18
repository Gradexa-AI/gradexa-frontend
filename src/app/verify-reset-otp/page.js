
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function VerifyResetOtp() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("gradexa_reset_email");

    if (!savedEmail) {
      router.replace("/forgot-password");
      return;
    }

    setEmail(savedEmail);
  }, [router]);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    sessionStorage.setItem("gradexa_reset_otp", otp);
    router.push("/reset-password");
  };

  const handleResendOtp = async () => {
    setError("");
    setMessage("");

    if (!email) {
      setError("Email address not found. Please start again.");
      return;
    }

    try {
      setResending(true);

      const response = await fetch(
        `${API_URL}/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to resend OTP. Please try again."
        );
      }

      setOtp("");
      sessionStorage.removeItem("gradexa_reset_otp");

      setMessage(
        data.message || "If your account is eligible, a new OTP has been sent."
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>Gradexa</div>

        <div className={styles.icon}>✉️</div>

        <h1>Verify Your Email</h1>

        <p className={styles.description}>
          We've sent a 6-digit verification code to:
        </p>

        <p className={styles.email}>{email}</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="otp">Enter OTP</label>

          <input
            id="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={handleOtpChange}
            maxLength={6}
            required
          />

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          {message && (
            <p className={styles.success}>{message}</p>
          )}

          <button type="submit" disabled={loading}>
            Continue
          </button>
        </form>

        <div className={styles.resendSection}>
          <span>Didn't receive the code?</span>

          <button
            type="button"
            className={styles.resendButton}
            onClick={handleResendOtp}
            disabled={resending}
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </div>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => router.push("/forgot-password")}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}

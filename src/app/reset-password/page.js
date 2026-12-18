
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ResetPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("gradexa_reset_email");
    const savedOtp = sessionStorage.getItem("gradexa_reset_otp");

    if (!savedEmail || !savedOtp) {
      router.replace("/forgot-password");
      return;
    }

    setEmail(savedEmail);
    setOtp(savedOtp);
    setCheckingSession(false);
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword.length > 72) {
      setError("Password cannot exceed 72 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/auth/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp,
            newPassword,
            confirmPassword,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Unable to reset password. Please try again."
        );
      }

      setSuccess(
        data.message || "Your password has been reset successfully."
      );

      // Clear temporary reset information.
      sessionStorage.removeItem("gradexa_reset_email");
      sessionStorage.removeItem("gradexa_reset_otp");

      // Redirect to Sign In after successful reset.
      setTimeout(() => {
        router.replace("/signIn");
      }, 1500);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return null;
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>Gradexa</div>

        <div className={styles.icon}>🔒</div>

        <h1>Create New Password</h1>

        <p className={styles.description}>
          Your OTP has been entered. Now create a strong
          new password for your Gradexa account.
        </p>

        <p className={styles.email}>{email}</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="newPassword">New Password</label>

          <div className={styles.passwordWrapper}>
            <input
              id="newPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
              required
            />
          </div>

          <label htmlFor="confirmPassword">
            Confirm New Password
          </label>

          <div className={styles.passwordWrapper}>
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
              required
            />
          </div>

          <p className={styles.hint}>
            Password must contain at least 8 characters.
          </p>

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          {success && (
            <p className={styles.success}>{success}</p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? "Resetting Password..." : "Reset Password"}
          </button>
        </form>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => router.push("/verify-reset-otp")}
        >
          ← Back to OTP Verification
        </button>
      </div>
    </div>
  );
}

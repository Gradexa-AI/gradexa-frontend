
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function VerifyEmailPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("gradexa_verification_email");

    if (savedEmail) {
      setEmail(savedEmail);
    } else {
      setError("No email found. Please register or enter your email.");
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-email`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Email verification failed.");
      }

      sessionStorage.removeItem("gradexa_verification_email");
      setMessage("Email verified successfully! Redirecting to Sign In...");

      setTimeout(() => {
        router.push("/signIn");
      }, 1500);
    } catch (err) {
      setError(
        Array.isArray(err.message) ? err.message.join(", ") : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");

    if (!email) {
      setError("Email address is missing. Please register again.");
      return;
    }

    setResending(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/resend-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not resend OTP.");
      }

      setOtp("");
      setMessage(data.message || "A new OTP has been sent to your email.");
      setCooldown(30);
    } catch (err) {
      setError(
        Array.isArray(err.message) ? err.message.join(", ") : err.message
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <Header />

      <section className="signup-main">
        <div className="signup-container">
          <div className="signup-card">
            <h1>Verify Your Email</h1>

            <p className="signup-subtitle">
              Enter the 6-digit verification code sent to:
            </p>

            <p className="verification-email">{email}</p>

            <form onSubmit={handleVerify}>
              <div className="signup-form-group">
                <label htmlFor="otp">Verification Code</label>
                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  required
                />
              </div>

              {error && (
                <p className="signup-error" role="alert">{error}</p>
              )}

              {message && (
                <p className="verification-success" role="status">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="signup-button"
                disabled={loading || !email}
              >
                {loading ? "Verifying..." : "Verify Email"}
              </button>
            </form>

            <div className="verification-resend">
              <p>Didn&apos;t receive the code or has it expired?</p>

              <button
                type="button"
                onClick={handleResend}
                disabled={resending || cooldown > 0 || !email}
              >
                {resending
                  ? "Sending..."
                  : cooldown > 0
                  ? `Resend OTP in ${cooldown}s`
                  : "Resend OTP"}
              </button>
            </div>

            <div className="signup-footer">
              <p>
                Already verified? <Link href="/signIn">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

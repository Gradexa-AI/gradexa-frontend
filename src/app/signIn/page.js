
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(message || "Login failed. Please try again.");
      }

      // Temporary token storage for development.
      // For production, prefer a secure HttpOnly cookie.
      sessionStorage.setItem("access_token", data.access_token);
      sessionStorage.setItem("user", JSON.stringify(data.user));

      // All roles currently use the existing dashboard.
      const role = data.user.role;

      if (role === "admin") {
        router.push("/admin-dashboard");
      } else if (role === "teacher") {
        router.push("/teacher-dashboard");
      } else if (role === "student") {
        router.push("/student-dashboard");
      }
    } catch (err) {
      setError(
        err.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />

      <section className="signin-main">
        <div className="welcome-shapes">
          <Image
            className="shape man-one-signin"
            src="/images/signIn/man-2.png"
            alt=""
            width={100}
            height={100}
            priority
          />

          <Image
            className="shape man-two-signin"
            src="/images/signIn/man-1.png"
            alt=""
            width={350}
            height={350}
            priority
          />

          <Image
            className="shape circle-signin"
            src="/images/signIn/circle.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape zigzag-signin"
            src="/images/signIn/zigzag.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape dots-signin"
            src="/images/signIn/dot.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape background-shape-signin"
            src="/images/signIn/sign-up.png"
            alt=""
            width={300}
            height={300}
          />

          <Image
            className="shape flower-signin"
            src="/images/signIn/flower.png"
            alt=""
            width={100}
            height={100}
          />
        </div>

        <div className="signin-container">
          <div className="signin-card">
            <h1>Sign In To</h1>
            <h1>Gradexa.</h1>

            <p className="signin-subtitle">
              Enter your credentials to access your Gradexa account
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="abc@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {error && (
                <p className="signin-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="signin-button"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <div className="signin-footer">
              <p>
                Don't have an account?{" "}
                <Link href="/signup">Create Account</Link>
              </p>

              <Link href="/forgot-password">Forgot Password?</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

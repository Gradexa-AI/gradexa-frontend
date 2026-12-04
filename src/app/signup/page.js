
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function SignUpPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "teacher",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, confirmPassword, role } = formData;

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      const response = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed. Please try again."
        );
      }

      // Keep the email so the verification page knows which account to verify.
      sessionStorage.setItem(
        "gradexa_verification_email",
        email.trim().toLowerCase()
      );

      router.push("/verify-email");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <section className="signup-main">
        <div className="signup-shapes">
          <Image className="signup-shape signup-man-one" src="/images/signIn/man-2.png" alt="" width={150} height={150} priority />
          <Image className="signup-shape signup-man-two" src="/images/signIn/man-1.png" alt="" width={300} height={300} priority />
          <Image className="signup-shape signup-circle" src="/images/signIn/circle.png" alt="" width={50} height={50} />
          <Image className="signup-shape signup-zigzag" src="/images/signIn/zigzag.png" alt="" width={60} height={60} />
          <Image className="signup-shape signup-dots" src="/images/signIn/dot.png" alt="" width={60} height={60} />
          <Image className="signup-shape signup-background" src="/images/signIn/sign-up.png" alt="" width={600} height={600} />
          <Image className="signup-shape signup-flower" src="/images/signIn/flower.png" alt="" width={60} height={60} />
        </div>

        <div className="signup-container">
          <div className="signup-card">
            <h1>Join Gradexa</h1>
            <p className="signup-subtitle">
              Create your account to get started
            </p>

            <form onSubmit={handleSubmit}>
              <div className="signup-form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="abc@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="role">Account Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="teacher">Teacher / Educator</option>
                  <option value="student">Student</option>
                </select>
              </div>

              {error && (
                <p className="signup-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="signup-button"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="signup-footer">
              <p>
                Already have an account?{" "}
                <Link href="/signIn">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

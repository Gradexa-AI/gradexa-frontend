"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function SignUpPage() {
  return (
    <>
      <Header />

      <section className="signup-main">

        {/* Decorative Shapes */}
        <div className="signup-shapes">

          <Image
            className="signup-shape signup-man-one"
            src="/images/signIn/man-2.png"
            alt=""
            width={150}
            height={150}
            priority
          />

          <Image
            className="signup-shape signup-man-two"
            src="/images/signIn/man-1.png"
            alt=""
            width={300}
            height={300}
            priority
          />

          <Image
            className="signup-shape signup-circle"
            src="/images/signIn/circle.png"
            alt=""
            width={50}
            height={50}
          />

          <Image
            className="signup-shape signup-zigzag"
            src="/images/signIn/zigzag.png"
            alt=""
            width={60}
            height={60}
          />

          <Image
            className="signup-shape signup-dots"
            src="/images/signIn/dot.png"
            alt=""
            width={60}
            height={60}
          />

          <Image
            className="signup-shape signup-background"
            src="/images/signIn/sign-up.png"
            alt=""
            width={600}
            height={600}
          />

          <Image
            className="signup-shape signup-flower"
            src="/images/signIn/flower.png"
            alt=""
            width={60}
            height={60}
          />

        </div>

        {/* Main Container */}
        <div className="signup-container">

          {/* Signup Card */}
          <div className="signup-card">

            {/* Heading */}
            <h1>Join Gradexa</h1>

            <p className="signup-subtitle">
              Create your account to get started
            </p>

            {/* Form */}
            <form>

              {/* Full Name */}
              <div className="signup-form-group">

                <label htmlFor="fullName">
                  Full Name
                </label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                />

              </div>

              {/* Email */}
              <div className="signup-form-group">

                <label htmlFor="email">
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="abc@gmail.com"
                />

              </div>

              {/* Password */}
              <div className="signup-form-group">

                <label htmlFor="password">
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a password"
                />

              </div>

              {/* Confirm Password */}
              <div className="signup-form-group">

                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                />

              </div>

              {/* Account Role */}
              <div className="signup-form-group">

                <label htmlFor="role">
                  Account Role
                </label>

                <select
                  id="role"
                  name="role"
                  defaultValue="instructor"
                >
                  <option value="instructor">
                    Instructor / Educator
                  </option>

                  <option value="student">
                    Student
                  </option>

                  <option value="admin">
                    Administrator
                  </option>
                </select>

              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                className="signup-button"
              >
                Create Account
              </button>

            </form>

            {/* Footer */}
            <div className="signup-footer">

              <p>
                Already have an account?{" "}
                <Link href="/signIn">
                  Sign In
                </Link>
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}
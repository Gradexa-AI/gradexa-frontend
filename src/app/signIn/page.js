"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function SignInPage() {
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

          {/* Sign In Card */}
          <div className="signin-card">



            {/* Heading */}
            <h1>
              Sign In To
            </h1>

            <h1>
              Recharge Direct.
            </h1>

            <p className="signin-subtitle">
              Enter your portal credentials to sign in
            </p>

            {/* Form */}
            <form>

              {/* Email */}
              <div className="form-group">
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
              <div className="form-group">
                <label htmlFor="password">
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                />
              </div>

              {/* Account Role */}
              <div className="form-group">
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

              {/* Sign In Button */}
              <button
                type="submit"
                className="signin-button"
              >
                Sign In
              </button>

            </form>

            {/* Extra Links */}
            <div className="signin-footer">

              <p>
                Don't have an account?{" "}
                <Link href="/signup">
                  Create Account
                </Link>
              </p>

              <Link href="/forgot-password">
                Forgot Password?
              </Link>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}
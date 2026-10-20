import React from "react";
import Link from "next/link";
import FooterBottom from "./footerBottom";

const Footer = () => {
  return (
    <footer className="site-footer">

      {/* Footer Top */}
      <div className="footer-top">
        <div className="footer-container">

          <div className="footer-grid">

            {/* Gradexa Information */}
            <div className="footer-column footer-about">

              <div className="footer-logo">
                <Link href="/">
                  Gradexa
                </Link>
              </div>

              <p>
                AI-powered assessment and automated grading platform
                designed to help educators evaluate student answers
                faster, smarter, and more accurately.
              </p>

              {/* Social Media */}
              <div className="footer-social">
                <a href="#" aria-label="Facebook">
                  f
                </a>

                <a href="#" aria-label="Twitter">
                  𝕏
                </a>

                <a href="#" aria-label="LinkedIn">
                  in
                </a>
              </div>

            </div>

            {/* Product */}
            <div className="footer-column">

              <h3>Product</h3>

              <ul>
                <li>
                  <Link href="/how-it-works">
                    How It Works
                  </Link>
                </li>

                <li>
                  <Link href="/features">
                    Features
                  </Link>
                </li>

                <li>
                  <Link href="/grading">
                    AI Grading
                  </Link>
                </li>

                <li>
                  <Link href="/analytics">
                    Analytics
                  </Link>
                </li>
              </ul>

            </div>

            {/* For Users */}
            <div className="footer-column">

              <h3>For Users</h3>

              <ul>
                <li>
                  <Link href="/educators">
                    For Educators
                  </Link>
                </li>

                <li>
                  <Link href="/students">
                    For Students
                  </Link>
                </li>

                <li>
                  <Link href="/dashboard">
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link href="/signin">
                    Sign In
                  </Link>
                </li>
              </ul>

            </div>

            {/* Company */}
            <div className="footer-column">

              <h3>Company</h3>

              <ul>
                <li>
                  <Link href="/about">
                    About Gradexa
                  </Link>
                </li>

                <li>
                  <Link href="/research">
                    Research
                  </Link>
                </li>

                <li>
                  <Link href="/contact">
                    Contact Us
                  </Link>
                </li>

                <li>
                  <Link href="/faq">
                    FAQs
                  </Link>
                </li>
              </ul>

            </div>

          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <FooterBottom />

    </footer>
  );
};

export default Footer;
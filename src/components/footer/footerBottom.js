import React from "react";
import Link from "next/link";

const FooterBottom = () => {
  return (
    <div className="footer-bottom">
      <div className="footer-container">

        <div className="footer-bottom-content">

          {/* Copyright */}
          <div className="footer-copyright">
            <p>
              © {new Date().getFullYear()} Gradexa. All Rights Reserved.
            </p>
          </div>

          {/* Bottom Links */}
          <div className="footer-bottom-links">

            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <Link href="/terms">
              Terms of Service
            </Link>

            <Link href="/contact">
              Contact Us
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
};

export default FooterBottom;

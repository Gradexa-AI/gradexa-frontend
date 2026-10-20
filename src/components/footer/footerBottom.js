import React from "react";
import Link from "next/link";

const FooterBottom = () => {
  return (
    <div className="footer__bottom">
      <div className="container">
        <div className="row align-items-center">

          {/* Copyright */}
          <div className="col-md-6">
            <div className="footer__copyright">
              <p>
                © {new Date().getFullYear()} Gradexa. All Rights Reserved.
              </p>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="col-md-6">
            <div className="footer__bottom-link text-md-end">
              <ul>
                <li>
                  <Link href="/privacy-policy">
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="/terms">
                    Terms of Service
                  </Link>
                </li>

                <li>
                  <Link href="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FooterBottom;
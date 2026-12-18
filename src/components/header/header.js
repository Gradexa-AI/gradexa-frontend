"use client";

import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logo */}
        <div className="header-logo">
          <Link href="/">
            <span className="gradexa-logo">Gradexa</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="header-navigation">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/how-it-works">How It Works</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <Link href="/signIn" className="header-signin">
            Sign In
          </Link>

          <Link href="/signup" className="header-get-started">
            Get Started
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Header;
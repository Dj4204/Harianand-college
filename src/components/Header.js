import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom"; // ✅ Import Link
import "./Header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const logoRef = useRef(null);

  // Nav items with their routes
  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "College Staff", path: "/staff" },
    { label: "Courses", path: "/courses" },
    { label: "Student Zone", path: "/student-zone" },
    { label: "Association", path: "/association" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact Us", path: "/contact" },
  ];

  useEffect(() => {
    gsap.fromTo(
      logoRef.current,
      { x: -200, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.5, ease: "power3.out" }
    );
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        {/* Left Side */}
        <div className="logo" ref={logoRef}>
          <h1>Hari Anand College</h1>
          <p>Affiliated to Lalit Narayan Mithila University</p>
        </div>

        {/* Desktop Nav */}
        <nav className={`nav ${isOpen ? "open" : ""}`}>
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}  // ✅ Route path
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Hamburger Button */}
        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>
    </header>
  );
}

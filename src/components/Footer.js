import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Hari Anand College. All Rights Reserved.</p>
        <p className="designed-by">Designed by <strong>❤ Dev Jha (8873982856)</strong></p>
        <div className="social-links">
          <a
            href="https://www.instagram.com/editwalaindia?igsh=MXhrNmltYzhxZmxv"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn instagram"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/918873982856?text=hii%20dev%20jha"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn whatsapp"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

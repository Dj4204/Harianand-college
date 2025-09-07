import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We have received your message.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <div className="contact-content">
        {/* Left Side - Details + Map */}
        <div className="contact-info">
          <h3>College Details</h3>
          <p><strong>Address:</strong> Hari Anand College, Madhubani, Bihar</p>
          <p><strong>Phone:</strong> 8809757151</p>
          <p><strong>Email:</strong> harianandcollege@gmail.com</p>
          <p><strong>Website:</strong> www.harianandcollege.com</p>

          <div className="map-container">
            <iframe
              title="Hari Anand College Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28832.8247!2d85.993!3d26.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed8f!2sMadhubani!5e0!3m2!1sen!2sin!4v1694000000000!5m2!1sen!2sin"
              width="100%"
              height="220"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

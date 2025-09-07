import React from "react";
import "./About.css";

export default function About() {
  const collegeInfo = {
    "College Name": "Hari Anand College",
    "Established Year": "2022",
    "Secretary Name": "Mrs. Nillu Kumari",
    "Principal Name": "Dr. Baidyanath Thakur",
    "Address": "Hari Anand College",
    "District": "Madhubani",
    "Phone / Fax": "8809757151",
    "E-mail": "harianandcollege@gmail.com",
    "Website": "www.harianandcollege.com",
    "College Type": "Affiliated College",
    "Nature of the College": "Degree College",
    "Affiliated to": "Lalit Narayan Mithila University, Darbhanga",
  };

  return (
    <div className="about-container" id="about-us">
      {/* Intro Section */}
      <div className="about-header">
        <h2>About Hari Anand College</h2>
        <p>
          Hari Anand College, established in 2022, is committed to providing
          quality higher education and fostering academic excellence. The
          institution is affiliated with Lalit Narayan Mithila University,
          Darbhanga, and strives to shape students into responsible citizens
          with strong values and knowledge.
        </p>
      </div>

      {/* Details Section */}
      <div className="about-details">
        {Object.entries(collegeInfo).map(([key, value], index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{key}</span>
            <span className="detail-value">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

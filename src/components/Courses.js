import React from "react";
import "./Courses.css";

export default function Courses() {
  const courses = [
    {
      name: "Bachelor of Arts (B.A.)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 (Intermediate) in any stream",
      intake: "120 Students",
      subjects: [
        "History",
        "Political Science",
        "Hindi",
        "English",
        "Sociology",
        "Economics",
      ],
    },
    {
      name: "Bachelor of Science (B.Sc.)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 (Science Stream with PCM/PCB)",
      intake: "120 Students",
      subjects: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Zoology",
        "Botany",
      ],
    },
    {
      name: "Bachelor of Commerce (B.Com.)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 (Commerce/Any Stream with Maths)",
      intake: "120 Students",
      subjects: [
        "Accountancy",
        "Business Studies",
        "Economics",
        "Finance",
        "Management",
      ],
    },
  ];

  return (
    <div className="courses-container">
      <h2>Graduation Courses</h2>
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="course-card">
            <h3>{course.name}</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Eligibility:</strong> {course.eligibility}</p>
            <p><strong>Intake:</strong> {course.intake}</p>
            <h4>Subjects Offered:</h4>
            <ul>
              {course.subjects.map((subject, i) => (
                <li key={i}>{subject}</li>
              ))}
            </ul>
            <button className="apply-btn">Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import "./CollegeStaff.css"; // styling alag file mein

export default function CollegeStaff() {
  const staffMembers = [
    {
      name: "Prof. Sanjay Kumar Choudhary",
      title: "Hon'ble Vice Chancellor",
      college: "Lalit Narayan Mithila University, Darbhanga",
      img: "/vc2.jpeg",
    },
    {
      name: "Dr. Baidyanath Thakur",
      title: "Principal",
      college: "Hari Anand College",
      img: "/pri.jpg",
    },
    {
      name: "Mrs. Nillu Kumari",
      title: "Secretary",
      college: "Hari Anand College",
      img: "/sec.jpg",
    },
  ];

  return (
    <div className="staff-container">
      <h2>College Staff</h2>
      <div className="staff-grid">
        {staffMembers.map((staff, index) => (
          <div key={index} className="staff-card">
            <img src={staff.img} alt={staff.name} className="staff-img" />
            <h3>{staff.title}</h3>
            <p className="staff-name">{staff.name}</p>
            <p className="staff-college">{staff.college}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

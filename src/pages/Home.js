import React from "react";
import "./Home.css";

function Home() {
  return (
    <section className="home-section">
      <div className="home-container">
        <h1 className="home-title">Welcome to Hari Anand College</h1>
        <p className="home-subtitle">
          Our mission is to provide <span>quality education</span> and help
          students achieve their dreams.
        </p>
        <button className="explore-btn">Explore Courses</button>
      </div>
    </section>
  );
}

export default Home;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import BannerCarousel from "./components/BannerCarousel";
import About from "./components/About";
import CollegeStaff from "./components/CollegeStaff";
import Courses from "./components/Courses";   // ✅ नया import (Courses component भी components folder में)
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Header + Navbar */}
        <Header />

        {/* Routing Setup */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <BannerCarousel />
                <Home />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/staff" element={<CollegeStaff />} /> 
          <Route path="/courses" element={<Courses />} /> {/* ✅ नया Route */}
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;

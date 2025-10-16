// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h2>Welcome to the Home Page</h2>;
}

function Courses() {
  return <h2>Our Courses Page</h2>;
}

function Contact() {
  return <h2>Contact Us Page</h2>;
}

function App() {
  return (
    <Router>
      <div>
        <nav
          style={{
            backgroundColor: "#f0f0f0",
            padding: "10px",
            display: "flex",
            gap: "15px",
          }}
        >
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

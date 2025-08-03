import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">BMI Tracker</div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#benefits">Benefits</a>
        <a href="#tips">Tips</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
};

export default Header;
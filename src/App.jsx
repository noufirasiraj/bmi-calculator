// App.jsx
import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Benefits from "./components/Benefits";
import Tips from "./components/Tips";
import About from "./components/About";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <section id="home"><Home /></section>
        <section id="benefits"><Benefits /></section>
        <section id="tips"><Tips /></section>
        <section id="about"><About /></section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

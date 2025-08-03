import React, { useState } from "react";
import "./Home.css";

const Home = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [range, setRange] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) return;
    const h = height / 100;
    const bmiVal = (weight / (h * h)).toFixed(2);
    setBmi(bmiVal);
    if (bmiVal < 18.5) setCategory("Underweight");
    else if (bmiVal < 25) setCategory("Normal");
    else if (bmiVal < 30) setCategory("Overweight");
    else setCategory("Obese");
    setRange(`${(18.5 * h * h).toFixed(1)}kg - ${(24.9 * h * h).toFixed(1)}kg`);
  };

  return (
    <div className="home">
      <h2>BMI Calculator</h2>
      <p>Enter your details to calculate your Body Mass Index</p>
      <div className="bmi-form">
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button onClick={calculateBMI}>Calculate BMI</button>
      </div>
      {bmi && (
        <div className="bmi-result">
          <h3>Your BMI: {bmi}</h3>
          <p>Category: {category}</p>
          <p>Ideal Weight Range: {range}</p>
        </div>
      )}
    </div>
  );
};

export default Home;
import React from "react";
import "./Section.css";

const About = () => (
  <div className="section">
    <h2>About This App</h2>
    <p>Body Mass Index (BMI) is a simple calculation using a person's height and weight. The BMI is used to categorize whether a person is underweight, normal weight, overweight, or obese.</p>    
    <ul>
      <li>Underweight: BMI less than 18.5</li>
      <li>Normal weight: BMI 18.5-24.9</li>
      <li>Overweight: BMI 25-29.9</li>
      <li>Obese: BMI 30 or greater</li>
    </ul>
  </div>
);

export default About;
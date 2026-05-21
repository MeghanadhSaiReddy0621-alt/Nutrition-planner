import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>🥗 Dietary & Nutrition Planner</h1>
      <p>
        Your personal guide to a healthy lifestyle. Track calories,
        plan meals, and stay fit with smart nutrition tools.
      </p>

      <Link to="/modules">
        <button style={{ width: "200px" }}>Explore Modules</button>
      </Link>

      <div className="features">
        <div className="feature-card">
          <h3>🔥 Calorie Calculator</h3>
          <p>Track your daily calorie intake easily.</p>
        </div>

        <div className="feature-card">
          <h3>🥦 Diet Planner</h3>
          <p>Get personalized meal plans.</p>
        </div>

        <div className="feature-card">
          <h3>⚖ BMI Checker</h3>
          <p>Check your body mass index instantly.</p>
        </div>

        <div className="feature-card">
          <h3>🍎 Food Suggestions</h3>
          <p>Healthy food recommendations daily.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
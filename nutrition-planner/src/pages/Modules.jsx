import React from "react";
import { Link } from "react-router-dom";

function Modules() {
  const modules = [
    "Calorie Calculator",
    "Diet Plan Generator",
    "BMI Checker",
    "Food Suggestions",
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Modules</h2>

      <ul style={{ listStyle: "none" }}>
        {modules.map((m, index) => (
          <li
            key={index}
            style={{
              background: "#eee",
              margin: "10px auto",
              padding: "10px",
              width: "200px",
              borderRadius: "5px",
            }}
          >
            {m}
          </li>
        ))}
      </ul>

      <Link to="/home">
        <button style={{ marginTop: "20px" }}>
          Back to Home
        </button>
      </Link>
    </div>
  );
}

export default Modules;
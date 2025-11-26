// Color.jsx
import React from "react";
import "./Color.css";

const ColorText = ({ text, color }) => {
  return (
    <div className="color-box">
      <p style={{ color: color }} className="color-text">
        {text}
      </p>
    </div>
  );
};

export default ColorText;

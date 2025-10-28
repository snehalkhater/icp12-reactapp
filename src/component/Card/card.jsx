// src/components/Card.jsx
import React from "react";
import "./card.css";

function Card({ image, title }) {
  return (
    <div className="highlight-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
    </div>
  );
}

export default Card;

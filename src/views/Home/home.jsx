import React from "react";
import "./home.css";
import Card from "../../component/Card/card.jsx";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">✨ Happy Diwali! ✨</h1>
      <p className="home-text">
        Celebrate the festival of lights with joy, sweets, and sparkle.
        Let's spread happiness and positive vibes everywhere!
      </p>

      <div className="highlights">
        <div className="highlight-card">
          <img src="/images/rangoli.webp" alt="Rangoli" />
          <h3>Colorful Rangoli</h3>
        </div>

        <div className="highlight-card">
          <img src="/images/fireworks.jpg" alt="Fireworks" />
          <h3>Spectacular Fireworks</h3>
        </div>

        <div className="highlight-card">
          <img src="/images/sweets.jpg" alt="Sweets" />
          <h3>Delicious Sweets</h3>
        </div>
      </div>
    </div>
  );
}

export default Home;

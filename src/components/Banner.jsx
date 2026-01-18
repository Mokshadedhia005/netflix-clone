import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <header className="banner">
      <div className="banner_content">
        <h1>Stranger Things</h1>
        <p>
          When a young boy vanishes, a small town uncovers a mystery involving
          secret experiments and supernatural forces.
        </p>
        <div className="banner_buttons">
          <button>Play</button>
          <button>My List</button>
        </div>
      </div>
      <div className="fade_bottom"></div>
    </header>
  );
}

export default Banner;

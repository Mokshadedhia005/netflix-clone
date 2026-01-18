import React, { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar({ setActiveSection }) {
  const [black, setBlack] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setBlack(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`nav ${black ? "nav_black" : ""}`}>
      {/* LEFT */}
      <div className="nav_left">
        <h1 className="nav_logo" onClick={() => setActiveSection("home")}>
          NETFLIX
        </h1>
        <ul className="nav_menu">
          <li onClick={() => setActiveSection("home")}>Home</li>
          <li onClick={() => setActiveSection("tv")}>TV Shows</li>
          <li onClick={() => setActiveSection("movies")}>Movies</li>
          <li onClick={() => setActiveSection("new")}>New & Popular</li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="nav_right">
        <img
          className="nav_avatar"
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="profile"
        />
      </div>
    </nav>
  );
}

export default Navbar;

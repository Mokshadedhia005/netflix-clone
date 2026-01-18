import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";
import moviesData from "./components/moviesData";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="app">
      <Navbar setActiveSection={setActiveSection} />
      <Banner />

      {/* HOME */}
      {activeSection === "home" && (
        <>
          <Row title="Netflix Originals" movies={moviesData.netflixOriginals} />
          <Row title="Hollywood Movies" movies={moviesData.hollywoodMovies} />
          <Row title="Indian Movies" movies={moviesData.indianMovies} />
          <Row title="Korean Series" movies={moviesData.koreanSeries} />
          <Row title="Anime" movies={moviesData.anime} />
        </>
      )}

      {/* TV SHOWS */}
      {activeSection === "tv" && (
        <>
          <Row title="Netflix Originals" movies={moviesData.netflixOriginals} />
          <Row title="Indian Web Series" movies={moviesData.indianSeries} />
          <Row title="Korean Series" movies={moviesData.koreanSeries} />
        </>
      )}

      {/* MOVIES */}
      {activeSection === "movies" && (
        <>
          <Row title="Hollywood Movies" movies={moviesData.hollywoodMovies} />
          <Row title="Indian Movies" movies={moviesData.indianMovies} />
          <Row title="International Movies" movies={moviesData.international} />
        </>
      )}

      {/* NEW & POPULAR */}
      {activeSection === "new" && (
        <>
          <Row title="Trending Now" movies={moviesData.trending} />
          <Row title="Top Picks" movies={moviesData.topRated} />
        </>
      )}
    </div>
  );
}

export default App;

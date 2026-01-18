import React from "react";
import "./Row.css";

function Row({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={movie.image}
            alt={movie.title}
            className="row_poster"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}

export default Row;

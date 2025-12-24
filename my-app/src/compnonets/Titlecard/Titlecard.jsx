import React, { useEffect, useRef, useState } from "react";
import "./Titlecard.css";
import cards_data from "../../assets/cards/Cards_data";
import { Link } from "react-router-dom";

const Titlecard = ({ title, category }) => {
  const [apiData, setapiData] = useState([]);
  const Cardref = useRef();
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZTA4M2VjYTRhNDIxM2FkZmI3ODlmMDlhN2EzNjFkMCIsIm5iZiI6MTc1MzI1Nzc5MS44MTksInN1YiI6IjY4ODA5NzNmMDFmN2QwMjQzODhhNTZjMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.n_8IsEGcxZp0yOCgK2IHoydLAwA630PErdiezDgNNEc",
    },
  };

  const handlewheel = (event) => {
    event.preventDefault();
    Cardref.current.scrollLeft += event.deltaY;
  };
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setapiData(res.results))
      .catch((err) => console.error(err));
    Cardref.current.addEventListener("wheel", handlewheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={Cardref}>
        {apiData.map((card, index) => {
          return (
            
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Titlecard;

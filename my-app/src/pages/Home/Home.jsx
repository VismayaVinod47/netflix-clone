import React from "react";
import "./Home.css";
import Navbar from "../../compnonets/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import Titlecard from "../../compnonets/Titlecard/Titlecard";
import Footer from "../../compnonets/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum
            voluptas perspiciatis dolorem commodi, distinctio provident corporis
            explicabo deserunt non eum sapiente quisquam natus eveniet rerum.
            Vero illum voluptas, laboriosam quia excepturi soluta praesentium.
            Voluptatibus, maiores laborum harum ducimus ut consequuntur?
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />
              Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" />
              More info
            </button>
          </div>
          <Titlecard />
        </div>
      </div>
      <div className="more-cards">
        <Titlecard title={"Blockbuster Movie"} category={"top_rated"} />
        <Titlecard title={"Only on netflix"} category={"popular"} />
        <Titlecard title={"Upcoming"} category={"upcoming"} />
        <Titlecard title={"Top picks for you"} category={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;

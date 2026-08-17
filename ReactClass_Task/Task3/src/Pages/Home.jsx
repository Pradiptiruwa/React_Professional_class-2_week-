import React from "react";
import homeImage from "../assets/homeImage.png";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <section className="home">

<img
        src={homeImage}
        alt="Home"
      />

  
      <div className="home-content">

        <h1>
          Welcome to My Website
        </h1>

        <p>
          This is a simple React website created using React Router.
        </p>

        <Link to="/about" className="button">
          Learn More
        </Link>

      </div>

    </section>
  );
};
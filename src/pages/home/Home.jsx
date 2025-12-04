import { useEffect } from "react";
import { Link } from "react-router-dom";

import "./Home.css";

import Transition from "../../components/transition/Transition";

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const enhance = (id) => {
  const element = document.getElementById(id),
    text = element.innerText.split("");
  element.innerText = "";

  text.forEach((value, index) => {
    const outer = document.createElement("span");
    outer.className = "outer";

    const inner = document.createElement("span");
    inner.className = "inner";
    inner.style.animationDelay = `${rand(-5000, 0)}ms`;

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.innerText = value;
    letter.style.animationDelay = `${index * 1000}ms`;

    inner.appendChild(letter);
    outer.appendChild(inner);
    element.appendChild(outer);
  });
};

const Home = () => {
  useEffect(() => {
    enhance("hero-link-01");
    enhance("hero-link-02");
  }, []);

  return (
    <>
      <div className="hero-header">
        <div id="text">
          <div className="line">
            <p className="word">NGUYEN V.</p>
            <p className="word">HOAN</p>
          </div>

          <div className="line">
            <p className="word">UX</p>
            <p className="word">DESIGNER</p>
          </div>

          <div className="line">
            <p className="word">&</p>
            <p className="word">DEVELOPER</p>
          </div>

          <div className="line">
            <Link
              id="hero-link-01"
              to="https://www.youtube.com"
              target="_blank"
              className="word fancy"
            >
              &#x2192;Email
            </Link>

            <Link
              id="hero-link-02"
              to="https://www.instagram.com"
              target="_blank"
              className="word fancy"
            >
              &#x2192;Insta
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Transition(Home);

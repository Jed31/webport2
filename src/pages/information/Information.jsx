import { Link } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";

import "./Information.css";

import Transition from "../../components/transition/Transition";

import {
  services,
  campaigns,
  recognition,
  journey,
  collaborations,
  exhibitions,
  press,
} from "./info";

const Information = () => {
  const lenis = useLenis(({ scroll }) => { });

  return (
    <ReactLenis root>
      <div className="information">
        <div className="container">
          <h1>
            Hi! I'm a designer from Vietnam who has
            studing in Korea. I believe passion isn’t
            something you — it’s something you build —
            and I enjoy turning ideas into clear,
            meaningful visuals.
          </h1>
          <div className="info-services">
            <div className="col">
              <div className="sub-col">
                <ul>
                  {services.map((item) => (
                    <li key={item.id}>&#x2192; {item.text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ReactLenis>
  );
};

export default Transition(Information);

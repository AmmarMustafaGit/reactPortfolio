import "./hero.css";
import Lottie from "lottie-react";
import Typewriter from "typewriter-effect";
import devAnimation from "../../assets/animation/dev.json";
import { useRef } from "react";

export default function Hero() {
  // @ts-ignore
  const lottieRef = useRef();


  return (
    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar flex">
          <img src="/my-image.png" className="avatar" alt="My Profile Picture" />
          <div className="icon-verified" />
        </div>

        <div className="title-wrapper">
          <h1 className="title">
            <Typewriter
              options={{
                strings: ["I'm a Front end Developer."],
                autoStart: true,
                loop: true,
                delay: 50,
                // @ts-ignore
                pauseFor: 2000,
              }}
            />
          </h1>
        </div>

        <p className="sub-title">
          I’m Spencer, a software designer and entrepreneur based in Cairo City.
          I’m the founder and CEO of Planetaria, where we develop technologies
          that empower regular people to explore space on their own terms.
        </p>

        <div className="all-icons flex">
          <div className="icon icon-twitter" />
          <div className="icon icon-instagram" />
          <div className="icon icon-github" />
          <div className="icon icon-linkedin" />
        </div>
      </div>

      <div className="right-section animation">
        <Lottie
          lottieRef={lottieRef}
          onLoadedImages={() => {
            lottieRef.current.setSpeed(0.8);
          }
          }
          className="developer-animation"
          animationData={devAnimation}
        />
      </div>
    </section>
  );
}
import "./Hero.css";
import heroImg from "../assets/heroImg.webP";
import { useEffect, useState } from "react";
import { ContactBtn } from "./ContactBtn";

export function Hero() {
  const text = "DIGITAL";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    let deleting = false;

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index + 1));

      if (deleting) {
        index--;
      } else {
        index++;
      }

      if (index === text.length) {
        deleting = true;
      } else if (index === 0) {
        deleting = false;
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="Home">
      <div className="content-part">
        <h3 className="hero-animate hero-label">ONYX DIGITAL</h3>

        <h2 className="hero-animate hero-title">
          We Turn Ideas Into <span>{displayText}</span>
        </h2>

        <p className="hero-animate hero-description">
          ONYX is a software development studio specializing in modern websites,
          mobile applications, and custom digital solutions. We help brands,
          businesses, and startups turn their ideas into reality through
          high-quality development, creative design, and reliable technology.
        </p>

        <div className="btns hero-animate hero-buttons">
          <ContactBtn
            text="let's talk"
            link="#Contact"
            theClassName="contactBtn"
          />

          <ContactBtn text="About Us" link="#About" theClassName="about-btn" />
        </div>
      </div>

      <div className="heroImg-part hero-image-animate">
        <img className="hero-img" src={heroImg} alt="ONYX Digital" />
      </div>
    </section>
  );
}

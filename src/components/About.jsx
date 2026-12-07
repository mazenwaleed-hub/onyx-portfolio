import "./About.css";
import { Code, Brush, Rocket, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import img from "../assets/about-img.webP";

export function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="About"
      ref={sectionRef}
      className={visible ? "about-visible" : ""}
    >
      <div className="img-container about-image-animate">
        <img src={img} alt="About ONYX" />
      </div>

      <div className="content">
        <div
          className="getKnow-part about-animate"
          style={{ "--delay": "100ms" }}
        >
          <span className="get-know-title">GET TO KNOW ONYX</span>
          <div className="line"></div>
        </div>

        <h2 className="about-animate" style={{ "--delay": "200ms" }}>
          About ONYX
        </h2>

        <p className="about-animate" style={{ "--delay": "300ms" }}>
          We are ONYX, a digital-focused brand driven by creativity, technology,
          and innovation. <br />
          We create modern digital experiences, build powerful websites, and
          develop solutions that help business establish their presence in the
          digital world.
        </p>

        <div
          id="Services"
          className="about-animate"
          style={{ "--delay": "400ms" }}
        >
          <div className="line"></div>
          <span className="whatWeDo-text">What We Do</span>
        </div>

        <p className="about-animate" style={{ "--delay": "500ms" }}>
          We focus on combining thoughtful design with modern technologies to
          deliver digital products that are functional, engaging, and built with
          purpose.
        </p>

        <div className="cards">
          <div
            className="card about-card-animate"
            style={{ "--delay": "100ms" }}
          >
            <span>
              <Code />
            </span>
            <div className="text">
              <h3>Web Development</h3>
              <p>Modern & Scalable solutions</p>
            </div>
          </div>

          <div
            className="card about-card-animate"
            style={{ "--delay": "200ms" }}
          >
            <span>
              <Brush />
            </span>
            <div className="text">
              <h3>Web Development</h3>
              <p>Modern & Scalable solutions</p>
            </div>
          </div>

          <div
            className="card about-card-animate"
            style={{ "--delay": "300ms" }}
          >
            <span>
              <Rocket />
            </span>
            <div className="text">
              <h3>Web Development</h3>
              <p>Modern & Scalable solutions</p>
            </div>
          </div>

          <div
            className="card about-card-animate"
            style={{ "--delay": "400ms" }}
          >
            <span>
              <Zap />
            </span>
            <div className="text">
              <h3>Web Development</h3>
              <p>Modern & Scalable solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


import "./Contact.css";
import {
  MessageCircle,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Contact() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactMethods = [
    {
      id: 1,
      title: "WhatsApp",
      description: "Chat with us directly",
      icon: <MessageCircle />,
      link: "https://wa.me/201207785201",
    },
    {
      id: 2,
      title: "Email",
      description: "Send us an email",
      icon: <Mail />,
      link: "mailto:onyxdigital.support@gmail.com",
    },
    {
      id: 3,
      title: "Phone",
      description: "Give us a call",
      icon: <Phone />,
      link: "tel:+201207785201",
    },
  ];

  return (
    <section
      id="Contact"
      ref={sectionRef}
      className={visible ? "contact-visible" : ""}
    >
      <div className="contact-container">

        {/* Header */}
        <div className="contact-header contact-animate">
          <div className="small-header">
            <div className="line"></div>
            <h4>Contact Us</h4>
            <div className="line"></div>
          </div>

          <h2>
            Let's Start a <span>Conversation.</span>
          </h2>

          <p>
            Have a project in mind? Choose your preferred
            way to reach us. We'd love to hear from you.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="contact-methods">
          {contactMethods.map((method, index) => (
            <a
              href={method.link}
              key={method.id}
              target={method.id !== 3 ? "_blank" : undefined}
              rel={
                method.id !== 3
                  ? "noopener noreferrer"
                  : undefined
              }
              className="contact-card contact-card-animate"
              style={{ "--delay": `${(index + 1) * 150}ms` }}
            >
              <div className="contact-icon">
                {method.icon}
              </div>

              <div className="contact-info">
                <h3>{method.title}</h3>
                <p>{method.description}</p>
              </div>

              <div className="contact-arrow">
                <ArrowUpRight />
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div
          className="contact-footer contact-animate"
          style={{ "--delay": "600ms" }}
        >
          <span></span>
          <p>WE'D LOVE TO HEAR FROM YOU</p>
          <span></span>
        </div>

      </div>
    </section>
  );
}

import "./Footer.css";
import logo from "../assets/logo.webP";
import { Mail, Phone, MessageCircle, ArrowUp } from "lucide-react";

export function Footer() {
  const links = [
    { name: "Home", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Services", href: "#Services" },
    { name: "Our Work", href: "#Work" },
    { name: "Contact", href: "#Contact" },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer */}
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#Home" className="footer-logo">
              <img src={logo} alt="ONYX Digital" />
            </a>

            <p>
              Building digital experiences with creativity, innovation, and
              purpose.
            </p>

            <div className="footer-socials">
              <a
                href="https://wa.me/201207785201"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle />
              </a>

              <a href="mailto:onyxdigital.support@gmail.com" aria-label="Email">
                <Mail />
              </a>

              <a href="tel:+201207785201" aria-label="Phone">
                <Phone />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            {links.map((link) => (
              <a href={link.href} key={link.name}>
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a href="mailto:onyxdigital.support@gmail.com">
              <Mail />
              <span>onyxdigital.support@gmail.com</span>
            </a>

            <a href="https://wa.me/201207785201">
              <MessageCircle />
              <span>01207785201</span>
            </a>

            <a href="tel:+201207785201">
              <Phone />
              <span>Call Us</span>
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ONYX Digital. All rights reserved.</p>

          <p className="footer-made">
            Designed & Developed with <span>MazenWaleed</span>
          </p>

          <a href="#Home" className="back-to-top">
            Back to Top
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

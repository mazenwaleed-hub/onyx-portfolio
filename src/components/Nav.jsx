import { Menu } from "lucide-react";
import "./Nav.css";
import logo from "../assets/logo.webP";
import { useState } from "react";
import { ContactBtn } from "./ContactBtn";
export function Nav() {
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav>
        <img src={logo} alt="" />
        <ul className={isOpen ? "active" : ""}>
          {["Home", "About", "Services", "Work", "Contact"].map((item) => {
            return (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className={`navLink ${active === item ? "active" : ""}`}
                  onClick={() => setActive(item)}
                >
                  {item}
                </a>
              </li>
            );
          })}
        </ul>
        <ContactBtn
          text="Contact Us"
          link="#Contact"
          theClassName="contactBtn"
        />
        <Menu className="Bars" onClick={() => setIsOpen(!isOpen)} />
      </nav>
    </>
  );
}

import { Forward } from "lucide-react";
import "./ContactBtn.css";

export function ContactBtn({text, link, theClassName }) {
  return (
    <a className={theClassName} href={link}>
      {text} <Forward className="btn-icon" />
    </a>
  );
}

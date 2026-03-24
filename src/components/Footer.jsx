import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="footer-brand">ARD</Link>
          <p className="footer-copy">© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="footer-links">
          <a href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME" target="_blank" rel="noopener noreferrer" className="footer-link" title="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://twitter.com/YOUR_TWITTER_USERNAME" target="_blank" rel="noopener noreferrer" className="footer-link" title="Twitter">
            <Twitter size={20} />
          </a>
          <a href="mailto:zabiullaismail980@gmail.com" className="footer-link" title="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

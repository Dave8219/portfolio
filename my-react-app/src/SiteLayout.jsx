import { Link } from "react-router-dom";
import myLogo from "./assets/my-logo-7.png";
import "./renderApp.css";

export const Header = () => (
  <header className="header-container">
    <div className="header-containers">
      <img src={myLogo} alt="My Logo" className="my-logo" />
    </div>
    <div className="header-containers"></div>
    <nav className="header-containers" aria-label="Main navigation">
      <ul className="nav-container">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/experience">Experience</Link>
        </li>
        <li>
          <Link to="/about">About Me</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  </header>
);

export const Footer = () => (
  <footer className="site-footer">
    <p>Building thoughtful digital experiences.</p>
    <nav aria-label="Footer navigation">
      <Link to="/experience">Experience</Link>
      <Link to="/about">About Me</Link>
      <Link to="/contact">Contact</Link>
    </nav>
    <p className="footer-copyright">
      &copy; {new Date().getFullYear()} David. All rights reserved.
    </p>
  </footer>
);

import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__brand">
          <span className="nav__brand-mark">CH</span>
          <span className="nav__brand-name">
            Cine<span>House</span>
          </span>
        </Link>

        <nav className="nav__links">
          <NavLink to="/" end className="nav__link">
            Now Showing
          </NavLink>
          <NavLink to="/my-tickets" className="nav__link">
            My Tickets
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

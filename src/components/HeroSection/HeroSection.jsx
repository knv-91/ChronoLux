import { NavLink } from "react-router-dom";
import "./hero.css";

export default function HeroSection() {
  return (
    <section className="hero-split">

      {/* LEFT - BIG WATCH IMAGE */}
      <div className="hero-image">
        <img
          src="https://www.omegawatches.com/media/wysiwyg/310.20.42.50.02-dial_focus.jpg"
          alt="Luxury Watch"
        />
      </div>

      {/* RIGHT - TEXT CONTENT */}
      <div className="hero-text">

        <h1>
          Precision Meets <span>Luxury</span>
        </h1>

        <p>
          Explore timeless watches crafted with elegance, performance
          and modern design.
        </p>

        <NavLink to="/watches" className="hero-btn-light">
          Shop Now
        </NavLink>

      </div>

    </section>
  );
}
import { NavLink } from "react-router-dom";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero">

      <img
        src="https://www.omegawatches.com/media/wysiwyg/image-2-3-watchstrapsV2-large.jpg"
        alt="Hero"
      />

      <div className="hero-content">
        <div className="hero-title">
          <h1>SPEEDMASTER</h1>
        </div>

        <p className="hero-subtitle">
          Precision engineering meets timeless design.
        </p>

        <NavLink to="/collections/speedmaster" className="discover-btn">Discover</NavLink>

      </div>

    </section>
  );
}
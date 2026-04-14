import "./cta.css";
import { useNavigate } from "react-router-dom";

export default function Cta(){

    const navigate = useNavigate();

    return(
        <section className="luxury-cta-strip">
  <p className="cta-label">Swiss Excellence</p>

  <h2>Discover Swiss Timekeeping Excellence</h2>

  <p className="cta-subtext">
    Explore Omega, Rado, and Tissot masterpieces curated for collectors who value precision and legacy.
  </p>

  <button
    className="cta-btn"
    onClick={() => navigate("/watches")}
  >
    Explore Collection
  </button>
</section>
    )
}
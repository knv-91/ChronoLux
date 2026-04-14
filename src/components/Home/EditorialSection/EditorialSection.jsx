import "./editorial.css";

export default function EditorialSection(){

  return(

    <section className="editorial">
      <div className="editorial-image">
        <img
        src="https://www.omegawatches.com/media/wysiwyg/SP_FoiS_31030405006001_pushblock_large.jpg"
        alt="Luxury Watch Store"
        />
      </div>

      <div className="editorial-content">
        <p className="editorial-label">Swiss Craftsmanship</p>

        <h2>Every Second Tells A Legacy</h2>

        <p>
          From Omega’s iconic moonwatch heritage to Rado’s ceramic innovation 
          and Tissot’s timeless Swiss engineering, each timepiece in ChronoLux 
          carries precision, design, and legacy.
        </p>

        <button className="editorial-btn" onClick={() => window.open("https://www.omegawatches.com/watches/speedmaster/heritage-models/first-omega-in-space/product", "_blank")}>
          Discover the Story
        </button>
      </div>
    </section>

  );

}
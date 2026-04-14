import "./storyBanner.css";

export default function StoryBanner() {
  return (
    <section className="story-banner">
      <div className="story-overlay">
        <p className="story-subtitle">Swiss Watch Heritage</p>
        <h2>
          Precision from Omega, Innovation by Rado,
          and Timeless Craftsmanship of Tissot
        </h2>

        <div className="brand-story-grid">
          <div>
            <h3>Omega</h3>
            <p>Legendary chronographs and moonwatch precision.</p>
          </div>

          <div>
            <h3>Rado</h3>
            <p>Mastery in ceramic design and futuristic elegance.</p>
          </div>

          <div>
            <h3>Tissot</h3>
            <p>Swiss reliability blended with accessible luxury.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
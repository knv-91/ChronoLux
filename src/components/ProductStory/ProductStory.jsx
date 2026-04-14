import { useEffect, useRef } from "react";
import "./productStory.css";

export default function ProductStory({ story }) {

  const ref = useRef(null);

  useEffect(() => {

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);

  }, []);

  if (!story) return null;

  return (

    <section ref={ref} className="product-story">

      <div className="story-grid">

        <div className="story-image">
          <img
            src={story.image || "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_wrist_a.png"}
            alt={story.title}
          />
        </div>

        <div className="story-text">

          <p className="story-tag">LESS IS MORE</p>

          <div className="story-divider"></div>

          <h2>{story.title}</h2>

          <p>{story.text}</p>

        </div>

      </div>

    </section>

  );
}
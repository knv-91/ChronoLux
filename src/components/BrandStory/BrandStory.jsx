import { useEffect, useState } from "react";
import "./brandStory.css";

const slides = [
  {
    title: "Omega",
    text: "From the moon landing to legendary chronographs, Omega defines precision and heritage.",
    className: "omega-slide"
  },
  {
    title: "Rado",
    text: "Ceramic innovation, futuristic elegance, and bold minimalism for modern collectors.",
    className: "rado-slide"
  },
  {
    title: "Tissot",
    text: "Swiss engineering built for timeless everyday luxury and refined style.",
    className: "tissot-slide"
  }
];

export default function BrandStory() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`cinematic-slider ${slides[current].className}`}>
      <div className="slide-overlay">
        <h2>{slides[current].title}</h2>
        <p>{slides[current].text}</p>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={current === index ? "active-dot" : ""}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
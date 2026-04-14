import { useState } from "react";
import "./luxurySpecs.css";

export default function LuxurySpecs({ specs }) {

  const [active, setActive] = useState(null);

  // convert object specs → accordion array
  const specList = Object.entries(specs || {}).map(([key, value]) => ({
    title: key.toUpperCase(),
    icon:
      key === "global" ? "🌍" :
      key === "case" ? "⌚" :
      key === "movement" ? "⚙️" :
      key === "bracelet" ? "🔗" :
      "📦",
    data: value
  }));

  return (

    <div className="luxury-specs">

      {specList.map((item, index) => {

        const isOpen = active === index;

        return (

          <div key={index} className="spec-row">

            <div
              className="spec-head"
              onClick={() => setActive(isOpen ? null : index)}
            >

              <div className="spec-left">
                <span className="icon">{item.icon}</span>
                <span>{item.title}</span>
              </div>

              <span className={`plus ${isOpen ? "rotate" : ""}`}>+</span>

            </div>

            <div className={`spec-content ${isOpen ? "show" : ""}`}>

              <ul>
                {item.data.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>

            </div>

          </div>

        );

      })}

    </div>

  );
}
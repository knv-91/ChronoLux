import { useState } from "react";
import "./watchShowcase.css";

const watches = {
  omega: {
    name: "Omega Seamaster",
    img: "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-270c82.png?w=700"
  },
  rado: {
    name: "Rado Captain Cook",
    img: "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"
  },
  tissot: {
    name: "Tissot PRX",
    img: "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc538fa47/product-pictures/59b8e7b1-d4cd-44a9-a34f-553129a984c5_T137_407_11_351_00.png"
  }
};

export default function WatchShowcase() {
  const [selected, setSelected] = useState("omega");

  return (
    <section className="watch-showcase">
      <h2>Swiss Icons in Motion</h2>

      <div className="brand-switcher">
        <button className={selected === "omega" ? "active-brand" : ""} onClick={() => setSelected("omega")}>Omega</button>
        <button className={selected === "rado" ? "active-brand" : ""} onClick={() => setSelected("rado")}>Rado</button>
        <button className={selected === "tissot" ? "active-brand" : ""} onClick={() => setSelected("tissot")}>Tissot</button>
      </div>

      <div
      className="watch-3d-stage"
      onMouseMove={(e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 20;
        const rotateX = ((y / rect.height) - 0.5) * 20;

        card.style.setProperty("--rotateX", `${rotateX}deg`);
        card.style.setProperty("--rotateY", `${rotateY}deg`);

        card.style.setProperty("--mouseX", `${x}px`);
        card.style.setProperty("--mouseY", `${y}px`)
      }}
      onMouseLeave={(e) => {
        const card = e.currentTarget;
        card.style.setProperty("--rotateX", `0deg`);
        card.style.setProperty("--rotateY", `0deg`);
      }}
      >
        <div className="watch-glass-wrapper">
        <img 
        src={watches[selected].img}
        alt={watches[selected].name}
        className="floating-watch"
        />
        <div className="glass-refection"></div>
        </div>
      </div>

      <p>{watches[selected].name}</p>
    </section>
  );
}
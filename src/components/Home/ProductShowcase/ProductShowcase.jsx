import ProductCard from "../../ProductCard/ProductCard";
import "./showcase.css";

export default function ProductShowcase(){

  return(

    <section className="showcase">

      <h2>FEATURED TIMEPIECES</h2>

      <div className="showcase-grid">

        <ProductCard 
        id={1} 
        image="https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" 
        name="Rado Captain Cook High-Tech Ceramic Automatic Chronograph"
        price={647300}
        rating={5}
        />

        <ProductCard
        id={2}
        image="https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"
        name="Captain Cook High-Tech Ceramic Skeleton"
        price={487000}
        rating={4}
        />

        <ProductCard
        id={11}
        image="https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"
        name="Rado Anatom Automatic Diamonds"
        price={505500}
        rating={5}
        />

        <ProductCard 
        id={34}
        image="https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-5bcb6e.png?w=700"
        name="Omega Speedmaster Moonwatch Professional"
        price={871400}
        rating={5}
        />

      </div>

    </section>

  );

}
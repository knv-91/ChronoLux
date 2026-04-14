import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard/ProductCard";
import products from "../data/products"; // move your products here

export default function CollectionPage(){

  const { name } = useParams();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(name.replace("-", " "))
  );

  return(

    <div className="collection-page">

      <div className="collection-hero">
        <h1>{name.replace("-", " ").toUpperCase()}</h1>
      </div>

      <div className="products-grid">

        {filtered.map(p=>(
          <ProductCard key={p.id} {...p}/>
        ))}

      </div>

    </div>

  );

}
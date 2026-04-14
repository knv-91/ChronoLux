import { useState } from "react";
import "./productDetails.css";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Reviews from "../components/Reviews/Reviews";
import LuxurySpecs from "../components/ProducrSpecs/LuxurySpecs";
import ProductStory from "../components/ProductStory/ProductStory";
import StoryGallery from "../components/StoryGallery/StoryGallery";
import products from "../data/products";

export default function ProductDetails(){

  const { id } = useParams();

  const product = products.find(p => p.id === Number(id));

  if(!product){
    return <h2 style={{padding:"40px"}}>Product not found</h2>;
  }

  const images = product.images || [product.image];
  const straps = [product.strap];

  const [mainImage,setMainImage] = useState(images[0]);
  const [strap,setStrap] = useState(straps[0]);
  const [qty,setQty] = useState(1);
  const [tab,setTab] = useState("desc");
  const { addToCart } = useCart();
  const [openSpec, SetOpenSpec] = useState("global");

  return(
    <div className="product-page">

      <div className="product-top">
        
      {/* left side */}
      <div className="elite-gallery">

        <div className="thumb-col">
          {images.map((img,i)=>(
            <img
              key={i}
              src={img}
              onClick={()=>setMainImage(img)}
              className={mainImage===img ? "active" : ""}
            />
          ))}
        </div>

        <div className="gallery-main">

        <div className="main-img-wrap">
          <img src={mainImage} className="zoom-img"/>
        </div>

        </div>

      </div>

      {/* right side */}
      <div className="elite-details">

        <h2>{product.name}</h2>

        <div className="rating">
          {"⭐".repeat(product.rating || 4)}
        </div>

        <h3 className="price">₹{product.price}</h3>

        <p className="desc">{product.description}</p>

        
        
        <div className="product-controls">
        <p className="label">Strap Type</p>
        <div className="strap-list">
          {straps.map(s=>(
            <button
              key={s}
              className={strap===s ? "selected":""}
              onClick={()=>setStrap(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="qty-box">
          <button onClick={()=>setQty(q=>Math.max(1,q-1))}>−</button>
          <span>{qty}</span>
          <button onClick={()=>setQty(q=>q+1)}>+</button>
        </div>

        <div className="action-btns">
          <button 
          className="cart"
          onClick={() => addToCart({
            id:product.id,
            name:product.name,
            price:product.price,
            image:product.images ? product.images[0] : product.image
          })}
          >
            Add to Cart 
          </button>
          <button className="buy">Buy Now</button>
        </div>
        </div>
      </div>  
      </div>

      <LuxurySpecs specs={product.specs} />

      <ProductStory story={product.story} />
      
      <StoryGallery gallery={product.gallery} title={product.name} />

      <Reviews reviews={product.reviews} />

    </div>
  );
}
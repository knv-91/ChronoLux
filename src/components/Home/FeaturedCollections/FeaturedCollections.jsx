import "./collections.css";
import { Link } from "react-router-dom";

export default function FeaturedCollections(){

  const collections = [
    {
      title:"Captain Cook",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
      link:"/collections/captain-cook"
    },
    {
      title:"Speedmaster",
      img:"https://www.omegawatches.com/media/wysiwyg/Push-catalogue-SP-Moonwatch-800x640-desktop-new.jpg",
      link:"/collections/speedmaster"
    },
    {
      title:"True Square",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/Ambassador_Ji_Chang_wook_1x1_2.jpg?im=Resize=(618,618),aspect=fill;Crop=(0,0,618,618),gravity=Center",
      link:"/collections/true-square"
    }
  ];

  return(

    <section className="collections">
      <h2 className="collections-heading">Featured Collections</h2>

      <div className="collections-grid">
        {collections.map((c, i) => (
          <Link to={c.link} key={i} className="collection-card">
           <img src={c.img} alt={c.title} />
           <div className="collection-overlay">
            <h3>{c.title}</h3>
            <p>Swiss heritage, precesion, and timeless design.</p>
           </div>
          </Link>
        ))}
      </div>
    </section>
  );

}
import "./collectionsPage.css";
import ProductCard from "../components/ProductCard/ProductCard";
import { useNavigate } from "react-router-dom";

export default function Collections(){

  const navigate = useNavigate();

  const collections = [
    {
      title:"Captain Cook",
      desc:"Vintage spirit meets modern performance",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"
    },
    {
      title:"HyperChrome",
      desc:"Sporty elegance for everyday wear",
      img:"https://i.pinimg.com/1200x/9c/f9/d8/9cf9d8e6efa0e5a91c8f2719bf41b393.jpg"
    },
    {
      title:"True Square",
      desc:"Iconic geometry in high-tech ceramic",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/Ambassador_Ji_Chang_wook_1x1_2.jpg?im=Resize=(618,618),aspect=fill;Crop=(0,0,618,618),gravity=Center"
    },
    {
      title:"Centrix",
      desc:"A model to suit all tastes",
      img:"https://i.pinimg.com/736x/07/f1/e7/07f1e7a34ed90d5eb8eff8e925808d6b.jpg"
    },
    {
      title:"True Round",
      desc:"Reimagined for modern wearers, but reliably and distinctively Rado",
      img:"https://www.rado.com/media/sgecom_contentsystem/Campaigns/2026/True_Round_Le_Corbusier_Colours/STILLS/True_Round_x_Les_Couleurs__Le_Corbusier_R27048162_PR_a_3x2.jpg?im=Resize=(775,565),aspect=fill;Crop=(0,0,775,565),gravity=Center"
    },
    {
      title:"True Thinline",
      desc:"Rado’s slimmest and the first to feature the groundbreaking monobloc case",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-thinline-le-corbusier-cream-white-carousel-a.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"
    },
    {
      title:"Florence",
      desc:"Calls to mind the elegant domes and towers of the city",
      img:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/PDP_Florence_R48903723_9x16.jpg"
    },
    {
      title:"DiaStar Original",
      desc:"Incorporating the bold and ageless appeal",
      img:"https://i.pinimg.com/736x/74/b1/1e/74b11e7f0c6c0aeb7f2f0dea9149a26e.jpg"
    },
    {
      title:"Coupole",
      desc:"Sapphire crystal, ensuring brilliant shine, easy readability",
      img:"https://i.pinimg.com/736x/f9/38/6f/f9386fcd2aef789eb4f21a72e3a1b937.jpg"
    },
    {
      title:"Integral",
      desc:"Redesigned to suit the contemporary needs",
      img:"https://i.pinimg.com/736x/93/9d/49/939d49a92b4a2207ade79c35124b744a.jpg"
    },
    {
      title:"Anatom",
      desc:"An iconic expression",
      img:"https://i.pinimg.com/736x/e7/d9/ac/e7d9ac9b1c8fe898407555ede770ba30.jpg"
    },
    {
      title:"DiaMaster",
      desc:"Classic simplicity",
      img:"https://i.pinimg.com/736x/86/27/d4/8627d41e7166cfbca89e4641fdd69636.jpg"
    },
    {
      title:"LaCoupole",
      desc:"Tribute to the icons of yesterday",
      img:"https://i.pinimg.com/1200x/62/2c/02/622c020bd5dd89ed0ad045500fe512f2.jpg"
    },
    {
      title:"Seamaster",
      desc:"Tribute to OMEGA’s rich maritime heritage",
      img:"https://i.pinimg.com/1200x/b2/b7/52/b2b752fba834646c2342e5f6e817e717.jpg"
    },
    {
      title:"Speedmaster",
      desc:"Adventurous pioneering spirit.",
      img:"https://www.omegawatches.com/media/wysiwyg/Push-catalogue-SP-Moonwatch-800x640-desktop-new.jpg"
    },
    {
      title:"Constellation",
      desc:"The precise movement of the stars",
      img:"https://www.omegawatches.com/media/wysiwyg/13130412199001_colour_technology.jpg"
    },
    {
      title:"De Ville",
      desc:"OMEGA’s first-ever manual winding central tourbillon to be Master Chronometer certified",
      img:"https://i.pinimg.com/1200x/d9/50/95/d950950f7543cb3b45504765043ef300.jpg"
    },
    {
      title:"Visodate",
      desc:"Heritage-inspired details with modern adaptations",
      img:"https://i.pinimg.com/1200x/73/ab/76/73ab76666761224d7ffaee82df28b76a.jpg"
    },
    {
      title:"PRC 100 Solar",
      desc:"Swiss precision with modern design",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw8708e556/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-PRC100Solar-Category-Banner-Desktop.jpg"
    },
    {
      title:"Ballade",
      desc:"Crafted to elevate your style for those truly special moments",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw7b391a00/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-Ballade-COSC-PLP-Desktop.jpg"
    },
    {
      title:"PRX",
      desc:"Re-edition of an emblematic design developped in 1978 with an integrated case and bracelet",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw9dec306b/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-HP-PRX-Carbon-Banner-Desktop.png"
    },
    {
      title:"Seastar",
      desc:"The diving inspiration shapes both the appearance and the functionality",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw76c6ad14/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-Seastar38mm-PLP-Banner-Desktop.jpg"
    },
    {
      title:"Classic Dream",
      desc:"Born to become icons with their everlasting appeal and style",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw27eb6510/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-Classic-Dream-PLP-Banner-Desktop.jpg"
    },
    {
      title:"PR 100",
      desc:"Combining finesse and elegance",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw103ae41e/2-PLP/1-PLP-BANNER/DESKTOP/tis-digital-PR100-category-banner.png"
    },
    {
      title:"Le Locle",
      desc:"Named after the city Tissot was founded in, Le Locle watches carry on the legacy of the brand",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw53f7b996/2-PLP/1-PLP-BANNER/DESKTOP/Tis-Digital-LeLocle-Category-Banner-Desktop.jpg"
    },
    {
      title:"Carson",
      desc:"Perfect accessory to wear on any occasion",
      img:"https://i.pinimg.com/1200x/81/28/b3/8128b3a913174048b49e3aa9c2629431.jpg"
    },
    {
      title:"Chemin des Tourelles",
      desc:"Named after the street in Le Locle, Switzerland, where the Tissot factory was established back in 1907",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw29d44212/2-PLP/1-PLP-BANNER/DESKTOP-VISUALS/Tis-Digital-Chemindestourelles-Skeleton-Category-Banner-Desktop.png"
    },
    {
      title:"T-Touch Connect",
      desc:"Designed for active individuals who value their well-being and appreciate a genuine timepiece on their wrist",
      img:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw6475bfdb/2-PLP/1-PLP-BANNER/DESKTOP-VISUALS/Tis-Digital-TTCS-Category-Banner.jpg"
    }
  ];

  const featured = [
    {
      id:1,
      name:"Rado Captain Cook",
      price:647300,
      rating:5,
      image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_sld_web_1.png"
    },
    {
      id:2,
      name:"Captain Cook Skeleton",
      price:487000,
      rating:4,
      image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_sld_web_1.png"
    },
    {
      id:3,
      name:"Rado Hyperchrome",
      price:141800,
      rating:4,
      image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_sld_web_1.png"
    }
  ];

  return(

    <div className="collections-page">

      {/* HERO */}
      <section className="collections-hero">
        <img src="https://images.unsplash.com/photo-1635462684825-3621c1df5403?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
        <div className="overlay">
          <h1>COLLECTIONS</h1>
        </div>
      </section>

      {/* COLLECTION GRID */}
      <section className="collections-grid">
        {collections.map((c,i)=>(
          <div
          key={i}
          className="collection-card"
          onClick={() =>
            navigate(`/collections/${c.title.toLowerCase().replace(/\s/g,"-")}`)
          }
          >
            
            <img src={c.img} />
            
            <div className="collection-overlay">
              <h2>{c.title}</h2>
              <p>{c.desc}</p>
              <span>Explore →</span>
              </div>

          </div>
        ))}
        
      </section>

      {/* EDITORIAL */}
      <section className="collections-editorial">

        <div className="editorial-img">
          <img src="https://www.omegawatches.com/media/catalog/category/backpp-speedmaster-moonwatch-large-v1.png?w=1000"/>
        </div>

        <div className="editorial-text">
          <h2>LEGENDARY DESIGN</h2>
          <p>
            Explore iconic timepieces crafted with precision and heritage.
          </p>
        </div>

      </section>

      {/* SLIDER */}
      <section className="collections-slider">

        <h2>FEATURED WATCHES</h2>

        <div className="slider">

          {featured.map(p=>(
            <div className="slide" key={p.id}>
              <ProductCard {...p}/>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}
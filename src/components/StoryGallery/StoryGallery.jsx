// import { useEffect, useRef } from "react";
// import "./storyGallery.css";

// export default function StoryGallery(){

//   const sectionRef = useRef(null);

//   useEffect(()=>{

//     const observer = new IntersectionObserver(entries=>{
//       entries.forEach(entry=>{
//         if(entry.isIntersecting){
//           entry.target.classList.add("show");
//         }
//       })
//     },{
//       threshold:0.25
//     });

//     if(sectionRef.current){
//       observer.observe(sectionRef.current);
//     }

//   },[]);

//   return(

//     <section ref={sectionRef} className="story-gallery">

//       <div className="story-header">

//         <h2>
//           CAPTAIN COOK HIGH-TECH CERAMIC <br/>
//           AUTOMATIC CHRONOGRAPH
//         </h2>

//       </div>

//       <div className="story-images">

//         <div className="story-card">
//           <img src="https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"/>
//         </div>

//         <div className="story-card">
//           <img src="https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_2.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"/>
//         </div>

//         <div className="story-card">
//           <img src="https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_3.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"/>
//         </div>

//       </div>

//     </section>

//   );
// }

import { useEffect, useRef } from "react";
import "./storyGallery.css";

export default function StoryGallery({ gallery=[], title }){

  const sectionRef = useRef(null);

  useEffect(()=>{

    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("show");
        }
      })
    },{threshold:0.25});

    if(sectionRef.current){
      observer.observe(sectionRef.current);
    }

  },[]);

  if(!gallery.length) return null;

  return(

    <section ref={sectionRef} className="story-gallery">

      <div className="story-header">
        <h2>{title}</h2>
      </div>

      <div className="story-images">

        {gallery.map((img,index)=>(
          <div key={index} className="story-card">
            <img src={img} alt="Product Story"/>
          </div>
        ))}

      </div>

    </section>

  );
}
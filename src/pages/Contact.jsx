import "./contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";

export default function Contact() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    phone:"",
    message:""
  })

  const handelChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handelSubmit = async (e) => {
    e.preventDefault();

    try{
      await axios.post(
        "http://localhost:5000/api/contact",
        form
      );

      alert("Message sent successfully!");

      setForm({
        name:"",
        email:"",
        phone:"",
        message:""
      });
    } catch (err) {
      alert("Failed to send message")
    }
  }
  return (
    <div className="lux-contact-page">

      {/* HERO */}
      <section className="lux-contact-hero">
        <div className="hero-overlay">
          <h1>Luxury Concierge</h1>
          <p>
            Personal assistance for purchases, boutique appointments,
            service requests and private consultations.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="lux-contact-grid">

        {/* FORM */}
        <div className="lux-form-card">
          <h2>Send Us A Message</h2>

          <form className="lux-contact-form" onSubmit={handelSubmit}>
            <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handelChange} />
            <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handelChange}/>
            <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handelChange} />
            <textarea name="message" placeholder="How may we assist you?" value={form.message} onChange={handelChange}></textarea>

            <button type="submit">Submit Inquiry</button>
          </form>
        </div>

        {/* INFO */}
        <div className="lux-info-card">
          <h2>ChronoLux Boutique</h2>

          <div className="info-row">
            <FaPhoneAlt />
            <span>+91 98765 43210</span>
          </div>

          <div className="info-row">
            <FaEnvelope />
            <span>websites.hookcraft91@gmail.com</span>
          </div>

          <div className="info-row">
            <FaMapMarkerAlt />
            <span>Chandigarh, India</span>
          </div>

          
        </div>

      </section>

      {/* GOOGLE MAP */}
      <section className="map-card">
        <div className="boutique-layout">
          
          <div className="map-box">
            <h2>Visit Our Boutique</h2>

            <iframe src="https://www.google.com/maps?q=Sector-17,Chandigarh&output=embed" width="100%" height="378" style={{border:0, borderRadius:"16px"}} allowFullScreen="" loading="lazy">
            </iframe>
          </div>

          <div className="branches-grid">
            {/* <h2>Our Branches</h2> */}

            <div className="branch-card">
              <h3>📍 Chandigarh Boutique</h3>
              <p>Sector 17 Plaza, Chandigarh</p>
              <span>10:00 AM - 9:00 PM</span>
            </div>

            <div className="branch-card">
              <h3>📍 Delhi Boutique</h3>
              <p>DLF Emporio, Vasant Kunj</p>
              <span>11:00 AM - 9:30 PM</span>
            </div>

            <div className="branch-card">
              <h3>📍 Mumbai Boutique</h3>
              <p>Palladium Mall, Lower Parel</p>
              <span>11:00 AM - 10:00 PM</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
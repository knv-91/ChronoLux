import "./footer.css";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer(){

  return(

    <footer className="luxury-footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>ChronoLux</h2>
          <p>
            Precision craftsmanship and timeless design.
            Discover the world’s finest luxury watches.
          </p>

          <div className="socials">
            <FaInstagram/>
            <FaFacebookF/>
            <FaTwitter/>
            <FaYoutube/>
          </div>
        </div>

        {/* Shop */}
        <div className="footer-links">
          <h4>Shop</h4>
          <a href="/watches">Omega</a>
          <a href="/watches">Rado</a>
          <a href="/watches">Tissot</a>
          <a href="/watches">New Arrivals</a>
        </div>

        {/* Support */}
        <div className="footer-links">
          <h4>Support</h4>
          <a href="/contact">Contact Us</a>
          <a href="/checkout">Shipping</a>
          <a href="/checkout">Returns</a>
          <a href="#">Warranty</a>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Subscribe for new collections & exclusive offers</p>

          <div className="newsletter-box">
            <input type="email" placeholder="Your email"/>
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ChronoLux. All rights reserved.</p>
      </div>

    </footer>

  );
}
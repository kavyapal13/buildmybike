import React from "react";
import { Globe, ArrowUp } from "lucide-react";
import {
  faGooglePay,
  faApplePay,
  faCcMastercard,
  faCcVisa,
  faCcPaypal,
  faCcAmex,
  faCcDiscover,
  faFacebookF,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { categories } from "./data";

// Font Awesome Free brands by Fonticons, Inc. (CC BY 4.0)
function Mark({ icon, label }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  );
}
export default function Footer({ open, shop, country, currency, link }) {
  const shareUrl = encodeURIComponent(
    window.location.origin + window.location.pathname,
  );
  function help(id) {
    document.getElementById(id).open = true;
    document.getElementById(id).scrollIntoView({ block: "center" });
  }
  return (
    <footer id="footer">
      <div className="wrap directory">
        <div className="identity">
          <a href="#top">
            <img className="logo" src="/logo.svg" alt="Buildmybike home" />
          </a>
          <p>Cycles and riding gear for kids, commuters and trail riders.</p>
          <p>Serving India, the United States and Australia.</p>
          <button onClick={() => open("Country & currency")}>
            <Globe />
            {country} ({currency})<span>Change</span>
          </button>
        </div>
        <div>
          <h3>Information</h3>
          {link("About Us", "about")}
          <button onClick={() => help("size")}>Kids’ Size Guide</button>
          <button onClick={() => help("assembly")}>Bike Assembly</button>
          <button onClick={() => help("delivery")}>Shipping & Delivery</button>
          {link("FAQs", "faq")}
          <button onClick={() => open("Privacy")}>Privacy</button>
        </div>
        <div>
          <h3>Products</h3>
          {[4, 3, 0, 1, 2].map((i) => (
            <button key={i} onClick={() => shop(i)}>
              {categories[i]}
            </button>
          ))}
          {link("Accessories", "gear")}
          <button onClick={() => open("Accessory offer")}>Offers</button>
        </div>
        <div className="pay">
          <h3>Payment options</h3>
          <div className="marks">
            <Mark icon={faGooglePay} label="Google Pay" />
            <strong>VISA</strong>
            <Mark icon={faApplePay} label="Apple Pay" />
          </div>
          <p>Preview only. Payments are disabled.</p>
        </div>
      </div>
      <div className="quick">
        <div className="wrap">
          <a href="#top" className="wordmark">
            <img src="/logo.svg" alt="" />
            Buildmybike
          </a>
          <div>
            <button onClick={() => open("Wishlist")}>Wishlist</button>
            <button onClick={() => open("Shopping bag")}>View Cart</button>
            <button onClick={() => open("Search")}>Search</button>
            <button onClick={() => shop(5)}>All Cycles</button>
          </div>
          <div className="social">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={"https://www.facebook.com/sharer/sharer.php?u=" + shareUrl}
              aria-label="Share preview link on Facebook"
            >
              <Mark icon={faFacebookF} label="Facebook" />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={"https://wa.me/?text=" + shareUrl}
              aria-label="Share preview link on WhatsApp"
            >
              <Mark icon={faWhatsapp} label="WhatsApp" />
            </a>
            <a href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </div>
      </div>
      <div className="legal">
        <div className="marks">
          {[
            [faCcVisa, "Visa"],
            [faCcMastercard, "Mastercard"],
            [faCcAmex, "American Express"],
            [faCcDiscover, "Discover"],
            [faCcPaypal, "PayPal"],
            [faApplePay, "Apple Pay"],
          ].map(([icon, label]) => (
            <Mark key={label} icon={icon} label={label} />
          ))}
        </div>
        © 2026 <b>Buildmybike</b>. All rights reserved.
      </div>
      <div className="notice">
        Product images, specifications and prices are illustrative and may
        change before launch.
      </div>
    </footer>
  );
}

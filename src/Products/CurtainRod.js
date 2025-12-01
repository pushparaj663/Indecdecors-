import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import curtain_rods_finials from "../../src/image/curtain_rods_finials.jpg";
import "./theme.css";
import { Helmet } from "react-helmet-async";

function CurtainRod() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
  }, []);

  const points = [
   
    "Immerse yourself in luxury with our opulent drape collection.",
    "From flowing fabrics to intricate patterns, our drapes are designed to add a touch of opulence to your living spaces.",
    "Choose from a variety of colors, patterns, and textures to create a bespoke look that complements your interior design.",
    "Beyond mere support, our brackets are designed to be a visual delight, complementing your curtains and enhancing the overall aesthetics of your living spaces.",
    "Our curtain brackets are more than just functional hardware; they are a statement piece for your windows.",
    
    "Crafted with an eye for design, each bracket adds a touch of elegance and style to your curtains."
  ];



  return (
    <section className="theme-section" id="curtain-rods">
      <Helmet>
        <title>Curtain Rods & Brackets | Indec Interiors</title>
        <meta
          name="description"
          content="Premium curtain rods and brackets from Indec Interiors, featuring designer styles with durable finishes to enhance your living space."
        />
        <meta
          name="keywords"
          content="curtain rods, curtain brackets, interior rods, designer curtain rods, premium curtain hardware"
        />
        <link rel="canonical" href="https://indecdecors.com/products/curtainrod" />
        <meta property="og:title" content="Curtain Rods & Brackets | Indec Interiors" />
        <meta
          property="og:description"
          content="Premium designer curtain rods and brackets available in modern and classic styles."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="container theme-container" data-aos="fade-up">
        {/* Section Title */}
        <div className="theme-section-title text-center">
          <h2>Curtain Rods & Brackets</h2>
          <div className="heading-line">
            <hr></hr>
          </div>
        </div>
        
<p >
 Curtains are a vital part of home decor, offering both functionality and aesthetic appeal. Choosing the right curtain rods and brackets is crucial to ensuring your curtains hang beautifully and operate smoothly.
</p>
<br></br>
<p>
  At indec, where we redefine the art of window dressing with our exquisite collection of curtain brackets.
</p>
        {/* Bullet Points Section */}
        <div className="theme-row" data-aos="fade-up">
          <div className="col-lg-6 theme-col">
            <ul className="theme-features">
              {points.map((item, idx) => (
                <li key={idx}>
                  <i className="bi bi-check-circle-fill"></i> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
            <img
              src={curtain_rods_finials}
              alt="Curtain Rods and Brackets"
              className="theme-image"
            />
          </div>
        </div>

    

      </div>
    </section>
  );
}

export default CurtainRod;

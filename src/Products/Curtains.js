// src/components/Curtains.js
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "../Header";
import Footer from "../Footer";
import Breadcrumbs from "./Breadcrumbs";

import curtainsSheer from "../../src/image/curtains-sheer.jpg";
import curtainsBlackout from "../../src/image/curtains-blockout.jpg";
import curtainsDesigner from "../../src/image/curtains-drapes.jpg"; // <-- add new image

import { Helmet } from "react-helmet-async";
import "./theme.css";
import CurtainRod from "./CurtainRod";

function Curtains() {
  const [activeTab, setActiveTab] = useState("blackout");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

 const tabContent = {
  blackout: {
    
    description:
      "Our blockout curtains are the ultimate solution for those who require complete privacy and control over the amount of light entering a room. These curtains are perfect for creating a dark, peaceful environment, ideal for bedrooms, home theaters, and any space where light control is crucial.",
    points: [
      {
        icon: "bi-moon-stars", // Perfect for bedroom / sleep
        title: "Bedrooms",
        desc: "Enjoy restful sleep by blocking all external light sources.",
      },
      {
        icon: "bi-tv", // Perfect icon for Home Theater
        title: "Home Theaters",
        desc: "Create a true cinema-like experience with total darkness.",
      },
      {
        icon: "bi-laptop", // Perfect icon for home office / work
        title: "Home Offices",
        desc: "Reduce screen glare and maintain a distraction-free workspace.",
      },
    ],
  },

  sheer: {
   
    description:
      "Our versatile sheer curtains are perfect for creating a light and airy ambiance in any space. These curtains allow natural light to filter through while maintaining privacy, making them ideal for layering with other types of window treatments. The soft, flowing fabrics add a touch of grace and elegance to your windows.",
    points: [
      {
        icon: "bi-brightness-high", // Light & living room mood
        title: "Living Rooms",
        desc: "Soften the natural light entering the room, creating a warm and inviting atmosphere.",
      },
      {
        icon: "bi-door-open", // Perfect for bedroom entry / privacy
        title: "Bedrooms",
        desc: "Maintain privacy while letting gentle morning light brighten your day.",
      },
      {
        icon: "bi-egg-fried", // Kitchen icon (Bootstrap)
        title: "Kitchens",
        desc: "Enhance the brightness of your kitchen while ensuring privacy from the outside.",
      },
    ],
  },

  designer: {
   
    description:
      "Our luxurious drape curtains are designed to add a touch of elegance and sophistication to any room. Made from the finest materials, these curtains offer rich textures and vibrant colors that enhance the aesthetic appeal of your interiors. Whether you’re looking to create a classic, modern, or eclectic look, our collection has something to suit every taste.",
    points: [
      {
        icon: "bi-brush", // Artistic / design theme
        title: "Living Rooms",
        desc: "Create a focal point with rich, opulent drapes that complement your furniture and decor.",
      },
      {
        icon: "bi-heart", // Romantic, perfect for bedrooms
        title: "Bedrooms",
        desc: " Add a touch of romance and luxury, ensuring a restful and serene environment.",
      },
      {
        icon: "bi-cup-straw", // Dining / gathering mood
        title: "Dining Rooms",
        desc: "Impress your guests with elegant drapes that set the tone for formal dinners and gatherings.",
      },
    ],
  },
};


  const features = [
    
    { title: "Privacy", desc: "Curtains offer a sense of privacy by concealing the interiors of a room from outside view. They're essential for bedrooms, bathrooms, and any area where you want to limit visibility." },
    { title: "light Control", desc: "Depending on the fabric and opacity, curtains can filter or block out sunlight, allowing you to control the amount of natural light entering a room. This is especially useful for rooms with TV screens or where glare can be a nuisance." },
    { title: "Decoration", desc: "Curtains are a versatile decorative element that can add color, texture, and pattern to any space. They can tie together the design scheme of a room or serve as a focal point." },
    { title: "Sound Absorption", desc: "Thick, heavy curtains can help reduce noise levels by absorbing sound waves, making them ideal for homes located in busy urban areas or near noisy streets." },
  ];

  const images = {
    blackout: curtainsBlackout,
    sheer: curtainsSheer,
    designer: curtainsDesigner,
  };

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Curtains | Indec Interiors</title>
        <meta
          name="description"
          content="Premium blackout, sheer, and designer curtains for homes and offices."
        />
        <meta
          name="keywords"
          content="curtains, designer curtains, blackout curtains, sheer curtains"
        />
        <link rel="canonical" href="https://indecdecors.com/products/curtains" />
        <meta property="og:title" content="Curtains | Indec Interiors" />
        <meta property="og:description" content="Stylish curtains crafted with premium fabrics." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={images[activeTab]} />
      </Helmet>

      <div className="container-fluid p-0 theme-container">
        <div className="sticky-top">
          <Header />
        </div>

        <Breadcrumbs />

        {/* Main Section */}
        <section className="theme-section">
          <div className="container" data-aos="fade-up">
            <div className="theme-section-title text-center">
              <h2>Curtains</h2>
              <div className="heading-line"></div>

              <p>Curtains are more than just window coverings; they are a statement of style, adding warmth, texture, and personality to any room. Explore our curated selection to find the perfect curtains for your home or office. Discover curtains that strike the perfect balance between style and practicality. Whether you prefer sheer elegance, bold prints, or classic solids, our curtains are crafted to elevate the ambiance of your space.</p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs" data-aos="fade-up" data-aos-delay="100">
              <div
                className={`theme-tab-link ${activeTab === "blackout" ? "active" : ""}`}
                onClick={() => setActiveTab("blackout")}
              >
               <i className="bi bi-house-door"></i> Blackout Curtains
              </div>

              <div
                className={`theme-tab-link ${activeTab === "sheer" ? "active" : ""}`}
                onClick={() => setActiveTab("sheer")}
              >
               <i className="bi bi-house-door"></i> Versatile Sheers 
              </div>

              <div
                className={`theme-tab-link ${activeTab === "designer" ? "active" : ""}`}
                onClick={() => setActiveTab("designer")}
              >
               <i className="bi bi-house-door"></i> Luxurious Drape
              </div>
            </div>

            {/* Tab Content */}
            <div className="theme-row" data-aos="fade-up">
              <div className="col-lg-12 mb-3">
                <h4 className="tab-heading">{tabContent[activeTab].heading}</h4>
                <p className="tab-description">{tabContent[activeTab].description}</p>
              </div>

              <div className="col-lg-6 theme-col">
                <ul className="theme-features">
                  {tabContent[activeTab].points.map((item, idx) => (
                    <li key={idx}>
                      <i className={`bi ${item.icon}`}></i>
                      <span>{item.title}:</span> {item.desc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                <img
                  src={images[activeTab]}
                  alt={tabContent[activeTab].heading}
                  className="theme-image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Feature Boxes */}
            <div className="row theme-feature-section">
              {features.map((feature, idx) => (
                <div key={idx} className="col-lg-6 mb-4" data-aos="zoom-in">
                  <div className="theme-feature-box">
                    <h4 className="theme-feature-title">{feature.title}</h4>
                    <p className="theme-feature-description">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Curtain Rod Section */}
           
          </div>
        
        </section>
<CurtainRod/>
        <Footer />
      </div>
    </>
  );
}

export default Curtains;

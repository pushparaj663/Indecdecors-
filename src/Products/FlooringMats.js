// src/components/FlooringMats.js
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "../Header";
import Footer from "../Footer";
import Breadcrumbs from "./Breadcrumbs";
import "./theme.css";
import { Helmet } from "react-helmet-async";

import flooringResidential from "../../src/image/flooring-residential.jpg";
import flooringCommercial from "../../src/image/flooring-commercial.jpg";

function FlooringMats() {
  const [activeTab, setActiveTab] = useState("residential");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const tabContent = {
  residential: {
    description:
      "Transform your living spaces into cozy retreats with our home flooring mat decorations. Whether you're looking to add warmth to your bedroom or create a welcoming entryway, our mats provide the perfect blend of comfort and style.",

    points: [
      {
        icon: "bi-house-heart", // perfect for home/living room
        title: "Living Room",
        desc: "Enhance the comfort of your living room with plush and inviting flooring mats that complement your decor and add a touch of luxury.",
      },
      {
        icon: "bi-moon-stars", // calm / bedroom icon
        title: "Bedroom",
        desc: "Create a serene oasis with soft and cozy mats that greet you with warmth and comfort every morning.",
      },
      {
        icon: "bi-door-open", // entryway icon
        title: "Entryway",
        desc: "Make a stylish first impression with durable and functional mats that welcome guests into your home while protecting your floors from dirt and debris.",
      },
    ],
  },

  commercial: {
   
    description:
      "Set the stage for productivity and professionalism in your workplace with our office flooring mat decorations. From ergonomic support to sleek aesthetics, our mats are designed to enhance the functionality and style of any office space.",

    points: [
      {
        icon: "bi-person-workspace", // perfect for workstation
        title: "Workstations",
        desc: "Provide ergonomic support for your employees with anti-fatigue mats that reduce discomfort and fatigue during long hours of work.",
      },
      {
        icon: "bi-people", // meeting room feel
        title: "Meeting Rooms",
        desc: "Add a touch of sophistication to your meeting rooms with sleek and stylish mats that complement your office decor and create a professional atmosphere.",
      },
      {
        icon: "bi-building", // reception / office building
        title: "Reception Areas",
        desc: "mpress clients and visitors with elegant mats that make a bold statement while protecting your floors from wear and tear.",
      },
    ],
  },
};

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Vinyl Flooring | Indec Interiors</title>
        <meta
          name="description"
          content="Premium vinyl flooring options that offer elegance, durability, and easy maintenance for your space."
        />
        <meta
          name="keywords"
          content="vinyl flooring, wooden flooring, flooring mats, modern flooring"
        />
        <link rel="canonical" href="https://indecdecors.com/products/vinylflooring" />
        <meta property="og:title" content="Premium Vinyl Flooring | Indec Interiors" />
        <meta
          property="og:description"
          content="Premium vinyl flooring mats blending style, strength, and comfort."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={activeTab === "residential" ? flooringResidential : flooringCommercial} />
      </Helmet>

      <div className="container-fluid p-0 theme-container">
        <div className="sticky-top">
          <Header />
        </div>

        <Breadcrumbs />

        <section className="theme-section">
          <div className="container" data-aos="fade-up">
            <div className="theme-section-title text-center">
              <h2>Vinyl Flooring</h2>
              <div className="heading-line"></div>
              <p> 
                Elevate your home and office environments with our exquisite flooring mat decorations. Designed to marry functionality with aesthetics, our flooring mats offer comfort, style, and durability for every space.
              </p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs" data-aos="fade-up" data-aos-delay="100">
              {["residential", "commercial"].map((tab) => (
                <div
                  key={tab}
                  className={`theme-tab-link ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "residential" ? (
                    <>
                      <i className="bi bi-house-door"></i> Residential Flooring
                    </>
                  ) : (
                    <>
                      <i className="bi bi-building"></i> Commercial Flooring
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Tab Content */}
            <div className="theme-row" data-aos="fade-up">
              
              {/* Heading + Description */}
              <div className="col-12 mb-3">
                <h4 className="tab-heading">{tabContent[activeTab].heading}</h4>
                <p className="tab-description">{tabContent[activeTab].description}</p>
              </div>

              {/* Points */}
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

              {/* Image */}
              <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                <img
                  src={activeTab === "residential" ? flooringResidential : flooringCommercial}
                  alt={tabContent[activeTab].heading}
                  className="theme-image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Feature Boxes */}
            <div className="row theme-feature-section">
              {[
                { title: "Quality Materials", desc: "Our wallpapers are crafted from high-quality materials that are durable, fade-resistant, and easy to maintain, ensuring long-lasting beauty and performance." },
                { title: "Variety of Designs", desc: "Whether you prefer modern minimalism, classic elegance, or eclectic patterns, our diverse selection of wallpapers offers something for every taste and style." },
                { title: "Customization Options", desc: "Personalize your space with custom-designed wallpapers that reflect your unique personality and vision, turning your walls into works of art." },
                { title: "Professional Installation", desc: "Our experienced team will handle the installation process with precision and care, ensuring a flawless finish that enhances the overall aesthetic of your space." },
              ].map((feature, idx) => (
                <div key={idx} className="col-lg-6 mb-4" data-aos="zoom-in">
                  <div className="theme-feature-box">
                    <h4 className="theme-feature-title">{feature.title}</h4>
                    <p className="theme-feature-description">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default FlooringMats;

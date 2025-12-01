// src/components/Blinds.js
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "../Header";
import Footer from "../Footer";
import Breadcrumbs from "./Breadcrumbs";

import verticalImg from "../../src/image/blinds-vertical.jpg";
import zebraImg from "../../src/image/blinds-zebra.jpg";
import rollerBlackoutImg from "../../src/image/blinds-blackout.jpg"; 
import { Helmet } from "react-helmet-async";
import "./theme.css";
import { icon } from "@fortawesome/fontawesome-svg-core";

function Blinds() {
  const [activeTab, setActiveTab] = useState("rollerBlackout");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const tabContent = {
    rollerBlackout: {
      description:
        "Both roller and blackout blinds offer unique benefits, making them suitable for different needs and environments. Roller blinds are perfect for spaces where adjustable light control and aesthetic variety are important. Blackout blinds are essential for rooms that require complete darkness, enhanced privacy, and additional energy efficiency. Choosing the right type depends on your specific needs and the function of the room where the blinds will be installed.",

        rollerPoints: [
      {
        icon: "bi-easel3", // better for modern interior / clean design
        title: "Simplicity and Elegance",
        desc: "Roller blinds provide a sleek, minimalist look that complements any room decor.",
      },
  
      {
        icon: "bi-layers", // great for fabric layers/materials
        title: "Light Control",
        desc: "Can be adjusted to allow varying amounts of light to filter through.",
      },
      {
        icon: "bi-house-door", // suitable for application/home areas
        title: "Application",
        desc: "Suitable for living rooms, kitchens, home offices, and other areas where adjustable light control is desired without complete darkness.",
      },
      {
        icon: "bi-arrow-repeat", // best for durability / repeated use
        title: "Durability",
        desc: "Made from durable fabrics that resist fading and wear, ensuring long-lasting use.",
      },
    ],
      blackoutPoints: [
        {
        icon: "bi-moon-stars", // perfect for total darkness
        title: "Complete Light Blocking",
        desc: " The blackout fabric completely blocks out light, making them perfect for sleeping and ensuring privacy.",
      },
      {
        icon: "bi-thermometer-half", // better for energy efficiency / heat control
        title: "Energy Efficiency",
        desc: " Blackout blinds help to insulate windows, keeping rooms cooler in the summer and warmer in the winter, reducing energy costs.",
      },
      {
        icon: "bi-volume-down", // correct for noise reduction
        title: "Noise Reduction",
        desc: "The thick fabric can also help to reduce outside noise, creating a quieter, more peaceful environment.",
      },
      {
        icon: "bi-eye-slash", // perfect for complete privacy
        title: "Complete Privacy",
        desc: "Provides total privacy when closed, making them ideal for bathrooms and street-facing windows.",
      },
    ],
  },

    vertical: {
     
      description:
        "Vertical blinds are a stylish and practical window treatment option, especially suited for large windows and sliding doors. At indec, we offer a diverse range of vertical blinds designed to enhance your living spaces with both functionality and aesthetic appeal.",
    points: [
      {
        icon: "bi-aspect-ratio", // suitable for wide/tall windows
        title: "Living Rooms",
        desc: "Ideal for large picture windows, allowing you to adjust natural light and maintain privacy.",
      },
      {
        icon: "bi-columns-gap", // best for sliding door blinds
        title: "Sliding Doors",
        desc: " Perfect for patio or balcony doors, providing easy access while offering excellent light control.",
      },
      {
        icon: "bi-brush", // good for clean/easy maintenance
        title: "Bedrooms",
        desc: "Ensure privacy and block out light for a restful sleep environment.",
      },
      {
        icon: "bi-building", // perfect for offices
        title: "Offices",
        desc: "Create a professional look while controlling glare and light for a comfortable working environment.",
      },
      {
        icon: "bi-window-sidebar", // specific for large windows
        title: "Large Windows",
        desc: " Suitable for various window sizes and shapes, including large windows and sliding glass doors.",
      },
    ],
  },
    zebra: {
     
      description:
        "Zebra blinds, also known as dual shades or layered shades, are a modern window treatment option that combines the functionality of traditional blinds with the softness of fabric shades. These innovative blinds feature alternating sheer and solid fabric stripes, allowing you to control light and privacy with ease.",
       points: [
      {
        icon: "bi-grid-3x3-gap-fill", // perfect for zebra stripes alignment
        title: "Stylish Ambiance",
        desc: " Enhance your living room with elegant zebra blinds that allow you to adjust the light for a cozy and inviting atmosphere.",
      },
      {
        icon: "bi-stars", // suitable for premium appearance
        title: "Privacy and Comfort",
        desc: "Ensure a good night’s sleep with the ability to block out light completely, while still enjoying natural light during the day.",
      },
      {
        icon: "bi-lightning-charge", // productivity / energy rich
        title: "Productivity and Focus",
        desc: "Control glare on your computer screen and create a comfortable working environment with adjustable light filtering.",
      },
      {
        icon: "bi-layout-sidebar-reverse", // clean modern design icon
        title: "Modern Design",
        desc: " Zebra blinds offer a sleek and contemporary look that complements any decor style, from modern to traditional.",
      },
      {
        icon: "bi-arrows-angle-expand", // perfect for smooth operation
        title: "Simple Operation",
        desc: " Operate easily with a continuous cord loop, chain, or motorized options for added convenience.",
      },
    ],
  },
  };
const features = [
    {
      title: "Quality Craftsmanship",
      desc: "Our blinds are crafted with precision and attention to detail. We source materials from trusted suppliers to ensure the durability and longevity of our products.",
    },
    {
      title: "Variety of Styles",
      desc: "Whether your style is contemporary, traditional, or eclectic, our diverse range of blinds allows you to find the perfect match for your aesthetic preferences.",
    },
    {
      title: "Customization Options",
      desc: "Tailor your blinds to suit your unique taste. Choose from a wide selection of colors, materials, and patterns to create a customized look that complements your interior design.",
    },
    {
      title: "Expert Guidance",
      desc: "Not sure which blinds are right for your space? Our experienced team is here to provide expert advice and assist you in making informed decisions based on your needs and style.",
    },
  ];
  const images = {

    vertical: verticalImg,
    zebra: zebraImg,
    rollerBlackout: rollerBlackoutImg,
  };

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Blinds | Indec Interiors</title>
        <meta name="description" content="Premium blinds for privacy, comfort and modern interiors." />
        <meta property="og:image" content={images[activeTab]} />
      </Helmet>

      <div className="container-fluid p-0 theme-container">
        <div className="sticky-top"><Header /></div>
        <Breadcrumbs />

        {/* Main Section */}
        <section className="theme-section">
          <div className="container" data-aos="fade-up">

            <div className="theme-section-title text-center">
              <h2>Window Blinds</h2>
              <div className="heading-line"></div>
              <p>At indec, we specialize in providing high-quality blinds that enhance the beauty and functionality of your living spaces. Whether you're looking for privacy, light control, or an aesthetic upgrade, our extensive collection of blinds has something to suit every taste and need. We are provided different kinds of blinds with many features.</p>
          <br></br>
           <p>At indec, we understand that every home and office is unique. That’s why we offer a variety of customization options such that Custom Measurements, Fabric and Color Selection and Motorization</p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs" data-aos="fade-up" data-aos-delay="100">
              <div
                className={`theme-tab-link ${activeTab === "rollerBlackout" ? "active" : ""}`}
                onClick={() => setActiveTab("rollerBlackout")}
              >
               <i className="bi bi-house-door"></i> Roller / Blackout Blinds
              </div>

              <div
                className={`theme-tab-link ${activeTab === "vertical" ? "active" : ""}`}
                onClick={() => setActiveTab("vertical")}
              >
               <i className="bi bi-house-door"></i> Vertical Blinds
              </div>

              <div
                className={`theme-tab-link ${activeTab === "zebra" ? "active" : ""}`}
                onClick={() => setActiveTab("zebra")}
              >
               <i className="bi bi-house-door"></i> Zebra Blinds
              </div>
            </div>

            {/* ===================== TAB 1: Roller + Blackout ===================== */}
            {activeTab === "rollerBlackout" && (
              <div className="theme-row" data-aos="fade-up">

                {/* Heading */}
                <div className="col-12 mb-3">
                  <h4 className="tab-heading">{tabContent.rollerBlackout.heading}</h4>
                  <p className="tab-description">{tabContent.rollerBlackout.description}</p>
                </div>

                {/* LEFT (two sections with points) */}
                <div className="col-lg-6 theme-col">

                  <h5 className="sub-title">Roller Blinds</h5>
                  <ul className="theme-features">
                    {tabContent.rollerBlackout.rollerPoints.map((item, idx) => (
                      <li key={idx}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.title}:</span> {item.desc}
                      </li>
                    ))}
                  </ul>

                  <h5 className="sub-title mt-4">Blackout Blinds</h5>
                  <ul className="theme-features">
                    {tabContent.rollerBlackout.blackoutPoints.map((item, idx) => (
                      <li key={idx}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.title}:</span> {item.desc}
                      </li>
                    ))}
                  </ul>

                </div>

                {/* RIGHT IMAGE */}
                <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                  <img src={rollerBlackoutImg} alt="Zebra Blinds" className="theme-image" />
                
                  </div>

              </div>
            )}

            {/* ===================== TAB 2: Vertical ===================== */}
            {activeTab === "vertical" && (
              <div className="theme-row" data-aos="fade-up">

                <div className="col-12 mb-3">
                  
                  <h4 className="tab-heading">{tabContent.vertical.heading}</h4>
                  <p className="tab-description">{tabContent.vertical.description}</p>
                </div>

                <div className="col-lg-6 theme-col">
                  <ul className="theme-features">
                    {tabContent.vertical.points.map((item, idx) => (
                      <li key={idx}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.title}:</span> {item.desc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                  <img src={verticalImg} alt="Vertical Blinds" className="theme-image" />
                </div>

              </div>
            )}

            {/* ===================== TAB 3: Zebra ===================== */}
            {activeTab === "zebra" && (
              <div className="theme-row" data-aos="fade-up">

                <div className="col-12 mb-3">
                  <h4 className="tab-heading">{tabContent.zebra.heading}</h4>
                  <p className="tab-description">{tabContent.zebra.description}</p>
                </div>

                <div className="col-lg-6 theme-col">
                  <ul className="theme-features">
                    {tabContent.zebra.points.map((item, idx) => (
                      <li key={idx}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.title}:</span> {item.desc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                  <img src={zebraImg} alt="Zebra Blinds" className="theme-image" />
                </div>

              </div>
            )}
{/* Features Section */}
            <div className="row theme-feature-section">
              {features.map((feature, idx) => (
                <div key={idx} className="col-lg-6 mb-4" data-aos="zoom-in">
                  <div className="theme-feature-box">
                    <h4 className="theme-feature-title">{feature.title}</h4>
                    <p className="theme-feature-description">{feature.desc}</p>
                  </div>
                </div>
              ))}</div>
          </div>
          
        </section>

        <Footer />
      </div>
    </>
  );
}

export default Blinds;

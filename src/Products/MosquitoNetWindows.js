// src/components/MosquitoNetWindows.js
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "../Header";
import Footer from "../Footer";
import Breadcrumbs from "./Breadcrumbs";
import windowScrew from "../../src/image/window-screw.jpg";
import windowMagnetic from "../../src/image/products-window.jpg"; // ensure this image exists
import { Helmet } from "react-helmet-async";
import "./theme.css";

function MosquitoNetWindows() {
  const [activeTab, setActiveTab] = useState("screw-type");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
  }, []);

  const tabContent = {
  "screw-type": {
    
    description:
      "Screw-type mosquito nets are permanently fixed to the window using strong screws. They provide long-lasting, sturdy protection and are ideal for homes that require high durability.",
    points: [
      {
        icon: "bi-hammer", // PERFECT for strong construction
        title: "Strong Aluminum Construction",
        desc: "High-quality aluminum frames ensure durability and rust resistance for years of protection.",
      },
      {
        icon: "bi-shield-lock", // PERFECT for secure installation
        title: "Secure Screw Installation",
        desc: "Screw-based fixing ensures the frame stays firmly in place without gaps.",
      },
      {
        icon: "bi-door-closed", // PERFECT for security
        title: "Enhanced Security",
        desc: "The fixed installation offers strong, stable protection giving you long-term safety.",
      },
    ],
  },

  "magnetic-type": {
 
    description:
      "Magnetic mosquito screens attach using strong magnetic strips, making them easy to remove, clean, and reinstall. Ideal for homes needing flexibility and convenience.",
    points: [
      {
        icon: "bi-bounding-box-circles", // PERFECT for magnetic frame
        title: "Durable Aluminum Frame",
        desc: "Aluminum frames provide rust-free, long-lasting strength for everyday use.",
      },
      {
        icon: "bi-magnet", // PERFECT for magnetic closure
        title: "Magnetic Closure",
        desc: "Strong magnetic strips ensure an airtight seal and effortless installation or removal.",
      },
      {
        icon: "bi-sliders", // PERFECT for customization
        title: "Customizable Options",
        desc: "Tailored to fit any window size or shape, ensuring a perfect seamless fit.",
      },
    ],
  },
};


  const features = [
    {
      title: "Premium Quality",
      desc: "Our mosquito net windows provide an effective barrier against mosquitoes and other insects, allowing you to enjoy fresh air without the nuisance of bites. Crafted from premium materials, our windows offer reliable protection for your home.",
    },
    {
      title: "Customized Fit",
      desc: "We believe in providing solutions that cater to your unique needs. Choose from a variety of window sizes, mesh options, and frame colors to customize your mosquito net windows and seamlessly integrate them into your home's design.",
    },
    {
      title: "Enhanced Ventilation",
      desc: "Experience improved airflow and ventilation with our mosquito net windows. Say goodbye to stuffy rooms while keeping unwanted insects outside. Our windows are designed to enhance the comfort of your living spaces.",
    },
    {
      title: "Durability and Longevity",
      desc: "With robust aluminum frames and secure screw or with magnet installation, our mosquito net windows are built to last, offering reliable insect protection for years to come.",
    },
  ];

  const imageByTab = {
    "screw-type": windowScrew,
    "magnetic-type": windowMagnetic,
  };

  return (
    <>
      <Helmet>
        <title>Mosquito Net Windows | Indec Interiors</title>
        <meta
          name="description"
          content="Durable mosquito net windows with screw and magnetic options for complete insect protection while allowing natural airflow."
        />
        <meta name="keywords" content="mosquito net windows, magnetic window net, screw type mosquito net, insect protection windows" />
        <link rel="canonical" href="https://indecdecors.com/products/mosquitonetwindows" />
        <meta property="og:title" content="Mosquito Net Windows | Indec Interiors" />
        <meta property="og:description" content="Secure and stylish mosquito net windows that keep insects out while allowing airflow." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={imageByTab[activeTab]} />
      </Helmet>

      <div className="container-fluid p-0 theme-container">
        <div className="sticky-top">
          <Header />
        </div>

        <Breadcrumbs />

        <section className="theme-section">
          <div className="container" data-aos="fade-up">
            <div className="theme-section-title text-center">
              <h2>Mosquito Net Windows</h2>
              <div className="heading-line"></div>
              <p>
               Mosquito net windows are essential for keeping insects like mosquitoes, flies, and other pests out of your windows while allowing fresh air and natural light to flow in. Create a bug-free haven in your home with our range of high-quality aluminum mosquito net windows.</p>
          <br></br>
           <p>At indec, we understand the importance of a comfortable and insect-free living space, and our aluminum mosquito net windows are designed to offer just that.</p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs" data-aos="fade-up" data-aos-delay="100">
              <div
                className={`theme-tab-link ${activeTab === "screw-type" ? "active" : ""}`}
                onClick={() => setActiveTab("screw-type")}
                role="button"
                tabIndex={0}
                onKeyPress={() => setActiveTab("screw-type")}
              >
                <i className="bi bi-house-door"></i> Mosquito Net Windows
              </div>

              <div
                className={`theme-tab-link ${activeTab === "magnetic-type" ? "active" : ""}`}
                onClick={() => setActiveTab("magnetic-type")}
                role="button"
                tabIndex={0}
                onKeyPress={() => setActiveTab("magnetic-type")}
              > <i className="bi bi-house-door"></i> Magnetic Mosquito Net Windows
              </div>
            </div>

            {/* Tab Content */}
            <div className="theme-row" data-aos="fade-up">
              {/* Full-width heading + description */}
              <div className="col-12 mb-3">
                <h4 className="tab-heading">{tabContent[activeTab].heading}</h4>
                <p className="tab-description">{tabContent[activeTab].description}</p>
              </div>

              {/* Left column – points */}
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

              {/* Right column – image */}
              <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                <img
                  src={imageByTab[activeTab]}
                  alt={tabContent[activeTab].heading}
                  className="theme-image"
            
                />
              </div>
            </div>

            {/* Features Section */}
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
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default MosquitoNetWindows;

// src/components/MosquitoNetDoors.js
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "../Header";
import Footer from "../Footer";
import Breadcrumbs from "./Breadcrumbs";

import doorSliding from "../../src/image/door-sliding.jpg";
import doorHinged from "../../src/image/door-hinged.jpg";

import { Helmet } from "react-helmet-async";
import "./theme.css";
import { icon } from "@fortawesome/fontawesome-svg-core";

function MosquitoNetDoors() {
  const [activeTab, setActiveTab] = useState("sliding");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

 const tabContent = {
  sliding: {
   
    description:
      "Sliding/Pleated mosquito net doors are installed parallel to existing sliding doors or windows. They operate on a track system, allowing them to slide horizontally for easy opening and closing. Sliding mosquito net doors are convenient and space-saving, making them ideal for balconies, patios, and large doorways.",
    points: [
      {
        icon: "bi-bounding-box", // perfect for FRAME structure
        title: "Frame",
        desc: " The door frame is usually made of lightweight and durable materials of aluminum. The frame is designed to hold the mesh securely in place and provide smooth sliding motion.",
      },
      {
        icon: "bi-grid-fill", // perfect for mesh texture
        title: "Mesh",
        desc: "The mesh like fiberglass is used in sliding mosquito net doors is a fine, tightly-woven material that effectively blocks mosquitoes and other insects from entering while still allowing airflow and visibility.",
      },
      {
        icon: "bi-arrows-move", // perfect for sliding movement
        title: "Sliding Mechanism",
        desc: "Sliding mosquito net doors feature a mechanism that allows them to slide open and closed along a track. Some doors may have a magnetic closure system to ensure that the door stays securely closed when not in use.",
      },
      {
        icon: "bi-tools", // perfect for installation work
        title: "Installation",
        desc: "Sliding mosquito net doors are typically installed on the exterior or interior of existing doors or openings. They can be custom-made to fit specific door sizes and configurations, and installation usually involves attaching the frame to the door frame or mounting surface.",
      },
    ],
  },

  hinged: {
   
    description:
      "Hinged mosquito net doors operate similar to traditional doors, swinging open and closed on hinges. They are typically installed in door frames and can be customized to open inward or outward, depending on your space requirements. Hinged mosquito net doors offer a wider opening than sliding doors, making them suitable for main entrances and high-traffic areas.",
    points: [
      {
        icon: "bi-door-open", // perfect for swinging door
        title: "Fine Mesh Construction",
        desc: "The main door is typically crafted from a stainless steel net. This mesh is tightly woven to create a barrier that effectively blocks insects from entering your home.",
      },
      {
        icon: "bi-brush", // perfect for design variety
        title: "Various Designs",
        desc: "Mosquito net main doors come in various designs to suit different architectural styles and preferences. They can be installed as standalone doors or integrated with existing entryways.",
      },
      {
        icon: "bi-screwdriver", // perfect for installation
        title: "Installation",
        desc: " Installation of a mosquito net main door is typically straightforward and can be done by our professional or engineer. The door frame is mounted onto the door frame or surrounding structure, and the stainless steel net is securely attached to the frame.",
      },
    ],
  },
};

  const features = [
    {
      title: "Insect Protection",
      desc: "The primary benefit of a mosquito net door is its ability to keep insects out, including disease-carrying mosquitoes. This helps create a more comfortable and healthier living environment for you and your family.",
    },
    {
      title: "Natural Ventilation",
      desc: "Unlike solid doors, mosquito net doors allow fresh air to circulate freely throughout your home. This natural ventilation helps regulate indoor temperatures, reduce stuffiness, and improve indoor air quality.",
    },
    {
      title: "Energy Efficiency",
      desc: "By allowing natural light and airflow into your home, mosquito net doors can help reduce the need for artificial lighting and air conditioning. This can lead to energy savings and lower utility bills over time.",
    },
    {
      title: "Privacy",
      desc: "While providing ventilation and insect protection, mosquito net doors also offer a degree of privacy by obscuring the view into your home from the outside.",
    },
  ];

  const imageByTab = {
    sliding: doorSliding,
    hinged: doorHinged,
  };

  return (
    <>
      <Helmet>
        <title>Mosquito Net Doors | Indec Interiors</title>
        <meta
          name="description"
          content="High-quality sliding and hinged mosquito net doors that provide reliable insect protection with premium durability."
        />
        <meta
          name="keywords"
          content="mosquito net doors, sliding net doors, hinged mosquito doors, pleated mosquito door"
        />
        <link
          rel="canonical"
          href="https://indecdecors.com/products/mosquitonetdoors"
        />
        <meta property="og:title" content="Mosquito Net Doors | Indec Interiors" />
        <meta property="og:description" content="Durable mosquito net doors for home entrances, balconies, and patios." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={imageByTab[activeTab]} />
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
              <h2>Mosquito Net Doors</h2>
              <div className="heading-line"></div>
              <p>
               Create a safer and more comfortable living space with our innovative mosquito net doors. We bring you a range of high-quality and stylish solutions to keep pesky insects at bay while enhancing the beauty of your home.</p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs" data-aos="fade-up" data-aos-delay="100">
              <div
                className={`theme-tab-link ${
                  activeTab === "sliding" ? "active" : ""
                }`}
                onClick={() => setActiveTab("sliding")}
              ><i className="bi bi-house-door"></i> Sliding / Pleated Mosquito Net Doors
              </div>

              <div
                className={`theme-tab-link ${
                  activeTab === "hinged" ? "active" : ""
                }`}
                onClick={() => setActiveTab("hinged")}
              ><i className="bi bi-house-door"></i> Hinged Mosquito Net Doors
              </div>
            </div>

            {/* Tab Content */}
            <div className="theme-row" data-aos="fade-up">
              {/* Left content */}
              <div className="col-lg-12 mb-3">
                <h4 className="tab-heading">
                  {tabContent[activeTab].heading}
                </h4>
                <p className="tab-description">
                  {tabContent[activeTab].description}
                </p>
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

              {/* Right image */}
              <div
                className="col-lg-6 theme-col theme-image-wrapper"
                data-aos="zoom-in"
              >
                <img
                  src={imageByTab[activeTab]}
                  alt={tabContent[activeTab].heading}
                  className="theme-image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Features section */}
            <div className="row theme-feature-section">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="col-lg-6 mb-4"
                  data-aos="zoom-in"
                >
                  <div className="theme-feature-box">
                    <h4 className="theme-feature-title">{feature.title}</h4>
                    <p className="theme-feature-description">
                      {feature.desc}
                    </p>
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

export default MosquitoNetDoors;

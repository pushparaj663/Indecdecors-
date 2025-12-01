import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from '../Header';
import Footer from '../Footer';
import Breadcrumbs from './Breadcrumbs'; 
import wallpaperResidential from '../../src/image/wallpaper-residential.jpg';
import wallpaperCommercial from '../../src/image/wallpaper-commercial.jpg';
import { Helmet } from "react-helmet-async";
import './theme.css';

function WallPapers() {
  const [activeTab, setActiveTab] = useState('residential');

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // === Tab-Specific Content ===
  const tabContent = {
    residential: {

      description:
        "Create a haven of comfort and style with our home wallpaper decorations. Whether you're looking to add a pop of color to your living room or create a serene retreat in your bedroom, our wallpapers offer endless possibilities for transforming your space.",
      points: [
        {
          icon: "bi-brush",
          title: "Living Rooms",
          desc: "Choose from elegant florals, geometric patterns, or textured designs to create a welcoming and stylish living space.",
        },
        {
          icon: "bi-moon-stars",
          title: "Bedrooms",
          desc: "Opt for soothing colors and patterns that promote relaxation and restful sleep, available in minimalist to extravagant styles.",
        },
        {
          icon: "bi-droplet",
          title: "Kitchens & Bathrooms",
          desc: "Select moisture-resistant and easy-to-clean wallpapers to keep your spaces fresh and functional with light, clean patterns.",
        },
        {
          icon: "bi-emoji-smile",
          title: "Kids' Rooms",
          desc: "Bright, playful patterns and educational themes make kids’ rooms fun, inspiring, and full of character.",
        },
      ],
    },

    commercial: {
   
      description:
        "Inspire creativity and productivity in your workspace with our office wallpaper decorations. From sleek and modern designs to timeless classics, our wallpapers can help set the tone for a professional and inviting environment.",
      points: [
        {
          icon: "bi-briefcase",
          title: "Executive Offices",
          desc: "Impress clients and colleagues alike with luxurious wallpapers that exude sophistication and refinement.",
        },
        {
          icon: "bi-people",
          title: "Meeting Rooms",
          desc: "Foster collaboration and innovation with dynamic patterns and bold colors that stimulate creativity and engagement.",
        },
        {
          icon: "bi-building",
          title: "Reception Areas",
          desc: "Create a welcoming first impression with stylish wallpapers that reflect your company's brand and values.",
        },
        {
          icon: "bi-shop",
          title: "Retail Spaces",
          desc: "Use eye-catching wallpapers to enhance product displays and create an inviting shopping experience. Perfect for seasonal or promotional updates.",
        },
        {
          icon: "bi-cup-hot",
          title: "Hospitality",
          desc: "Enhance the guest experience in hotels, restaurants, and cafes with stylish and durable wallpapers. Use different patterns and textures to create unique atmospheres in various areas.",
        },
        {
          icon: "bi-heart-pulse",
          title: "Healthcare & Education",
          desc: "Select soothing colors and patterns to create calming environments in healthcare settings. Use vibrant and engaging designs in educational settings to stimulate learning and creativity.",
        },
      ],
    },
  };

  // === Shared Features ===
  const features = [
    { title: 'Quality Materials', desc: 'Our wallpapers are crafted from high-quality materials that are durable, fade-resistant, and easy to maintain, ensuring long-lasting beauty and performance.' },
    { title: 'Variety of Designs', desc: 'Whether you prefer modern minimalism, classic elegance, or eclectic patterns, our diverse selection of wallpapers offers something for every taste and style.' },
    { title: 'Customization Options', desc: 'Personalize your space with custom-designed wallpapers that reflect your unique personality and vision, turning your walls into works of art.' },
    { title: 'Professional Installation', desc: 'Our experienced team will handle the installation process with precision and care, ensuring a flawless finish that enhances the overall aesthetic of your space.' }
  ];

  return (
    <>
      <Helmet>
        <title>Wallpapers | Indec Interiors</title>
        <meta
          name="description"
          content="Premium designer wallpapers for residential and commercial spaces. Discover textured, modern, and customized wallpaper solutions."
        />
        <meta
          name="keywords"
          content="wallpapers, home wallpapers, designer wallpapers, textured wallpapers, custom wallpapers"
        />
        <link rel="canonical" href="https://indecdecors.com/products/wallpapers" />

        <meta property="og:title" content="Wallpapers | Indec Interiors" />
        <meta property="og:description" content="Transform interiors with premium wallpapers designed for homes and commercial spaces." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://indecdecors.com/image/wallpaper-residential.jpg" />
      </Helmet>

      <div className="container-fluid p-0 theme-container">
        <div className="sticky-top"><Header /></div>

        <Breadcrumbs />

        <section className="theme-section">
          <div className="container" data-aos="fade-up">

            {/* Section Title */}
            <div className="theme-section-title text-center">
              <h2>Wallpapers for Walls</h2>
              <p>Welcome to Indec, your premier destination for high-quality wallpapers that transform both residential and commercial spaces. Whether you're looking to create a cozy home environment or a professional yet inviting atmosphere in your business, our extensive wallpaper collection offers something for every taste and need.</p>
            <br></br>
            <p>Wallpaper is a versatile and impactful way to enhance the aesthetics of any space. Here’s why wallpaper is an excellent choice for both residential and commercial settings</p>
            </div>

            {/* Tabs */}
            <div className="theme-tabs">
              <div
                className={`theme-tab-link ${activeTab === "residential" ? "active" : ""}`}
                onClick={() => setActiveTab("residential")}
              >
                <i className="bi bi-house-door"></i> Residential Wallpapers
              </div>

              <div
                className={`theme-tab-link ${activeTab === "commercial" ? "active" : ""}`}
                onClick={() => setActiveTab("commercial")}
              >
                <i className="bi bi-building"></i> Commercial Wallpapers
              </div>
            </div>

            {/* Tab Content */}
            <div className="theme-row" data-aos="fade-up">

              {/* Heading + Description */}
              <div className="col-12 mb-3">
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

              {/* Image */}
              <div className="col-lg-6 theme-col theme-image-wrapper" data-aos="zoom-in">
                <img
                  src={activeTab === 'residential' ? wallpaperResidential : wallpaperCommercial}
                  alt="Wallpapers"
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

export default WallPapers;

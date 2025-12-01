import React, { useState, useRef, useEffect } from "react";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Products from "./Products";
import ContactUs from "./ContactUs";
import indecbrouchure from "../src/Brochure/indec_brouchure.pdf";

const Layout = () => {
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [isProductsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isHoveringProducts, setIsHoveringProducts] = useState(false);

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const serviceRef = useRef(null);
  const productRef = useRef(null);
  const contactRef = useRef(null);
  const dropdownRef = useRef(null);

  const [activeSection, setActiveSection] = useState("home");

  const products = [
    { label: "Mosquito Net Windows", path: "/products/mosquitonetwindows" },
    { label: "Mosquito Net Doors", path: "/products/mosquitonetdoors" },
    { label: "Curtains", path: "/products/curtains" },
    { label: "Blinds", path: "/products/blinds" },
    { label: "Vinyl Flooring", path: "/products/vinylflooring" },
    { label: "Wall Papers", path: "/products/wallpapers" },
  ];

  // Smooth scroll helper
  const scrollIntoViewWithOffset = (el, offset = 80) => {
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // Scroll to any section (shared)
  const scrollTo = (ref, sectionName, title) => {
    if (ref && ref.current) {
      scrollIntoViewWithOffset(ref.current, 80);
      setActiveSection(sectionName);
      if (title) document.title = `Indec Interiors | ${title}`;
    }

    // Close mobile menu + dropdown
    setMobileNavOpen(false);
    setProductsDropdownOpen(false);
  };

  const scrollToHome = () => {
    if (homeRef.current) scrollIntoViewWithOffset(homeRef.current, 80);
    setActiveSection("home");
    document.title = "Indec Interiors | Home";
  };

  // Handle Products button click - ALWAYS scrolls to Products section
  const handleProductsClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Always scroll to Products section
    scrollTo(productRef, "ourProducts", "Products");
    
    // On mobile, also close the dropdown if it was open
    if (isProductsDropdownOpen) {
      setProductsDropdownOpen(false);
    }
  };

  // Handle individual product link clicks
  const handleProductLinkClick = (e, productPath) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Close mobile navigation
    setMobileNavOpen(false);
    setProductsDropdownOpen(false);
    
    // Navigate to the product page
    window.location.href = productPath;
  };

  // Toggle dropdown for mobile (when clicking the chevron icon specifically)
  const handleDropdownToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setProductsDropdownOpen(prev => !prev);
  };

  // Hover handlers for desktop
  const handleMouseEnter = () => {
    if (window.innerWidth > 768) {
      setIsHoveringProducts(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth > 768) {
      setIsHoveringProducts(false);
    }
  };

  /** Page load: auto scroll if #hash */
  useEffect(() => {
    const initialHash = window.location.hash;

    setTimeout(() => {
      if (initialHash === "#who-we-are" && aboutRef.current)
        scrollIntoViewWithOffset(aboutRef.current);
      else if (initialHash === "#service" && serviceRef.current)
        scrollIntoViewWithOffset(serviceRef.current);
      else if (initialHash === "#ourProducts" && productRef.current)
        scrollIntoViewWithOffset(productRef.current);
      else if (initialHash === "#contact" && contactRef.current)
        scrollIntoViewWithOffset(contactRef.current);
      else if (initialHash === "#home" && homeRef.current)
        scrollIntoViewWithOffset(homeRef.current);
    }, 200);
  }, []);

  /** Scroll spy */
  useEffect(() => {
    const handleScroll = () => {
      const offset = 140;
      const y = window.scrollY;

      const sections = [
        { name: "home", ref: homeRef },
        { name: "who-we-are", ref: aboutRef },
        { name: "service", ref: serviceRef },
        { name: "ourProducts", ref: productRef },
        { name: "contact", ref: contactRef },
      ];

      for (let i = 0; i < sections.length; i++) {
        const cur = sections[i].ref.current;
        const next = sections[i + 1]?.ref.current;

        if (cur) {
          const curTop = cur.offsetTop - offset;
          const nextTop = next ? next.offsetTop - offset : Infinity;

          if (y >= curTop && y < nextTop) {
            if (activeSection !== sections[i].name) {
              setActiveSection(sections[i].name);
              const titleMap = {
                home: "Home",
                "who-we-are": "About Us",
                service: "Services",
                ourProducts: "Products",
                contact: "Contact Us",
              };
              document.title = `Indec Interiors | ${titleMap[sections[i].name]}`;
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    setTimeout(handleScroll, 300);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isProductsDropdownOpen && !event.target.closest('.dropdown')) {
        setProductsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isProductsDropdownOpen]);

  // Determine if dropdown should be visible
  const shouldShowDropdown = window.innerWidth > 768 ? isHoveringProducts : isProductsDropdownOpen;

  return (
    <div className="container-fluid p-0">
      <div className="sticky-top">
        <header id="header" className="d-flex align-items-center">
          <div className="container d-flex justify-content-between align-items-center">

            {/* LOGO */}
            <div id="logo" style={{ cursor: "pointer" }} onClick={scrollToHome}>
              <h1><span className="logo-text">Indec</span></h1>
              <h4>Interiors</h4>
            </div>

            {/* NAV */}
            <nav className={`navbar ${isMobileNavOpen ? "navbar-mobile active" : ""}`}>
              <ul>
                <li>
                  <a className={`nav-link ${activeSection === "home" ? "active" : ""}`}
                     onClick={() => scrollTo(homeRef, "home", "Home")}>
                    What we do
                  </a>
                </li>

                <li>
                  <a className={`nav-link ${activeSection === "who-we-are" ? "active" : ""}`}
                     onClick={() => scrollTo(aboutRef, "who-we-are", "About Us")}>
                    Who we are
                  </a>
                </li>

                <li>
                  <a className={`nav-link ${activeSection === "service" ? "active" : ""}`}
                     onClick={() => scrollTo(serviceRef, "service", "Services")}>
                    Services
                  </a>
                </li>

                {/* PRODUCTS - With hover functionality */}
                <li 
                  className={`dropdown ${shouldShowDropdown ? "active" : ""}`}
                  ref={dropdownRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="products-button-wrapper">
                    <button
                      className="nav-link dropdown-toggle-btn"
                      onClick={handleProductsClick}
                    >
                      Products
                    </button>
                    <span 
                      className="dropdown-chevron"
                      onClick={handleDropdownToggle}
                    >
                      <i className={`bi ${shouldShowDropdown ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                    </span>
                  </div>

                  {shouldShowDropdown && (
                    <ul className="dropdown-menu">
                      {products.map((p, i) => (
                        <li key={i}>
                          <a 
                            href={p.path} 
                            onClick={(e) => handleProductLinkClick(e, p.path)}
                            className="dropdown-item"
                          >
                            {p.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                <li>
                  <a className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
                     onClick={() => scrollTo(contactRef, "contact", "Contact Us")}>
                    Contact
                  </a>
                </li>

                <li>
                  <a className="nav-link" href={indecbrouchure} download="indec_brouchure.pdf"
                     onClick={() => { setMobileNavOpen(false); setProductsDropdownOpen(false); }}>
                    Brochure
                  </a>
                </li>

                <li>
                  <a className="nav-link" href="/gallery"
                     onClick={() => { setMobileNavOpen(false); setProductsDropdownOpen(false); }}>
                    Gallery
                  </a>
                </li>
              </ul>

              <i
                className={`bi ${isMobileNavOpen ? "bi-x" : "bi-list"} mobile-nav-toggle`}
                onClick={() => setMobileNavOpen(prev => !prev)}
              />
            </nav>
          </div>
        </header>
      </div>

      {/* PAGE SECTIONS */}
      <div ref={homeRef} id="home"><Home /></div>
      <div ref={aboutRef} id="who-we-are"><About /></div>
      <div ref={serviceRef} id="service"><Service /></div>
      <div ref={productRef} id="ourProducts"><Products /></div>
      <div ref={contactRef} id="contact"><ContactUs /></div>

      <Footer />
    </div>
  );
};

export default Layout;
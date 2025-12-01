// src/components/Header.js
import React, { useState, useEffect } from "react";
import "./Header.css";
import indecbrouchure from "./Brochure/indec_brouchure.pdf";

const Header = ({ activeSection, scrollTo, scrollToHome: scrollToHomeProp, productRef }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoverDropdown, setHoverDropdown] = useState(false);
  const [width, setWidth] = useState(window.innerWidth); // FIX: reactive width

  // Update width on resize
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const products = [
    { label: "Mosquito Net Windows", path: "/products/mosquitonetwindows" },
    { label: "Mosquito Net Doors", path: "/products/mosquitonetdoors" },
    { label: "Curtains", path: "/products/curtains" },
    { label: "Blinds", path: "/products/blinds" },
    { label: "Vinyl Flooring", path: "/products/vinylflooring" },
    { label: "Wall Papers", path: "/products/wallpapers" },
  ];

  // fallback smooth scroll
  const internalScrollTo = (refOrId, sectionName) => {
    let el = null;
    if (!refOrId) return;

    if (typeof refOrId === "object" && refOrId.current) el = refOrId.current;
    else if (typeof refOrId === "string") el = document.getElementById(refOrId);

    if (el) {
      const offset = 90;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      const id = typeof refOrId === "string" ? refOrId : sectionName || "";
      if (id) window.location.href = `/#${id}`;
    }
  };

  // wrapper scroll
  const safeScrollTo = (refOrId, sectionName, title) => {
    setMobileOpen(false);
    setDropdownOpen(false);

    if (typeof scrollTo === "function") {
      try { scrollTo(refOrId, sectionName, title); return; } catch {}
    }
    internalScrollTo(refOrId, sectionName);
  };

  // scroll home
  const safeScrollToHome = (e) => {
    if (e) e.preventDefault();
    setMobileOpen(false);
    setDropdownOpen(false);

    if (typeof scrollToHomeProp === "function") {
      try { scrollToHomeProp(); return; } catch {}
    }

    const homeEl = document.getElementById("home");
    if (homeEl) {
      const offset = 90;
      const top = homeEl.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      if (window.location.pathname !== "/") window.location.href = "/";
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // navigate to product pages
  const goToProduct = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    setDropdownOpen(false);
    window.location.href = path;
  };

  const handleProductsClick = (e) => {
    e.preventDefault();
    const target = productRef || "ourProducts";
    safeScrollTo(target, "ourProducts", "Products");
  };

  // Desktop hover, mobile click
  const isDropdownVisible = width > 768 ? hoverDropdown : dropdownOpen;

  return (
    <header id="header" className="d-flex align-items-center">
      <div className="container d-flex justify-content-between align-items-center">

        {/* LOGO */}
        <div id="logo" style={{ cursor: "pointer" }}>
          <h1>
            <a href="/" onClick={safeScrollToHome}>Indec</a>
          </h1>
          <h4>Interiors</h4>
        </div>

        {/* NAVIGATION */}
        <nav className={`navbar ${mobileOpen ? "navbar-mobile" : ""}`}>
          <ul>
            <li>
              <a
                href="#home"
                className={activeSection === "home" ? "active" : ""}
                onClick={(e) => { e.preventDefault(); safeScrollTo("home", "home", "Home"); }}
              >
                What we do
              </a>
            </li>

            <li>
              <a
                href="#who-we-are"
                className={activeSection === "who-we-are" ? "active" : ""}
                onClick={(e) => { e.preventDefault(); safeScrollTo("who-we-are", "who-we-are", "About Us"); }}
              >
                Who we are
              </a>
            </li>

            <li>
              <a
                href="#service"
                className={activeSection === "service" ? "active" : ""}
                onClick={(e) => { e.preventDefault(); safeScrollTo("service", "service", "Services"); }}
              >
                Services
              </a>
            </li>

            {/* PRODUCTS DROPDOWN */}
            <li
              className={`dropdown ${isDropdownVisible ? "active" : ""}`}
              onMouseEnter={() => width > 768 && setHoverDropdown(true)}
              onMouseLeave={() => width > 768 && setHoverDropdown(false)}
            >
              <div className="products-button-wrapper">

                <button
                  type="button"
                  className={`nav-link dropdown-toggle-btn ${
                    activeSection === "ourProducts" ? "active" : ""
                  }`}
                  onClick={handleProductsClick}
                >
                  Products
                </button>

                <span
                  className="dropdown-chevron"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDropdownOpen((prev) => !prev);
                  }}
                >
                  <i className={`bi ${isDropdownVisible ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </span>
              </div>

              {/* SHOW DROPDOWN ONLY WHEN TRUE */}
              {isDropdownVisible && (
                <ul className="dropdown-menu">
                  {products.map((p, i) => (
                    <li key={i}>
                      <a href={p.path} onClick={(e) => goToProduct(e, p.path)} className="dropdown-item">
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a
                href="#contact"
                className={activeSection === "contact" ? "active" : ""}
                onClick={(e) => { e.preventDefault(); safeScrollTo("contact", "contact", "Contact Us"); }}
              >
                Contact
              </a>
            </li>

            <li><a href={indecbrouchure} download>Brochure</a></li>

            <li><a href="/gallery">Gallery</a></li>
          </ul>

          {/* MOBILE TOGGLE */}
          <i
            className={`bi mobile-nav-toggle ${mobileOpen ? "bi-x" : "bi-list"}`}
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setDropdownOpen(false);
            }}
          />
        </nav>
      </div>
    </header>
  );
};

export default Header;

import React, { useEffect, useState, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs from "./Products/Breadcrumbs";

import "./Productscard.css";

import productswindow from "../src/image/products-window.jpg";
import productsdoor from "../src/image/products-door.jpg";
import productscurtain from "../src/image/products-curtains.jpg";
import productsblinds from "../src/image/products-blinds.jpg";
import productsvinylflooring from "../src/image/products-vinylflooring.jpg";
import productswallpapers from "../src/image/products-wallpapers.jpg";

const Products = () => {
  const [products, setProducts] = useState([]);
  const trackRef = useRef(null);
  const location = useLocation();
  const isStandalonePage = location.pathname === "/products";

  useEffect(() => {
    const list = [
      {
        img: productswindow,
        title: "Mosquito Net Windows",
        link: "/products/mosquitonetwindows",
      },
      {
        img: productsdoor,
        title: "Mosquito Net Doors",
        link: "/products/mosquitonetdoors",
      },
      {
        img: productscurtain,
        title: "Curtains",
        link: "/products/curtains",
      },
      {
        img: productsblinds,
        title: "Blinds",
        link: "/products/blinds",
      },
      {
        img: productsvinylflooring,
        title: "Flooring Mat",
        link: "/products/vinylflooring",
      },
      {
        img: productswallpapers,
        title: "Wallpapers for Walls",
        link: "/products/wallpapers",
      },
    ];

    // Duplicate for wider carousel smooth scroll
    setProducts([...list, ...list]);
  }, []);

  // Drag scroll support
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const mouseDown = (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    };

    const mouseLeave = () => (isDown = false);
    const mouseUp = () => (isDown = false);

    const mouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.2;
      track.scrollLeft = scrollLeft - walk;
    };

    track.addEventListener("mousedown", mouseDown);
    track.addEventListener("mouseleave", mouseLeave);
    track.addEventListener("mouseup", mouseUp);
    track.addEventListener("mousemove", mouseMove);

    return () => {
      track.removeEventListener("mousedown", mouseDown);
      track.removeEventListener("mouseleave", mouseLeave);
      track.removeEventListener("mouseup", mouseUp);
      track.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return (
    <>
      {isStandalonePage && (
        <Helmet>
          <title>Products | Indec Interiors</title>
          <meta
            name="description"
            content="Discover premium home décor products including blinds, curtains, wallpapers, flooring, mosquito nets and more."
          />
          <meta name="keywords" content="curtains, blinds, wallpapers, flooring, mosquito nets" />
          <link rel="canonical" href="https://indecdecors.com/products" />
      {/*open Graph*/}
        <meta property="og:title" content="Products | Indec Interiors" />
          <meta
            property="og:description"
            content="Get in touch with Indec Interiors for design consultations and custom interior design services."
          />
          <meta property="og:type" content="website" />
        </Helmet>
      )}

      {isStandalonePage && <Header />}
      {isStandalonePage && <Breadcrumbs />}

      {/* Products Section */}
      <section className="products-section-wrapper">
        <div className="products-title-section">
          <h2 className="products-main-heading">Our Products</h2>

          <p className="products-description">
            We bring you a comprehensive range of high-quality solutions to enhance your living
            spaces. Whether you're upgrading windows with curtains, installing blinds, or keeping
            mosquitoes out, we have the perfect products for your home.
          </p>
        </div>

        <div className="products-carousel-container">
          <div className="products-carousel-track" ref={trackRef}>
            <div className="products-carousel-track-inner">
              {products.map((p, i) => (
                <div className="products-card" key={i}>
                  <img className="products-card-image" src={p.img} alt={p.title} />

                  <div className="products-card-info">
                    <h4 className="products-card-title">{p.title}</h4>

                    {/* The FIXED LINK */}
                    <Link to={p.link} className="products-card-more">
                      More Info
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="swipe-hint">
            <i className="bi bi-arrow-left-right"></i> Swipe to Explore
          </div>
        </div>
      </section>

      {isStandalonePage && <Footer />}
    </>
  );
};

export default Products;

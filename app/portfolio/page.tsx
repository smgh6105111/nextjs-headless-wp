"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Category = "all" | "app" | "product" | "branding" | "books";

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  category: Category;
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: "App 1",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/app-1.jpg",
    category: "app",
  },
  {
    id: 2,
    title: "Product 1",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/product-1.jpg",
    category: "product",
  },
  {
    id: 3,
    title: "Branding 1",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/branding-1.jpg",
    category: "branding",
  },
  {
    id: 4,
    title: "Books 1",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/books-1.jpg",
    category: "books",
  },
  {
    id: 5,
    title: "App 2",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/app-2.jpg",
    category: "app",
  },
  {
    id: 6,
    title: "Product 2",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/product-2.jpg",
    category: "product",
  },
  {
    id: 7,
    title: "Branding 2",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/branding-2.jpg",
    category: "branding",
  },
  {
    id: 8,
    title: "Books 2",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/books-2.jpg",
    category: "books",
  },
  {
    id: 9,
    title: "App 3",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/app-3.jpg",
    category: "app",
  },
  {
    id: 10,
    title: "Product 3",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/product-3.jpg",
    category: "product",
  },
  {
    id: 11,
    title: "Branding 3",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/branding-3.jpg",
    category: "branding",
  },
  {
    id: 12,
    title: "Books 3",
    description: "Lorem ipsum, dolor sit amet consectetur",
    imageSrc: "/img/portfolio/books-3.jpg",
    category: "books",
  },
];

const PortfolioSection = () => {
  const [filter, setFilter] = useState<Category>("all");

  // Lightbox State: tracks which image is currently opened in full screen
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const filteredItems =
    filter === "all"
      ? portfolioData
      : portfolioData.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="portfolio section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>
          Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex
          aliquid fuga eum quidem.
        </p>
      </div>

      <div className="container">
        {/* Filters */}
        <ul
          className="portfolio-filters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {(["all", "app", "product", "branding", "books"] as Category[]).map(
            (cat) => (
              <li
                key={cat}
                onClick={() => setFilter(cat)}
                className={filter === cat ? "filter-active" : ""}
                style={{ cursor: "pointer", textTransform: "capitalize" }}
              >
                {cat}
              </li>
            ),
          )}
        </ul>

        {/* Grid */}
        <div className="row gy-4" key={filter}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="col-lg-4 col-md-6 portfolio-item"
              data-aos="fade-up"
            >
              <div className="portfolio-content h-100">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  width={500}
                  height={350}
                  className="img-fluid"
                />
                <div className="portfolio-info">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>

                  {/* Zoom Button: Opens our custom Lightbox */}
                  <button
                    onClick={() => setActiveImage(item.imageSrc)}
                    className="preview-link"
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                    title="Zoom in"
                  >
                    <i className="bi bi-zoom-in"></i>
                  </button>

                  <Link
                    href="/portfolio-details"
                    title="More Details"
                    className="details-link"
                  >
                    <i className="bi bi-link-45deg"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- CUSTOM REACT LIGHTBOX MODAL --- */}
      {activeImage && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => setActiveImage(null)} // Click anywhere outside to close
        >
          {/* Close Button */}
          <button
            onClick={() => setActiveImage(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: "40px",
              cursor: "pointer",
              zIndex: 10000,
            }}
          >
            &times;
          </button>

          {/* Fullscreen Image Container */}
          <div
            style={{
              position: "relative",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage}
              alt="Fullscreen preview"
              width={1200}
              height={800}
              style={{
                objectFit: "contain",
                width: "100%",
                height: "auto",
                maxHeight: "90vh",
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;

"use client"; // Crucial because we are using a browser-based library (Typed.js)

import { useEffect } from "react";
import Image from "next/image";
import Typed from "typed.js";

const Banner = () => {
  useEffect(() => {
    // This initializes the typing effect once the component loads in the browser
    const typed = new Typed(".typed", {
      strings: ["Designer", "Developer", "Freelancer", "Photographer"],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    });

    // Cleanup: This stops the typing effect if the user leaves the page
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section id="hero" className="hero section dark-background">
      {/* We use Next.js Image for automatic optimization */}
      <Image
        src="/img/hero-bg.jpg" // Note the leading slash /
        alt="Hero Background"
        fill // This makes the image cover the whole section like a background
        priority // Tells Next.js to load this image immediately
        className="hero-bg-img"
        style={{ objectFit: "cover" }}
      />

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <h2>Smgh Company</h2>
        <p>
          I'm <span className="typed"></span>
        </p>
      </div>
    </section>
  );
};

export default Banner;

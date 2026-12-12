// "use client"; // Crucial because we are using a browser-based library (Typed.js)

// import { useEffect } from "react";
// import Image from "next/image";
// import Typed from "typed.js";

// const Banner = () => {
//   useEffect(() => {
//     // This initializes the typing effect once the component loads in the browser
//     const typed = new Typed(".typed", {
//       strings: ["Designer", "Developer", "Freelancer", "Photographer"],
//       typeSpeed: 50,
//       backSpeed: 50,
//       loop: true,
//     });

//     // Cleanup: This stops the typing effect if the user leaves the page
//     return () => {
//       typed.destroy();
//     };
//   }, []);

//   return (
//     <section id="hero" className="hero section dark-background">
//       {/* We use Next.js Image for automatic optimization */}
//       <Image
//         src="/img/hero-bg.jpg" // Note the leading slash /
//         alt="Hero Background"
//         fill // This makes the image cover the whole section like a background
//         priority // Tells Next.js to load this image immediately
//         className="hero-bg-img"
//         style={{ objectFit: "cover" }}
//       />

//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <h2>Smgh Company</h2>
//         <p>
//           I'm <span className="typed"></span>
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Banner;
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Typed from "typed.js";

interface BannerProps {
  data?: {
    banner_title?: string;
    banner_subtitle?: string;
    banner_image?: number | string;
  };
}

const DEFAULT_IMAGE = "/img/hero-bg.jpg";

const Banner = ({ data }: BannerProps) => {
  const [imageUrl, setImageUrl] = useState<string | null>(() => {
    // A URL can be used immediately. An ID must be looked up first.
    return typeof data?.banner_image === "string" && data.banner_image
      ? data.banner_image
      : null;
  });

  const [isLoading, setIsLoading] = useState(
    typeof data?.banner_image === "number",
  );

  useEffect(() => {
    const typed = new Typed(".typed", {
      strings: data?.banner_subtitle
        ? [data.banner_subtitle]
        : ["Designer", "Developer"],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    });

    return () => typed.destroy();
  }, [data?.banner_subtitle]);

  useEffect(() => {
    let cancelled = false;

    async function resolveImage() {
      const bannerImage = data?.banner_image;

      if (typeof bannerImage === "string" && bannerImage) {
        setImageUrl(bannerImage);
        setIsLoading(false);
        return;
      }

      if (typeof bannerImage !== "number") {
        setImageUrl(DEFAULT_IMAGE);
        setIsLoading(false);
        return;
      }

      setImageUrl(null);
      setIsLoading(true);

      try {
        const response = await fetch(
          `http://localhost:10010/wp-json/wp/v2/media/${bannerImage}`,
        );

        if (!response.ok) {
          throw new Error(`WordPress returned ${response.status}`);
        }

        const media = await response.json();

        if (!cancelled) {
          setImageUrl(media.source_url || DEFAULT_IMAGE);
        }
      } catch (error) {
        console.error("Failed to fetch banner image:", error);

        if (!cancelled) {
          setImageUrl(DEFAULT_IMAGE);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    resolveImage();

    return () => {
      cancelled = true;
    };
  }, [data?.banner_image]);

  return (
    <section
      id="hero"
      className="hero section dark-background relative overflow-hidden"
    >
      {/* 1. The Background Image */}
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={data?.banner_title || "Hero background"}
          fill
          priority
          className="hero-bg-img"
          style={{ objectFit: "cover" }}
          unoptimized
        />
      )}

      {/* 2. The BRAND LOADING OVERLAY (Using Tailwind) */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#111]">
          <h1 className="animate-pulse text-3xl md:text-5xl font-bold tracking-[0.2em] text-white/50">
            SMGH COMPANY
          </h1>
        </div>
      )}

      {/* 3. The Main Content */}
      <div
        className={`container z-20 relative transition-all duration-1000 ${
          isLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <h2 className="text-white">{data?.banner_title || "Default Title"}</h2>
        <p>
          I'm <span className="typed" />
        </p>
      </div>
    </section>
  );
};

export default Banner;

// "use client";
// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Typed from "typed.js";

// interface BannerProps {
//   data?: {
//     banner_title?: string;
//     banner_subtitle?: string;
//     banner_image?: number | string;
//   };
// }

// const Banner = ({ data }: BannerProps) => {
//   const [imageUrl, setImageUrl] = useState<string | null>(null); // Start as NULL
//   const [isLoaded, setIsLoaded] = useState(false); // Track if real image is ready

//   useEffect(() => {
//     const typed = new Typed(".typed", {
//       strings: data?.banner_subtitle
//         ? [data.banner_subtitle]
//         : ["Designer", "Developer"],
//       typeSpeed: 50,
//       backSpeed: 50,
//       loop: true,
//     });

//     return () => {
//       typed.destroy();
//     };
//   }, [data?.banner_subtitle]);

//   useEffect(() => {
//     async function fetchImageUrl() {
//       if (typeof data?.banner_image === "number") {
//         try {
//           const res = await fetch(
//             `http://localhost:10010/wp-json/wp/v2/media/${data.banner_image}`,
//           );
//           const media = await res.json();
//           if (media.source_url) {
//             setImageUrl(media.source_url);
//             setIsLoaded(true); // Mark as ready
//           }
//         } catch (err) {
//           console.error(err);
//         }
//       } else if (typeof data?.banner_image === "string") {
//         setImageUrl(data.banner_image);
//         setIsLoaded(true);
//       }
//     }
//     fetchImageUrl();
//   }, [data?.banner_image]);

//   return (
//     <section
//       id="hero"
//       className="hero section dark-background"
//       style={{ backgroundColor: "#000" }}
//     >
//       {/*
//          Only render the Image component once imageUrl is actually set.
//          This prevents the "placeholder flash".
//       */}
//       {imageUrl && (
//         <Image
//           src={imageUrl}
//           alt="Hero Background"
//           fill
//           priority
//           className={`hero-bg-img ${isLoaded ? "opacity-100" : "opacity-0"}`} // Fade in effect
//           style={{ objectFit: "cover", transition: "opacity 0.5s ease-in-out" }}
//           unoptimized
//         />
//       )}

//       <div className="container">{/* ... rest of your code ... */}</div>
//     </section>
//   );
// };
// export default Banner;
// "use client";

// import React, { JSX, useEffect, useState } from "react";
// import Image from "next/image";
// import Typed from "typed.js";

// interface BannerProps {
//   data?: {
//     banner_title?: string;
//     banner_subtitle?: string;
//     banner_image?: number | string;
//   };
// }

// const Banner = ({ data }: BannerProps): JSX.Element | null => {
//   const [imageUrl, setImageUrl] = useState<string | null>(null);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   // Handle Typing Animation
//   useEffect(() => {
//     if (!mounted) return;

//     const typingStrings = data?.banner_subtitle
//       ? [data.banner_subtitle]
//       : ["Designer", "Developer", "Freelancer", "Photographer", "3D Artist"];

//     const typed = new Typed(".typed", {
//       strings: typingStrings,
//       typeSpeed: 50,
//       backSpeed: 50,
//       loop: true,
//     });

//     return () => {
//       typed.destroy();
//     };
//   }, [data?.banner_subtitle, mounted]);

//   // Handle WordPress Image Fetching
//   useEffect(() => {
//     async function fetchImageUrl() {
//       if (typeof data?.banner_image === "number") {
//         try {
//           const res = await fetch(
//             `http://localhost:10010/wp-json/wp/v2/media/${data.banner_image}`,
//           );
//           if (res.ok) {
//             const media = await res.json();
//             if (media.source_url) {
//               setImageUrl(media.source_url);
//               setIsLoaded(true);
//               setIsLoading(false);
//             }
//           } else {
//             setIsLoading(false);
//           }
//         } catch (err) {
//           console.error(err);
//           setIsLoading(false);
//         }
//       } else if (
//         typeof data?.banner_image === "string" &&
//         data.banner_image !== ""
//       ) {
//         setImageUrl(data.banner_image);
//         setIsLoaded(true);
//         setIsLoading(false);
//       } else {
//         setIsLoading(false);
//       }
//     }
//     fetchImageUrl();
//   }, [data?.banner_image]);

//   if (!mounted) return null;

//   return (
//     <section
//       id="hero"
//       className="hero section"
//       style={{
//         backgroundColor: "#000",
//         position: "relative",
//         overflow: "hidden",
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//       }}
//     >
//       {/* 1. THE LOADING SPINNER */}
//       {isLoading && (
//         <div
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 10,
//             backgroundColor: "#000",
//           }}
//         >
//           <div className="spinner"></div>
//           <style jsx>{`
//             .spinner {
//               width: 40px;
//               height: 40px;
//               border: 3px solid rgba(255, 255, 255, 0.3);
//               border-radius: 50%;
//               border-top-color: #fff;
//               animation: spin 1s ease-in-out infinite;
//             }
//             @keyframes spin {
//               to {
//                 transform: rotate(360deg);
//               }
//             }
//           `}</style>
//         </div>
//       )}

//       {/* 2. THE IMAGE (Direct inline opacity to avoid white blur issues) */}
//       {imageUrl && (
//         <Image
//           src={imageUrl}
//           alt="Hero Background"
//           fill
//           preload
//           unoptimized
//           style={{
//             objectFit: "cover",
//             opacity: isLoaded ? 1 : 0.9, // Start semi-transparent until fully loaded
//             transition: "opacity 1.2s ease-in-out",
//           }}
//         />
//       )}

//       {/* 3. THE CONTENT */}
//       <div
//         className="container"
//         style={{
//           zIndex: 2,
//           color: "#fff",
//           transition: "opacity 1s ease-in",
//           opacity: isLoaded ? 1 : 0,
//         }}
//       >
//         <h1 style={{ fontSize: "3rem", fontWeight: 700 }}>
//           {data?.banner_title || "Welcome"}
//         </h1>
//         <p style={{ fontSize: "1.5rem" }}>
//           I'm <span className="typed"></span>
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Banner;

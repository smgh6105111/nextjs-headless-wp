// import React from "react";

// const Footer = () => {
//   return (
//     <div>
//       <footer id="footer" className="footer position-relative light-background">
//         <div className="container">
//           <div className="copyright text-center">
//             <p>
//               © <span>Copyright</span>{" "}
//               <strong className="px-1 sitename">iPortfolio</strong>{" "}
//               <span>All Rights Reserved</span>
//             </p>
//           </div>
//           <div className="credits text-center">
//             {/*
//             In React, we use Link for navigation.
//             Since these are external credits, we use standard <a> tags
//             but ensure they have target="_blank" for security.
//           */}
//             Designed by{" "}
//             <a
//               href="https://bootstrapmade.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               BootstrapMade
//             </a>
//             {" | "}
//             <a
//               href="https://bootstrapmade.com/tools/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               DevTools
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Footer;
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const Footer = () => {
  // 2. Initialize year as a static value or empty to match the server initially
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <footer className="footer">
        <div className="container">
          <p>© 2025 Placeholder</p>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="footer"
      className="footer position-relative light-background"
      style={{
        backgroundColor: "#f8f9fa",
        paddingTop: "60px",
        paddingBottom: "30px",
        maxWidth: "1200px",
        marginLeft: "200px",
      }}
    >
      <div className="container">
        <div className="row">
          {/* COLUMN 1: THE BRAND STORY */}
          <div className="col-lg-4 col-md-12 mb-4 mb-lg-0">
            <div className="footer-logo mb-3">
              <h3
                style={{ fontWeight: 700, color: "#333", marginBottom: "15px" }}
              >
                iPortfolio<span style={{ color: "#0563bb" }}>.</span>
              </h3>
            </div>
            <p
              style={{ color: "#666", lineHeight: "1.6", fontSize: "0.95rem" }}
            >
              Building seamless digital experiences by bridging the gap between
              modern design and robust headless architectures. Specializing in
              <strong> WordPress + Next.js</strong> ecosystems.
            </p>
            <div className="social-links mt-4">
              {/* Add your actual social links here */}
              <a
                href="https://github.com/smgh6105111/nextjs-headless-wp"
                className="me-3 text-dark"
                target="_blank"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="https://github.com/smgh6105111/nextjs-headless-wp"
                className="me-3 text-dark"
                target="_blank"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://github.com/smgh6105111/nextjs-headless-wp"
                className="text-dark"
                target="_blank"
              >
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <h4
              style={{ fontWeight: 700, color: "#333", marginBottom: "20px" }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li className="mb-2">
                <Link
                  href="/"
                  className="text-decoration-none text-muted hover-link"
                >
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/about"
                  className="text-decoration-none text-muted hover-link"
                >
                  About Me
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/services"
                  className="text-decoration-none text-muted hover-link"
                >
                  Services
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/portfolio"
                  className="text-decoration-none text-muted hover-link"
                >
                  Portfolio
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/contact"
                  className="text-decoration-none text-muted hover-link"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: CONTACT INFO */}
          <div className="col-lg-4 col-md-12 mb-4 mb-lg-0">
            <h4
              style={{ fontWeight: 700, color: "#333", marginBottom: "20px" }}
            >
              Get In Touch
            </h4>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              <i className="bi bi-geo-alt me-2"></i> Iran Tehran Hafte Tire OMID
              SABA
            </p>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              <i className="bi bi-envelope me-2"></i>{" "}
              <a
                href="mailto:hello@example.com"
                className="text-decoration-none text-muted"
              >
                smghsmgh6@gmail.com
              </a>
            </p>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              <i className="bi bi-telephone me-2"></i> +98 9143656344
            </p>
          </div>
        </div>

        {/* BOTTOM BAR: COPYRIGHT */}
        <div
          className="copyright text-center mt-5 pt-3"
          style={{ borderTop: "1px solid #eee" }}
        >
          <p style={{ color: "#888", fontSize: "0.85rem" }}>
            <span>© {new Date().getFullYear()} All Rights Reserved</span>
          </p>
          <div
            className="credits"
            style={{ fontSize: "0.75rem", color: "#aaa" }}
          >
            Designed with <span style={{ color: "#ff4d4d" }}>❤</span> by{" "}
            <a
              href="https://bootstrapmade.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted"
            >
              BootstrapMade:Changed By Me
            </a>
          </div>
        </div>
      </div>

      {/* Custom CSS for hover effects */}
      <style jsx>{`
        .hover-link {
          transition: color 0.3s ease;
        }
        .hover-link:hover {
          color: #0563bb !important;
        }
      `}</style>
    </footer>
  );
};

export default Footer;

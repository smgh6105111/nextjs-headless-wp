import React from "react";

const Footer = () => {
  return (
    <div>
      <footer id="footer" className="footer position-relative light-background">
        <div className="container">
          <div className="copyright text-center">
            <p>
              © <span>Copyright</span>{" "}
              <strong className="px-1 sitename">iPortfolio</strong>{" "}
              <span>All Rights Reserved</span>
            </p>
          </div>
          <div className="credits text-center">
            {/* 
            In React, we use Link for navigation. 
            Since these are external credits, we use standard <a> tags 
            but ensure they have target="_blank" for security.
          */}
            Designed by{" "}
            <a
              href="https://bootstrapmade.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              BootstrapMade
            </a>
            {" | "}
            <a
              href="https://bootstrapmade.com/tools/"
              target="_blank"
              rel="noopener noreferrer"
            >
              DevTools
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;

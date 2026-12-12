"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getAllPages } from "../lib/queries";

const Header = () => {
  // Add ": string" to the return type
  const isActive = (path: string): string => {
    const normalizedPathname = pathname.replace(/\/$/, "") || "/";
    const normalizedTarget = path.replace(/\/$/, "") || "/";
    return normalizedPathname === normalizedTarget ? "active" : "";
  };
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const pathname = usePathname();
  console.log("Current Pathname is:", pathname);

  const toggleMobileMenu = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  const closeMenu = () => {
    setIsMobileNavOpen(false);
  };

  // Helper function: returns "active" if the path matches
  const getActiveClass = (path: string) => (pathname === path ? "active" : "");

  return (
    <header
      id="header"
      className={`header dark-background d-flex flex-column ${
        isMobileNavOpen ? "header-show" : ""
      }`}
    >
      <i
        className={`header-toggle d-xl-none bi ${
          isMobileNavOpen ? "bi-x" : "bi-list"
        }`}
        onClick={toggleMobileMenu}
      ></i>

      <div className="profile-img">
        <Image
          src="/img/my-profile-img.jpg"
          alt="Profile"
          width={120}
          height={120}
          className="img-fluid rounded-circle"
          priority
        />
      </div>

      <Link
        href="/"
        className="logo d-flex align-items-center justify-content-center"
      >
        <h6 className="sitename">Smgh Company</h6>
      </Link>

      <div className="social-links text-center">
        <Link href="#">
          <i className="bi bi-twitter-x"></i>
        </Link>
        <Link href="#">
          <i className="bi bi-facebook"></i>
        </Link>
        <Link href="#">
          <i className="bi bi-instagram"></i>
        </Link>
        <Link href="#">
          <i className="bi bi-skype"></i>
        </Link>
        <Link href="#">
          <i className="bi bi-linkedin"></i>
        </Link>
      </div>

      <nav id="navmenu" className="navmenu">
        <ul>
          {/* NOTICE: The className is now on the <li>, NOT the Link */}
          <li className={isActive("/")}>
            <Link href="/" onClick={closeMenu}>
              <i className="bi bi-house navicon"></i>Home
            </Link>
          </li>

          <li className={isActive("/about")}>
            <Link href="/about" onClick={closeMenu}>
              <i className="bi bi-person navicon"></i> About
            </Link>
          </li>

          <li className={isActive("/resume")}>
            <Link href="/resume" onClick={closeMenu}>
              <i className="bi bi-file-earmark-text navicon"></i> Resume
            </Link>
          </li>

          <li className={isActive("/portfolio")}>
            <Link href="/portfolio" onClick={closeMenu}>
              <i className="bi bi-images navicon"></i> Portfolio
            </Link>
          </li>
          <li className={isActive("/blog")}>
            <Link href="/blog" onClick={closeMenu}>
              <i className="bi bi-images navicon"></i> Blog
            </Link>
          </li>

          <li className={isActive("/services")}>
            <Link href="/services" onClick={closeMenu}>
              <i className="bi bi-hdd-stack navicon"></i> Services
            </Link>
          </li>

          <li className={isActive("/testimonials")}>
            <Link href="/testimonials" onClick={closeMenu}>
              <i className="bi bi-hdd-stack navicon"></i> Testimonials
            </Link>
          </li>

          <li className={isActive("/contact")}>
            <Link href="/contact" onClick={closeMenu}>
              <i className="bi bi-envelope navicon"></i> Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname } from "next/navigation";
// import { WordPressPage } from "../lib/types"; // 1. Import the type

// // 2. Define the Props interface
// interface HeaderProps {
//   pages: WordPressPage[];
// }

// const Header = ({ pages }: HeaderProps) => {
//   // 3. Receive pages as prop
//   const pathname = usePathname();
//   const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

//   const toggleMobileMenu = () => setIsMobileNavOpen(!isMobileNavOpen);
//   const closeMenu = () => setIsMobileNavOpen(false);

//   const isActive = (path: string): string => {
//     const normalizedPathname = pathname.replace(/\/$/, "") || "/";
//     const normalizedTarget = path.replace(/\/$/, "") || "/";
//     return normalizedPathname === normalizedTarget ? "active" : "";
//   };

//   return (
//     <header
//       id="header"
//       className={`header dark-background d-flex flex-column ${
//         isMobileNavOpen ? "header-show" : ""
//       }`}
//     >
//       <i
//         className={`header-toggle d-xl-none bi ${
//           isMobileNavOpen ? "bi-x" : "bi-list"
//         }`}
//         onClick={toggleMobileMenu}
//       ></i>

//       <div className="profile-img">
//         <Image
//           src="/img/my-profile-img.jpg"
//           alt="Profile"
//           width={120}
//           height={120}
//           className="img-fluid rounded-circle"
//           priority
//         />
//       </div>

//       <Link
//         href="/"
//         className="logo d-flex align-items-center justify-content-center"
//       >
//         <h6 className="sitename">Smgh Company</h6>
//       </Link>

//       <div className="social-links text-center">
//         <Link href="#">
//           <i className="bi bi-twitter-x"></i>
//         </Link>
//         <Link href="#">
//           <i className="bi bi-facebook"></i>
//         </Link>
//         <Link href="#">
//           <i className="bi bi-instagram"></i>
//         </Link>
//         <Link href="#">
//           <i className="bi bi-linkedin"></i>
//         </Link>
//       </div>

//       <nav id="navmenu" className="navmenu">
//         <ul>
//           {pages.map((page) => {
//             const savedIcon = page.acf?.page_icon ?? "";
//             const iconName = savedIcon.startsWith("bi-")
//               ? savedIcon
//               : `bi-${savedIcon}`;

//             return (
//               <li key={page.id} className={isActive(page.link)}>
//                 <Link href={page.link} onClick={closeMenu}>
//                   <i
//                     className={`bi ${savedIcon ? iconName : "bi-circle"} navicon`}
//                     aria-hidden="true"
//                   />
//                   {page.title.rendered}
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

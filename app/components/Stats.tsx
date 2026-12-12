// "use client";

// import { useEffect, useState } from "react";

// // A helper component for each counter item
// const CounterItem = ({
//   end,
//   icon,
//   title,
//   subtitle,
// }: {
//   end: number;
//   icon: string;
//   title: string;
//   subtitle: string;
// }) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 1000; // 1 second animation
//     const increment = end / (duration / 16); // 16ms per frame

//     const timer = setInterval(() => {
//       start += increment;
//       if (start >= end) {
//         setCount(end);
//         clearInterval(timer);
//       } else {
//         setCount(Math.floor(start));
//       }
//     }, 16);

//     return () => clearInterval(timer);
//   }, [end]);

//   return (
//     <div className="stats-item">
//       <i className={icon}></i>
//       {/* className="purecounter" ensures your CSS styles (font size, margin, etc.) apply correctly! */}
//       <span className="purecounter">{count}</span>
//       <p>
//         <strong className="px-1">{title}</strong> <span>{subtitle}</span>
//       </p>
//     </div>
//   );
// };

// const Stats = () => {
//   return (
//     <section id="stats" className="stats section">
//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <div className="row gy-4">
//           <div className="col-lg-3 col-md-6">
//             <CounterItem
//               end={232}
//               icon="bi bi-emoji-smile"
//               title="Happy Clients"
//               subtitle="consequuntur quae"
//             />
//           </div>

//           <div className="col-lg-3 col-md-6">
//             <CounterItem
//               end={521}
//               icon="bi bi-journal-richtext"
//               title="Projects"
//               subtitle="adipisci atque cum quia aut"
//             />
//           </div>

//           <div className="col-lg-3 col-md-6">
//             <CounterItem
//               end={1453}
//               icon="bi bi-headset"
//               title="Hours Of Support"
//               subtitle="aut commodi quaerat"
//             />
//           </div>

//           <div className="col-lg-3 col-md-6">
//             <CounterItem
//               end={32}
//               icon="bi bi-people"
//               title="Hard Workers"
//               subtitle="rerum asperiores dolor"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Stats;
"use client";

import { useEffect, useState } from "react";

/**
 * 1. THE ANIMATED COUNTER COMPONENT
 * This handles the "ticking" number animation.
 */
const CounterItem = ({
  end,
  icon,
  title,
  subtitle,
}: {
  end: number;
  icon: string;
  title: string;
  subtitle: string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000; // How long the animation lasts (1 second)
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="stats-item d-flex align-items-center">
      {/* Render icon if it exists */}
      {icon && (
        <i
          className={icon}
          style={{ fontSize: "44px", marginRight: "20px" }}
        ></i>
      )}

      <div>
        <span
          className="purecounter"
          style={{ fontSize: "36px", fontWeight: 700, display: "block" }}
        >
          {count}
        </span>
        <p className="mb-0">
          {title && <strong className="px-1">{title}</strong>}
          {subtitle && <span> {subtitle}</span>}
        </p>
      </div>
    </div>
  );
};

/**
 * 2. THE MAIN STATS COMPONENT
 * This fetches the data and maps through the repeater.
 */
const Stats = ({ stats }: { stats?: any[] }) => {
  // This line is VERY important. It helps us debug.
  // Look at your Browser Console (F12) to see this output!
  console.log("DEBUG: Stats data from WordPress:", stats);

  if (!stats || stats.length === 0) {
    console.warn(
      "DEBUG: No stats found! Check if your ACF Repeater is actually sending data.",
    );
    return null;
  }

  return (
    <section id="stats" className="stats section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          {stats.map((item, index) => {
            // SMART MAPPING:
            // We check multiple possible names in case WordPress uses different labels.
            const number = Number(
              item.stat_number || item.number || item.stat_count || 0,
            );
            const icon = item.stat_icon || item.icon || "bi bi-emoji-smile";
            const title =
              item.stat_title || item.title || item.stat_label || "";
            const subtitle = item.stat_subtitle || item.subtitle || "";

            return (
              <div className="col-lg-3 col-md-6" key={index}>
                <CounterItem
                  end={number}
                  icon={icon}
                  title={title}
                  subtitle={subtitle}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;

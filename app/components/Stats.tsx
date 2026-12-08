"use client";

import { useEffect, useState } from "react";

// A helper component for each counter item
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
    const duration = 1000; // 1 second animation
    const increment = end / (duration / 16); // 16ms per frame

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
    <div className="stats-item">
      <i className={icon}></i>
      {/* className="purecounter" ensures your CSS styles (font size, margin, etc.) apply correctly! */}
      <span className="purecounter">{count}</span>
      <p>
        <strong className="px-1">{title}</strong> <span>{subtitle}</span>
      </p>
    </div>
  );
};

const Stats = () => {
  return (
    <section id="stats" className="stats section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          <div className="col-lg-3 col-md-6">
            <CounterItem
              end={232}
              icon="bi bi-emoji-smile"
              title="Happy Clients"
              subtitle="consequuntur quae"
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <CounterItem
              end={521}
              icon="bi bi-journal-richtext"
              title="Projects"
              subtitle="adipisci atque cum quia aut"
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <CounterItem
              end={1453}
              icon="bi bi-headset"
              title="Hours Of Support"
              subtitle="aut commodi quaerat"
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <CounterItem
              end={32}
              icon="bi bi-people"
              title="Hard Workers"
              subtitle="rerum asperiores dolor"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;

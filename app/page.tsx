// import React from "react";
// import Banner from "./components/Banner";
// import Stats from "./components/Stats";

// const page = () => {
//   return (
//     <div>
//       <Banner />
//       <Stats />
//     </div>
//   );
// };

// export default page;
// app/page.tsx
import React from "react";
import Banner from "./components/Banner";
import Stats from "./components/Stats";

async function getHomePageData() {
  try {
    const url = `${process.env.WORDPRESS_URL}/wp-json/wp/v2/pages?slug=home`;
    console.log("Attempting to fetch from:", url);

    const res = await fetch(url, { cache: "no-store" });

    console.log("Response Status:", res.status);

    if (!res.ok) {
      console.log("Fetch failed with status:", res.status);
      return null;
    }

    const pages = await res.json();
    console.log("Pages received from WP:", pages);

    return pages.length > 0 ? pages[0] : null;
  } catch (error) {
    console.error("Error fetching WordPress data:", error);
    return null;
  }
}

// THIS WAS THE MISSING PART:
export default async function HomePage() {
  const pageData = await getHomePageData();

  if (!pageData) {
    return (
      <div className="container mt-5 text-center">
        <h1>Connection Error</h1>
        <p>Could not connect to WordPress. Check your terminal logs.</p>
      </div>
    );
  }
  // console.log("ACF Data Check:", pageData.acf);
  return (
    <main>
      {/* Pass only clean primitives to avoid React rendering confusion */}
      <Banner
        data={{
          banner_title: pageData.acf?.banner_title,
          banner_subtitle: pageData.acf?.banner_subtitle,
          banner_image: pageData.acf?.banner_image,
        }}
      />
      <Stats stats={pageData.acf?.stats_list} />
    </main>
  );
}

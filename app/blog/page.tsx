// app/blog/page.tsx
import { getPosts } from "../lib/queries";
import Link from "next/link";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div
      className="main-content content-with-sidebar-space"
      style={{ padding: "40px" }}
    >
      <div className="container">
        <h1 className="mb-5 text-center">My WordPress Blog</h1>

        {posts.length === 0 ? (
          <p className="text-center">
            No posts found or could not connect to WordPress.
          </p>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {/* Note: row-cols-lg-4 makes the cards smaller (4 per row on large screens) */}
            {posts.map((post) => {
              const featuredImage =
                post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

              return (
                <div className="col" key={post.id}>
                  <div className="card h-100 shadow-sm border-0">
                    {/* Image Section */}
                    {featuredImage && (
                      <img
                        src={featuredImage}
                        className="card-img-top"
                        alt={post.title.rendered}
                        style={{ height: "160px", objectFit: "cover" }} // Slightly shorter height for smaller cards
                      />
                    )}

                    <div className="card-body d-flex flex-column">
                      {/* Title */}
                      <h6
                        className="card-title fw-bold"
                        dangerouslySetInnerHTML={{
                          __html: post.title.rendered,
                        }}
                      />

                      {/* Excerpt - using a small font for smaller cards */}
                      <div
                        className="card-text text-muted small mb-3"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                        dangerouslySetInnerHTML={{
                          __html: post.excerpt.rendered,
                        }}
                      />

                      {/* Spacer to push button to the bottom */}
                      <div className="mt-auto">
                        <Link
                          href={`/blog/${post.id}`}
                          className="btn btn-outline-primary btn-sm w-100"
                        >
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

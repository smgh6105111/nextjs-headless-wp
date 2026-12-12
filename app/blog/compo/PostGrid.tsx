import Link from "next/link";
import { Post } from "../../lib/types"; // Assuming this is where your Post type lives

export default function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      {posts.map((post) => {
        const featuredImage =
          post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
        return (
          <div className="col" key={post.id}>
            <div className="card h-100 shadow-sm border-0">
              {featuredImage && (
                <img
                  src={featuredImage}
                  className="card-img-top"
                  alt={post.title.rendered}
                  style={{ height: "160px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h6
                  className="card-title fw-bold"
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />
                <div
                  className="card-text text-muted small mb-3"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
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
  );
}

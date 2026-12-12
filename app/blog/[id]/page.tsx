import { getPostById, getPostNavigation } from "../../lib/queries";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  // 1. Fetch the navigation data (Prev / Next posts)
  const { prev, next } = await getPostNavigation(post.date, post.id);

  // 2. Prepare Metadata (Category & Formatted Date)
  const category = post._embedded?.["wp:term"]?.[0]?.term?.name || "General";
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="container my-5" style={{ maxWidth: "800px" }}>
      {/* Back Button */}
      <Link
        href="/blog"
        className="text-decoration-none  small d-inline-block mb-4"
      >
        &larr; Back to Blog
      </Link>

      {/* Header Section */}
      <header className="mb-5 text-center">
        <div
          className="text-uppercase text-primary fw-bold mb-2"
          style={{ letterSpacing: "2px", fontSize: "0.85rem" }}
        >
          {category}
        </div>

        <h1
          className="display-4 fw-bold mb-3"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />

        <div className="text-muted">
          <span>Published on {formattedDate}</span>
          <span className="mx-2">•</span>
          <span>By Admin</span>
        </div>
      </header>

      {/* Featured Image (With pro rounded corners and shadow) */}
      {post._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
        <img
          src={post._embedded["wp:featuredmedia"][0].source_url}
          alt={post.title.rendered}
          className="img-fluid rounded-4 shadow-lg mb-5 w-100"
          style={{ maxHeight: "450px", objectFit: "cover" }}
        />
      )}

      {/* Main Content */}
      <div
        className="post-content fs-5 lh-lg text-secondary"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />

      {/* --- INTEGRATED NAVIGATION SECTION (Prev / Next) --- */}
      <footer className="mt-5 pt-5 border-top">
        <div className="d-flex justify-content-between align-items-center">
          {/* Previous Post */}
          <div style={{ flex: 1 }}>
            {prev ? (
              <Link
                href={`/blog/${prev.id}`}
                className="text-decoration-none text-dark"
              >
                <div
                  className="small text-muted text-uppercase"
                  style={{ fontSize: "0.75rem" }}
                >
                  &larr; Previous Post
                </div>
                <div
                  className="fw-bold text-truncate"
                  style={{ maxWidth: "250px" }}
                  dangerouslySetInnerHTML={{ __html: prev.title.rendered }}
                />
              </Link>
            ) : (
              <span className="text-muted small">No previous post</span>
            )}
          </div>

          {/* Next Post */}
          <div className="text-end" style={{ flex: 1 }}>
            {next ? (
              <Link
                href={`/blog/${next.id}`}
                className="text-decoration-none text-dark"
              >
                <div
                  className="small text-muted text-uppercase"
                  style={{ fontSize: "0.75rem" }}
                >
                  Next Post &rarr;
                </div>
                <div
                  className="fw-bold text-truncate"
                  style={{ maxWidth: "250px", marginLeft: "auto" }}
                  dangerouslySetInnerHTML={{ __html: next.title.rendered }}
                />
              </Link>
            ) : (
              <span className="text-muted small">No next post</span>
            )}
          </div>
        </div>
      </footer>

      {/* Sticky / Floating "Scroll to Top" Button */}
      <a
        href="#"
        className="btn btn-primary shadow rounded-circle d-flex align-items-center justify-content-center"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          width: "50px",
          height: "50px",
          zIndex: 1000,
          fontSize: "20px",
        }}
        title="Go to top"
      >
        &uarr;
      </a>
    </article>
  );
}

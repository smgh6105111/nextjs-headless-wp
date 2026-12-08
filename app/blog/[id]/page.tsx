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

  // 1. Fetch the navigation data
  const { prev, next } = await getPostNavigation(post.date, post.id);

  return (
    <article className="container my-5" style={{ maxWidth: "800px" }}>
      <Link href="/blog" className="btn btn-link mb-4 btn-sm">
        &larr; Back to Blog
      </Link>

      <header className="mb-4">
        <h1
          className="display-4 fw-bold"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        <p className="text-muted">
          Published on: {new Date(post.date).toLocaleDateString()}
        </p>
      </header>

      {post._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
        <img
          src={post._embedded["wp:featuredmedia"][0].source_url}
          alt={post.title.rendered}
          className="img-fluid rounded mb-5 w-100"
          style={{ maxHeight: "450px", objectFit: "cover" }}
        />
      )}

      <div
        className="post-content fs-5 lh-lg"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />

      {/* --- INTEGRATED NAVIGATION SECTION (Matches your style) --- */}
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
                  Previous
                </div>
                <div
                  className="fw-bold text-truncate"
                  style={{ maxWidth: "250px" }}
                >
                  &larr; {prev.title.rendered}
                </div>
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
                  Next
                </div>
                <div
                  className="fw-bold text-truncate"
                  style={{ maxWidth: "250px", marginLeft: "auto" }}
                >
                  {next.title.rendered} &rarr;
                </div>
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

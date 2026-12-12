import { getPosts } from "../lib/queries";
import BlogSearch from "./compo/BlogSearch";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div
      className="main-content content-with-sidebar-space"
      style={{ padding: "40px" }}
    >
      <div className="container">
        <h1 className="mb-5 text-center">My WordPress Blog</h1>

        {/* Pass the server-fetched data to the Client Manager */}
        <BlogSearch posts={posts} />
      </div>
    </div>
  );
}

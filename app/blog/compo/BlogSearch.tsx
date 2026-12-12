"use client";
import { useState } from "react";
import { Post } from "../../lib/types";
import SearchInput from "./SearchInput";
import PostGrid from "./PostGrid";

export default function BlogSearch({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");

  // Filter posts based on title
  const filteredPosts = posts.filter((post) =>
    post.title.rendered.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <SearchInput onSearch={setQuery} />
      {filteredPosts.length > 0 ? (
        <PostGrid posts={filteredPosts} />
      ) : (
        <p className="text-center">No posts found matching your search.</p>
      )}
    </>
  );
}

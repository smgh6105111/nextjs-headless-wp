// // lib/queries.ts
// import { Post, WordPressPage } from "./types";

// // Grab the URL from the .env file, remove any trailing slash to prevent double slashes //
// const BASE_URL = (
//   process.env.WORDPRESS_URL || "http://localhost:10010"
// ).replace(/\/$/, "");

// export async function getPosts(): Promise<Post[]> {
//   try {
//     const response = await fetch(`${BASE_URL}/wp-json/wp/v2/posts?_embed`, {
//       next: { revalidate: 60 }, // ISR (Incremental Static Regeneration): refreshes every 60s
//     });

//     if (!response.ok) {
//       throw new Error(`Failed to fetch posts: ${response.statusText}`);
//     }

//     const data: Post[] = await response.json();
//     return data;
//   } catch (error) {
//     console.error("Error fetching posts:", error);
//     return [];
//   }
// }

// export async function getPostById(id: string): Promise<Post | null> {
//   try {
//     const response = await fetch(
//       `${BASE_URL}/wp-json/wp/v2/posts/${id}?_embed`,
//       {
//         next: { revalidate: 60 },
//       },
//     );

//     if (!response.ok) {
//       return null;
//     }

//     const data: Post = await response.json();
//     return data;
//   } catch (error) {
//     console.error("Error fetching post:", error);
//     return null;
//   }
// }

// export async function getPostNavigation(
//   currentPostDate: string,
//   currentId: number,
// ): Promise<{ prev: Post | null; next: Post | null }> {
//   try {
//     // We fetch 1 post that is older than the current date (Previous)
//     // and 1 post that is newer than the current date (Next).

//     // To get the "Previous" post: fetch posts where date < currentPostDate, sorted by date DESC, limit 1
//     const prevRes = await fetch(
//       `${BASE_URL}/wp-json/wp/v2/posts?_embed&before=${currentPostDate}&per_page=1`,
//       { next: { revalidate: 60 } },
//     );

//     // To get the "Next" post: fetch posts where date > currentPostDate, sorted by date ASC, limit 1
//     const nextRes = await fetch(
//       `${BASE_URL}/wp-json/wp/v2/posts?_embed&after=${currentPostDate}&per_page=1&orderby=date&order=asc`,
//       { next: { revalidate: 60 } },
//     );

//     const prevData: Post[] = await prevRes.json();
//     const nextData: Post[] = await nextRes.json();

//     return {
//       prev: prevData.length > 0 ? prevData[0] : null,
//       next: nextData.length > 0 ? nextData[0] : null,
//     };
//   } catch (error) {
//     console.error("Error fetching post navigation:", error);
//     return { prev: null, next: null };
//   }
// }

// export async function getAllPages(): Promise<WordPressPage[]> {
//   const response = await fetch(`${BASE_URL}/wp-json/wp/v2/pages?per_page=100`, {
//     next: {
//       revalidate: revalidateTime,
//     },
//   });

//   if (!response.ok) {
//     throw new Error(`Could not fetch WordPress pages: ${response.status}`);
//   }

//   return response.json();
// }
// lib/queries.ts
import { Post, WordPressPage } from "./types";

const BASE_URL = (
  process.env.WORDPRESS_URL || "http://localhost:10010"
).replace(/\/$/, "");

// 1. Define the missing constant
const revalidateTime = 60;

export async function getPosts(): Promise<Post[]> {
  try {
    const response = await fetch(`${BASE_URL}/wp-json/wp/v2/posts?_embed`, {
      next: { revalidate: revalidateTime },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.statusText}`);
    }

    const data: Post[] = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export async function getPostById(id: string): Promise<Post | null> {
  try {
    const response = await fetch(
      `${BASE_URL}/wp-json/wp/v2/posts/${id}?_embed`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!response.ok) {
      return null;
    }

    const data: Post = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching post:", error);
    return null;
  }
}

export async function getPostNavigation(
  currentPostDate: string,
  currentId: number,
): Promise<{ prev: Post | null; next: Post | null }> {
  try {
    // We fetch 1 post that is older than the current date (Previous)
    // and 1 post that is newer than the current date (Next).

    // To get the "Previous" post: fetch posts where date < currentPostDate, sorted by date DESC, limit 1
    const prevRes = await fetch(
      `${BASE_URL}/wp-json/wp/v2/posts?_embed&before=${currentPostDate}&per_page=1`,
      { next: { revalidate: 60 } },
    );

    // To get the "Next" post: fetch posts where date > currentPostDate, sorted by date ASC, limit 1
    const nextRes = await fetch(
      `${BASE_URL}/wp-json/wp/v2/posts?_embed&after=${currentPostDate}&per_page=1&orderby=date&order=asc`,
      { next: { revalidate: 60 } },
    );

    const prevData: Post[] = await prevRes.json();
    const nextData: Post[] = await nextRes.json();

    return {
      prev: prevData.length > 0 ? prevData[0] : null,
      next: nextData.length > 0 ? nextData[0] : null,
    };
  } catch (error) {
    console.error("Error fetching post navigation:", error);
    return { prev: null, next: null };
  }
}

export async function getAllPages(): Promise<WordPressPage[]> {
  const response = await fetch(`${BASE_URL}/wp-json/wp/v2/pages?per_page=100`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Could not fetch WordPress pages: ${response.status}`);
  }

  const pages: WordPressPage[] = await response.json();

  return pages.sort((a, b) => {
    // Put Home first
    if (a.slug === "home") return -1;
    if (b.slug === "home") return 1;

    // Sort the remaining pages alphabetically by title
    return a.title.rendered.localeCompare(b.title.rendered);
  });
}

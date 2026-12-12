// lib/types.ts

export interface Post {
  id: number;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  // Update this part below:
  _embedded?: {
    "wp:term"?: Array<{
      term: {
        name: string;
      };
    }>;
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text?: string;
    }>;
  };
}
export interface BannerACF {
  banner_title: string;
  banner_subtitle: string;
  banner_image: {
    url: string;
    alt?: string;
  };
}

export interface PageData {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  acf: BannerACF; // This is the bridge
}

export interface WordPressPage {
  id: number;
  slug: string;
  link: string;
  title: {
    rendered: string;
  };
  acf?: {
    page_icon?: string;
  };
}

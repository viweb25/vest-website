import { Metadata } from "next";
import { blogContent } from "@/data/blogContent";
import { notFound } from "next/navigation";
import BlogDetailsClient from "./BlogDetailsClient";
import { SITE_URL } from "@/data/sitemapData";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return Object.keys(blogContent).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogContent[params.slug];
  if (!post) return { title: "Article Not Found" };

  const cleanTitle = post.metaTitle
    .replace(/\s*[|–—-]\s*VEST Innovation(s)?\s*$/i, '')
    .trim();

  return {
    title: cleanTitle,
    description: post.metaDescription,
    keywords: post.tags,
    alternates: { canonical: `/blogs/${params.slug}` },
    openGraph: {
      title: `${cleanTitle} | VEST Innovations`,
      description: post.metaDescription,
      url: `${SITE_URL}/blogs/${params.slug}`,
      siteName: "VEST Innovations",
      type: "article",
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | VEST Innovations`,
      description: post.metaDescription,
      images: [post.coverImage],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogContent[params.slug];
  if (!post) return notFound();

  const keys = Object.keys(blogContent);
  const currentIndex = keys.indexOf(params.slug);
  const validIndex = currentIndex !== -1 ? currentIndex : 0;
  const nextIndex = (validIndex + 1) % keys.length;
  const nextSlug = keys[nextIndex];
  const nextPost = blogContent[nextSlug];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blogs" },
    { name: post.title, path: `/blogs/${params.slug}` },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.schemaHeadline || post.title,
    description: post.metaDescription,
    datePublished: post.isoDate,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "VEST Innovations",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blogs/${params.slug}`,
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, articleSchema]} />
      <BlogDetailsClient post={post} nextPost={nextPost} nextSlug={nextSlug} />
    </>
  );
}

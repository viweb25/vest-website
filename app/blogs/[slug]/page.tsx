import { Metadata } from "next";
import { blogContent } from "@/data/blogContent";
import { notFound } from "next/navigation";
import BlogDetailsClient from "./BlogDetailsClient";
import { SITE_URL } from "@/data/sitemapData";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/seo/JsonLd";
import { createPageMetadata, BRAND_NAME } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(blogContent).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogContent[params.slug];
  if (!post) return { title: "Article Not Found" };

  const cleanTitle = post.metaTitle
    .replace(/\s*[|–—-]\s*VEST Innovation(s)?\s*$/i, "")
    .trim();

  return createPageMetadata({
    title: cleanTitle,
    description: post.metaDescription,
    path: `/blogs/${params.slug}`,
    keywords: post.tags,
    type: "article",
    image: post.coverImage,
  });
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
    dateModified: post.isoDate,
    image: post.coverImage.startsWith("http")
      ? post.coverImage
      : `${SITE_URL}${encodeURI(post.coverImage)}`,
    author: {
      "@type": "Organization",
      name: post.author.includes("VEST") ? post.author : BRAND_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blogs/${params.slug}`,
  };

  const schemas: Array<Record<string, unknown>> = [breadcrumbSchema, articleSchema];
  if (post.faqs && post.faqs.length > 0) {
    schemas.push(buildFaqSchema(post.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <BlogDetailsClient post={post} nextPost={nextPost} nextSlug={nextSlug} />
    </>
  );
}

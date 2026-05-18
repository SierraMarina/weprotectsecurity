import { BlogPostContainer, BlogSidebar } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import type { LocaleOption } from "@/types";
import type { Config } from "@/payload-types";
import { getDocument, getCollection } from "@/utils/server";
import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import BackToBlogButton from "./BackToBlogButton";
import BlogSidebarFallback from "./BlogSidebarFallback";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const locale = (await getLocale()) as LocaleOption;
  const { slug } = await params;
  const tCommon = await getTranslations("common");
  const blogPost = (await getDocument(
    "blog-posts",
    "slug",
    slug,
    locale,
    2,
  )) as Config["collections"]["blog-posts"] | null;

  if (!blogPost) {
    const t = await getTranslations("blog");
    return {
      title: t("articleNotFound"),
      description: t("articleNotFoundDescription"),
    };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "https://weprotectsecurity.nl";
  const blogPostUrl =
    locale === "nl"
      ? `${baseUrl}/blog/${blogPost.slug}`
      : `${baseUrl}/${locale}/blog/${blogPost.slug}`;

  // Use meta fields if available, otherwise fallback to defaults
  const metaTitle =
    blogPost.meta?.title || `${blogPost.title} - We Protect Security`;
  const metaDescription =
    blogPost.meta?.description ||
    `Read more about ${blogPost.title?.toLowerCase()}`;

  // Use meta image if available, otherwise fallback to blog post image
  const ogImage =
    (blogPost.meta?.image &&
      typeof blogPost.meta.image === "object" &&
      "url" in blogPost.meta.image &&
      `${baseUrl}${blogPost.meta.image.url}`) ||
    (blogPost.image &&
      typeof blogPost.image === "object" &&
      "url" in blogPost.image &&
      `${baseUrl}${blogPost.image.url}`) ||
    undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: `${blogPost.category || "general"}, security, blog, tips, we protect security`,
    alternates: {
      canonical: blogPostUrl,
      languages: {
        nl: `${baseUrl}/blog/${blogPost.slug}`,
        en: `${baseUrl}/en/blog/${blogPost.slug}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: "article",
      publishedTime: blogPost.createdAt,
      authors: [tCommon("organizationName")],
      tags: [blogPost.category || "general", "security", "blog"],
      url: blogPostUrl,
      images: ogImage ? [{ url: ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: ogImage ? [ogImage] : [],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// Async component for sidebar data
async function BlogSidebarWrapper({ currentSlug }: { currentSlug: string }) {
  const locale = (await getLocale()) as LocaleOption;

  const allBlogPosts = await getCollection("blog-posts", locale, {
    sort: { field: "createdAt", direction: "desc" },
    depth: 1,
  });

  return <BlogSidebar allBlogPosts={allBlogPosts} currentSlug={currentSlug} />;
}

const BlogPostPage = async ({ params }: BlogPostPageProps) => {
  const locale = (await getLocale()) as LocaleOption;
  const { slug } = await params;
  const tCommon = await getTranslations("common");

  // Fetch the single blog post first for immediate page render
  const blogPost = (await getDocument(
    "blog-posts",
    "slug",
    slug,
    locale,
    2,
  )) as Config["collections"]["blog-posts"] | null;

  if (!blogPost) {
    redirect("/blog");
  }

  // Generate structured data for SEO
  const metaTitle = blogPost.meta?.title || blogPost.title;
  const metaDescription =
    blogPost.meta?.description ||
    `Read more about ${blogPost.title?.toLowerCase()}`;
  const structuredDataImage =
    (blogPost.meta?.image &&
      typeof blogPost.meta.image === "object" &&
      "url" in blogPost.meta.image &&
      `${process.env.NEXT_PUBLIC_SERVER_URL}${blogPost.meta.image.url}`) ||
    (blogPost.image &&
      typeof blogPost.image === "object" &&
      "url" in blogPost.image &&
      `${process.env.NEXT_PUBLIC_SERVER_URL}${blogPost.image.url}`) ||
    undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metaTitle,
    description: metaDescription,
    image: structuredDataImage,
    author: {
      "@type": "Organization",
      name: tCommon("organizationName"),
    },
    publisher: {
      "@type": "Organization",
      name: tCommon("organizationName"),
    },
    datePublished: blogPost.createdAt,
    dateModified: blogPost.createdAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `/blog/${blogPost.slug}`,
    },
    articleSection: blogPost.category || "general",
    keywords: `${blogPost.category || "general"}, security, blog, tips, we protect security`,
  };

  return (
    <PageWrapper pageLabel="blog" pageSlug={slug}>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <SubpageHeader title={blogPost.title || ""} />

      <main className="bg-gray-100 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-blue/3 rounded-full blur-3xl"></div>

        {/* Back to Blog Button */}
        <div className="container-large w-11/12 mx-auto pt-12 pb-4 relative z-10">
          <BackToBlogButton />
        </div>

        <div className="container-large w-11/12 mx-auto flex flex-col lg:flex-row gap-8 pb-20 relative z-10">
          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.1)] border border-[#bfc9d1]/50 overflow-hidden">
              <BlogPostContainer blogPost={blogPost} />
            </div>
          </div>

          {/* Sidebar with Suspense */}
          <div className="w-80 flex-shrink-0 mx-auto">
            <Suspense fallback={<BlogSidebarFallback />}>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.1)] border border-[#bfc9d1]/50 overflow-hidden">
                <BlogSidebarWrapper currentSlug={slug} />
              </div>
            </Suspense>
          </div>
        </div>
      </main>
    </PageWrapper>
  );
};

export default BlogPostPage;

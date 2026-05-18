import { Blog } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { LocaleOption } from "@/types";
import { getCollection } from "@/utils/server";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as LocaleOption;
  const t = await getTranslations("blog");
  const baseUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "https://weprotectsecurity.nl";
  const blogUrl =
    locale === "nl" ? `${baseUrl}/blog` : `${baseUrl}/${locale}/blog`;

  return {
    title: `${t("title")} - We Protect Security`,
    description: t("description"),
    keywords: "security, blog, tips, news, we protect security",
    alternates: {
      canonical: blogUrl,
      languages: {
        nl: `${baseUrl}/blog`,
        en: `${baseUrl}/en/blog`,
      },
    },
    openGraph: {
      title: `${t("title")} - We Protect Security`,
      description: t("description"),
      type: "website",
      locale: locale,
      url: blogUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${t("title")} - We Protect Security`,
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },
  };
}

const BlogPage = async () => {
  const locale = (await getLocale()) as LocaleOption;
  const tCommon = await getTranslations("common");
  const blogPosts = await getCollection("blog-posts", locale, {
    sort: { field: "createdAt", direction: "desc" },
    depth: 1,
  });

  // Generate structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "We Protect Security Blog",
    description:
      "Stay updated with the latest security tips, industry news, and company updates from We Protect Security.",
    url: "/blog",
    publisher: {
      "@type": "Organization",
      name: tCommon("organizationName"),
    },
    blogPost: blogPosts.map((post) => {
      const postMetaTitle = post.meta?.title || post.title;
      const postMetaDescription =
        post.meta?.description ||
        `Read more about ${post.title?.toLowerCase()}`;
      const postImage =
        (post.meta?.image &&
          typeof post.meta.image === "object" &&
          "url" in post.meta.image &&
          `${process.env.NEXT_PUBLIC_SERVER_URL}${post.meta.image.url}`) ||
        (post.image &&
          typeof post.image === "object" &&
          "url" in post.image &&
          `${process.env.NEXT_PUBLIC_SERVER_URL}${post.image.url}`) ||
        undefined;

      return {
        "@type": "BlogPosting",
        headline: postMetaTitle,
        description: postMetaDescription,
        image: postImage,
        datePublished: post.createdAt,
        dateModified: post.createdAt,
        author: {
          "@type": "Organization",
          name: tCommon("organizationName"),
        },
        articleSection: post.category || "general",
      };
    }),
  };

  const t = await getTranslations("blog");

  return (
    <PageWrapper pageLabel="blog">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <SubpageHeader title={t("title")} subtitle={t("description")} />

      <main>
        <Blog blogPosts={blogPosts} />
      </main>
    </PageWrapper>
  );
};

export default BlogPage;

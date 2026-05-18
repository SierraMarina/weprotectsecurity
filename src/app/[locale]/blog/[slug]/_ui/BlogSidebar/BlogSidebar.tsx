"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Config } from "@/payload-types";

type BlogSidebarProps = {
  allBlogPosts: Config["collections"]["blog-posts"][];
  currentSlug: string;
};

const BlogSidebar: React.FC<BlogSidebarProps> = ({
  allBlogPosts,
  currentSlug,
}) => {
  const t = useTranslations("blog");
  const common = useTranslations("common");

  // Filter out the current post and get the latest 3 posts
  const relatedPosts = allBlogPosts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, 3);

  return (
    <div className="bg-white rounded-3xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.1)] p-6 sticky top-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {t("moreArticles")}
        </h3>
        <p className="text-sm text-gray-600">{t("discoverMore")}</p>
      </div>

      {relatedPosts.length > 0 ? (
        <div className="space-y-4">
          {relatedPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block group hover:bg-gray-50 rounded-lg p-3 transition-colors duration-200"
            >
              <div className="flex gap-3">
                {/* Thumbnail */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#bfc9d1] to-[#bfc9d1]/80 rounded-lg flex-shrink-0 overflow-hidden">
                  {post.image &&
                  typeof post.image === "object" &&
                  "url" in post.image ? (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_SERVER_URL}${post.image.url}`}
                      alt={post.title || t("blogPostImage")}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                      {t("blogImage")}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm group-hover:text-[#2e344a] transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {post.minRead} {common("minRead")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-sm text-gray-500">{t("noPosts")}</p>
        </div>
      )}
    </div>
  );
};

export default BlogSidebar;

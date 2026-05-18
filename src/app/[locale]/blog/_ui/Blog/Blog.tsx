"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Config } from "@/payload-types";

type BlogProps = {
  blogPosts: Config["collections"]["blog-posts"][];
};

const Blog: React.FC<BlogProps> = ({ blogPosts }) => {
  const t = useTranslations("blog");
  const common = useTranslations("common");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Create categories array
  const categories = [
    { label: "All", value: "all" },
    { label: "General", value: "general" },
    { label: "Security Tips", value: "security-tips" },
    { label: "Industry News", value: "industry-news" },
    { label: "Company Updates", value: "company-updates" },
  ];

  // Filter blog posts based on active category
  const filteredBlogPosts =
    activeCategory === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="">
      {/* Content Section */}
      <section className="pt-16 pb-20 bg-gray-100 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-blue/3 rounded-full blur-3xl"></div>

        <div className="container-medium w-11/12 mx-auto relative z-10">
          {/* Category Tabs */}
          <div className="mb-12">
            <div className="flex justify-center">
              <div className="flex gap-2 flex-wrap justify-center bg-white p-1 rounded-2xl shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] border border-primary-gray/30">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setActiveCategory(category.value)}
                    className={`px-5 py-2.5 rounded-xl transition-all duration-300 font-semibold text-[14px] ${
                      activeCategory === category.value
                        ? "bg-primary-blue text-white shadow-[0px_2px_4px_0px_rgba(0,0,0,0.15)]"
                        : "text-gray-700 hover:text-primary-blue hover:bg-primary-gray/30"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Grid Mobile */}
          <div className="me:hidden">
            <div className="flex flex-col gap-6 xs:grid xs:grid-cols-2">
              {filteredBlogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer border border-primary-gray/30 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] hover:shadow-[0px_4px_16px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1"
                >
                  <Link href={`/blog/${post.slug}`} className="block h-full">
                    {/* Image */}
                    <div className="w-full h-48 bg-primary-gray/50 flex items-center justify-center overflow-hidden relative">
                      {post.image &&
                      typeof post.image === "object" &&
                      "url" in post.image ? (
                        <Image
                          src={`${process.env.NEXT_PUBLIC_SERVER_URL}${post.image.url}`}
                          alt={post.title || t("blogPostImage")}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-primary-blue text-[14px] font-medium">
                          {t("blogImage")}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col">
                      {/* Meta */}
                      <div className="flex items-center gap-2 text-[12px] text-gray-500 mb-3">
                        <span>
                          {new Date(post.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                        <span>•</span>
                        <span>
                          {post.minRead} {common("minRead")}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-semibold text-gray-900 text-[18px] group-hover:text-primary-blue transition-colors duration-300 line-clamp-2 flex-grow mb-3">
                        {post.title}
                      </h3>

                      {/* Read More Button */}
                      <div className="mt-auto">
                        <div className="inline-flex items-center gap-2 text-primary-blue hover:text-primary-blue/80 font-semibold text-[14px] group-hover:gap-3 transition-all duration-300">
                          {common("readMore")}
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Blog Grid Desktop */}
          <div className="hidden me:block">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBlogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer h-full border border-primary-gray/30 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] hover:shadow-[0px_4px_16px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1"
                >
                  <Link href={`/blog/${post.slug}`} className="block h-full">
                    {/* Image */}
                    <div className="w-full h-52 bg-primary-gray/50 flex items-center justify-center overflow-hidden relative">
                      {post.image &&
                      typeof post.image === "object" &&
                      "url" in post.image ? (
                        <Image
                          src={`${process.env.NEXT_PUBLIC_SERVER_URL}${post.image.url}`}
                          alt={post.title || t("blogPostImage")}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-primary-blue text-[14px] font-medium">
                          {t("blogImage")}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col min-h-[180px]">
                      {/* Meta */}
                      <div className="flex items-center gap-2 text-[12px] text-gray-500 mb-3">
                        <span>
                          {new Date(post.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                        <span>•</span>
                        <span>
                          {post.minRead} {common("minRead")}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-semibold text-gray-900 text-[18px] group-hover:text-primary-blue transition-colors duration-300 line-clamp-2 flex-grow mb-3">
                        {post.title}
                      </h3>

                      {/* Read More Button */}
                      <div className="mt-auto">
                        <div className="inline-flex items-center gap-2 text-primary-blue hover:text-primary-blue/80 font-semibold text-[14px] group-hover:gap-3 transition-all duration-300">
                          {common("readMore")}
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* No posts message */}
          {filteredBlogPosts.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-white rounded-2xl p-10 border border-primary-gray/30 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] max-w-md mx-auto">
                <div className="w-16 h-16 bg-primary-gray/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-primary-blue rounded-full animate-pulse"></div>
                </div>
                <p className="text-gray-600 text-medium font-medium">
                  {t("noPosts")}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;

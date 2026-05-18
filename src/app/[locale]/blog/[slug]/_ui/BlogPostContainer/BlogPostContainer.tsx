"use client";

import Image from "next/image";
import RichTextRenderer from "@/components/RichTextRenderer";
import { useTranslations } from "next-intl";
import type { Config } from "@/payload-types";
import type { RichText } from "@/types";

type BlogPostContainerProps = {
  blogPost: Config["collections"]["blog-posts"];
};

const BlogPostContainer: React.FC<BlogPostContainerProps> = ({ blogPost }) => {
  const common = useTranslations("common");

  return (
    <article className="bg-white rounded-3xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100">
      {/* Hero Image */}
      <div className="w-full h-64 lg:h-80 bg-gradient-to-br from-[#bfc9d1] to-[#bfc9d1]/80 flex items-center justify-center overflow-hidden">
        {blogPost.image &&
        typeof blogPost.image === "object" &&
        "url" in blogPost.image ? (
          <Image
            src={`${process.env.NEXT_PUBLIC_SERVER_URL}${blogPost.image.url}`}
            alt={blogPost.title || "Blog post image"}
            width={800}
            height={400}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-500 text-lg">Blog Image</div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8">
        {/* Meta information */}
        <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
          <span>
            {new Date(blogPost.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span>•</span>
          <span>
            {blogPost.minRead} {common("minRead")}
          </span>
        </div>

        {/* Title */}
        <h1 className="mb-6 font-bold text-2xl lg:text-3xl">
          {blogPost.title}
        </h1>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          {blogPost.content && (
            <RichTextRenderer
              className="text-mediumsmall"
              richText={blogPost.content as RichText}
            />
          )}
        </div>

        {/* Article Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>
              {common("publishedOn")}{" "}
              {new Date(blogPost.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPostContainer;

"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const BackToBlogButton = () => {
  const t = useTranslations("blog");
  const routes = useTranslations("routes");

  return (
    <div className="mb-8">
      <Link
        href={routes("blog.href")}
        className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-primary-gray/30 rounded-full text-primary-blue hover:bg-primary-gray/20 hover:scale-105 transition-all duration-300 text-[14px] font-semibold shadow-[0px_2px_4px_0px_rgba(0,0,0,0.08)]"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        {t("seeAllBlogs")}
      </Link>
    </div>
  );
};

export default BackToBlogButton;

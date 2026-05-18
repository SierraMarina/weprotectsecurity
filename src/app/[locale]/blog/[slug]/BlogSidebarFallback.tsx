import { getTranslations } from "next-intl/server";

export default async function BlogSidebarFallback() {
  const t = await getTranslations("blog");

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.1)] p-6 sticky top-8 border border-[#bfc9d1]/50">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-[#2e344a] rounded-full animate-pulse"></div>
          <h3 className="text-lg font-semibold text-gray-900">
            {t("moreArticles")}
          </h3>
        </div>
        <p className="text-sm text-gray-600">{t("discoverMore")}</p>
      </div>
      <div className="text-center py-8">
        <div className="inline-block">
          <div className="w-8 h-8 border-4 border-[#2e344a] border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm text-gray-600">Loading articles...</p>
        </div>
      </div>
    </div>
  );
}

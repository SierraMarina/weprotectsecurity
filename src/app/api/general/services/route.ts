import { DEFAULT_LOCALE } from "@/constants";
import config from "@/payload.config";
import { LocaleOption } from "@/types";
import { handleApiError } from "@/utils/server";
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";

export const GET = async (req: NextRequest) => {
  const locale = (req.nextUrl.searchParams.get("locale") ||
    DEFAULT_LOCALE) as LocaleOption;

  try {
    const payload = await getPayload({ config });

    const services = await payload.find({
      collection: "services",
      locale,
    });

    // ✅ Sort numerically by ID
    const sortedServices = services.docs.sort((a, b) => a.id - b.id);

    return NextResponse.json({ data: sortedServices }, { status: 200 });
  } catch (errorResponse) {
    return handleApiError(errorResponse, locale);
  }
};

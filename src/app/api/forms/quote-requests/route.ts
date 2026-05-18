import { DEFAULT_LOCALE } from "@/constants";
import config from "@/payload.config";
import { LocaleOption } from "@/types";
import { handleApiError } from "@/utils/errors";
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";

export const POST = async (req: NextRequest) => {
  const locale = (req.nextUrl.searchParams.get("locale") ||
    DEFAULT_LOCALE) as LocaleOption;

  try {
    const payload = await getPayload({ config });
    const formData = await req.formData();

    // Save the quote request submission
    const quoteResult = await payload.create({
      collection: "quote-requests",
      locale: locale,
      data: {
        ...Object.fromEntries(formData.entries()),
      },
    });

    // Success response
    return NextResponse.json({ data: quoteResult }, { status: 201 });
  } catch (errorResponse) {
    return handleApiError(errorResponse, locale);
  }
};

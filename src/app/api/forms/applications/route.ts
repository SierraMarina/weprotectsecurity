import { DEFAULT_LOCALE, APPLY_FILES } from "@/constants";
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
    const uploadedFiles: Record<string, number> = {};

    for (const field of APPLY_FILES) {
      const file = formData.get(field.name) as File | null;

      if (file) {
        try {
          const bytes = await file.arrayBuffer();
          const buffer = Buffer.from(bytes);

          const mediaResult = await payload.create({
            collection: "media",
            data: {
              alt: `Application ${field.name}`,
            },
            file: {
              data: buffer,
              mimetype: file.type,
              name: file.name,
              size: file.size,
            },
          });

          uploadedFiles[field.name] = mediaResult.id;
        } catch {
          return NextResponse.json({ status: 500 });
        }
      }
    }

    const applicationData: Record<string, string | number> = {};

    for (const [key, value] of formData.entries()) {
      if (!APPLY_FILES.map((file) => file.name).includes(key)) {
        applicationData[key] = value as string;
      }
    }

    Object.entries(uploadedFiles).forEach(([fieldName, fileId]) => {
      applicationData[fieldName] = fileId;
    });

    const applicationResult = await payload.create({
      collection: "applications",
      locale: locale,
      data: applicationData,
    });

    // Success response
    return NextResponse.json({ data: applicationResult }, { status: 201 });
  } catch (errorResponse) {
    return handleApiError(errorResponse, locale);
  }
};

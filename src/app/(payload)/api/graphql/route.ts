/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from "@payload-config";
import { GRAPHQL_POST } from "@payloadcms/next/routes";
import type { NextRequest } from "next/server";

export const POST = GRAPHQL_POST(config);

// Fix for Next.js 16 compatibility: OPTIONS handler without slug params
export const OPTIONS = async (
  request: NextRequest,
  context: { params: Promise<{}> },
) => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
};

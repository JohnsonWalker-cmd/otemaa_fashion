import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { styleUpload } from "@/lib/style-upload";

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith(styleUpload.folder)) {
          throw new Error("Invalid upload location.");
        }
        return {
          allowedContentTypes: styleUpload.allowedTypes,
          maximumSizeInBytes: styleUpload.maxBytes,
          addRandomSuffix: true,
          ttlDays: styleUpload.keepForDays,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

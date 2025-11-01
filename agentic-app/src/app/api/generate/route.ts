import { NextResponse } from "next/server";
import { generateBlogAssets } from "@/lib/generator";

export const runtime = "edge";

const validateRequest = (body: unknown) => {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid payload." } as const;
  }

  const { topic } = body as { topic?: unknown };
  if (!topic || typeof topic !== "string" || topic.trim().length < 3) {
    return { ok: false, error: "Topic must be at least 3 characters." } as const;
  }

  return { ok: true } as const;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateRequest(body);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const {
      topic,
      angle,
      audience,
      tone,
      keywords,
      callToAction,
      wordCount,
      persona,
      distributionChannels,
    } = body;

    const keywordsArray =
      typeof keywords === "string"
        ? keywords.split(/,|\n/).map((kw: string) => kw.trim())
        : Array.isArray(keywords)
        ? keywords
        : [];

    const payload = generateBlogAssets({
      topic,
      angle,
      audience,
      tone,
      callToAction,
      persona,
      wordCount: typeof wordCount === "number" ? wordCount : undefined,
      keywords: keywordsArray,
      distributionChannels: Array.isArray(distributionChannels)
        ? distributionChannels
        : undefined,
    });

    return NextResponse.json(payload);
  } catch (error) {
    console.error("Failed to generate blog assets", error);
    return NextResponse.json(
      { error: "Something went wrong creating the blog assets." },
      { status: 500 }
    );
  }
}

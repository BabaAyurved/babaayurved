import { catalog } from "@/lib/shopify";
export async function GET() {
  try {
    return Response.json(await catalog());
  } catch {
    return Response.json(
      { error: "The catalog could not be loaded." },
      { status: 502 },
    );
  }
}

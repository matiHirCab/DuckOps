import { duckDebugFlow } from "@/ai/flows/duckDebugFlow";
import {
  DebugAssistantResponseSchema,
  DebugRequestSchema,
} from "@/types/debugSession";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid debug request: body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = DebugRequestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid debug request.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (!process.env.GEMINI_API_KEY) {
    return Response.json(
      {
        error:
          "Missing GEMINI_API_KEY. Add it to .env.local and restart the dev server.",
      },
      { status: 500 },
    );
  }

  try {
    const result = await duckDebugFlow(parsed.data);
    const response = DebugAssistantResponseSchema.parse(result);

    return Response.json(response);
  } catch {
    return Response.json(
      {
        error:
          "DuckOps could not generate a debugging response. Check the server logs and Gemini configuration.",
      },
      { status: 502 },
    );
  }
}

"use server";

import { suggestOptimalRoute, SuggestOptimalRouteInput, SuggestOptimalRouteOutput } from "@/ai/flows/suggest-optimal-route";

export async function getOptimalRouteSuggestion(
  input: SuggestOptimalRouteInput
): Promise<{ data: SuggestOptimalRouteOutput | null; error: string | null }> {
  try {
    const result = await suggestOptimalRoute(input);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { data: null, error: `Failed to get suggestion: ${errorMessage}` };
  }
}

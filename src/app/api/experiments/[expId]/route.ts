import { NextRequest, NextResponse } from "next/server";
import { getExperimentById } from "@/server/services/experimentService";
import type { ApiResponse } from "@/types/api";
import type { PracticalData } from "@/types/experiment";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ expId: string }> }
) {
  const { expId } = await context.params;
  const experiment = getExperimentById(expId);

  if (!experiment) {
    const errorBody: ApiResponse<never> = {
      ok: false,
      error: {
        code: "EXPERIMENT_NOT_FOUND",
        message: `Experiment "${expId}" was not found.`,
      },
    };
    return NextResponse.json(errorBody, { status: 404 });
  }

  const body: ApiResponse<PracticalData> = {
    ok: true,
    data: experiment,
  };

  return NextResponse.json(body);
}

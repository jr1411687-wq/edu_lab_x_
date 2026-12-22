import { NextRequest, NextResponse } from "next/server";
import { getLabBySlug } from "@/server/services/labService";
import type { ApiResponse } from "@/types/api";
import type { LabWithBranch } from "@/types/lab";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ labSlug: string }> }
) {
  const { labSlug } = await context.params;
  const lab = getLabBySlug(labSlug);

  if (!lab) {
    const errorBody: ApiResponse<never> = {
      ok: false,
      error: {
        code: "LAB_NOT_FOUND",
        message: `Lab "${labSlug}" was not found.`,
      },
    };
    return NextResponse.json(errorBody, { status: 404 });
  }

  const body: ApiResponse<LabWithBranch> = {
    ok: true,
    data: lab,
  };

  return NextResponse.json(body);
}

import { NextRequest, NextResponse } from "next/server";
import { listExperiments } from "@/server/services/experimentService";
import type { ApiResponse } from "@/types/api";
import type { ExperimentSummary } from "@/types/experiment";

export async function GET(request: NextRequest) {
  const labSlug = request.nextUrl.searchParams.get("lab");
  const category = request.nextUrl.searchParams.get("category");
  const experiments = listExperiments({ labSlug, category });

  const body: ApiResponse<ExperimentSummary[]> = {
    ok: true,
    data: experiments,
    meta: { count: experiments.length },
  };

  return NextResponse.json(body);
}

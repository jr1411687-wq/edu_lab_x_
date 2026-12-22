import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types/api";

type HealthStatus = {
  status: "healthy";
  service: string;
  timestamp: string;
};

export async function GET() {
  const body: ApiResponse<HealthStatus> = {
    ok: true,
    data: {
      status: "healthy",
      service: "EduLabX API",
      timestamp: new Date().toISOString(),
    },
  };

  return NextResponse.json(body);
}

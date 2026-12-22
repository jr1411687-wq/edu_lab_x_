import { apiFetch } from "@/services/apiClient";
import type { ExperimentSummary, PracticalData } from "@/types/experiment";
import type { Branch, LabWithBranch } from "@/types/lab";

export function fetchBranches(slug?: string): Promise<Branch[]> {
  const params = slug ? `?slug=${encodeURIComponent(slug)}` : "";
  return apiFetch<Branch[]>(`/api/branches${params}`);
}

export function fetchLabs(filters?: {
  branch?: string;
  query?: string;
}): Promise<LabWithBranch[]> {
  const params = new URLSearchParams();
  if (filters?.branch) params.set("branch", filters.branch);
  if (filters?.query) params.set("q", filters.query);
  const qs = params.toString();
  return apiFetch<LabWithBranch[]>(`/api/labs${qs ? `?${qs}` : ""}`);
}

export function fetchLabBySlug(labSlug: string): Promise<LabWithBranch> {
  return apiFetch<LabWithBranch>(`/api/labs/${encodeURIComponent(labSlug)}`);
}

export function fetchExperiments(filters?: {
  labSlug?: string;
  category?: string;
}): Promise<ExperimentSummary[]> {
  const params = new URLSearchParams();
  if (filters?.labSlug) params.set("lab", filters.labSlug);
  if (filters?.category) params.set("category", filters.category);
  const qs = params.toString();
  return apiFetch<ExperimentSummary[]>(`/api/experiments${qs ? `?${qs}` : ""}`);
}

export function fetchExperimentById(expId: string): Promise<PracticalData> {
  return apiFetch<PracticalData>(
    `/api/experiments/${encodeURIComponent(expId)}`
  );
}

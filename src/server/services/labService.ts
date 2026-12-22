import {
  findAllBranches,
  findAllLabs,
  findBranchBySlug,
  findLabBySlug,
} from "@/server/repositories/labRepository";
import type { Branch, LabWithBranch } from "@/types/lab";

export function listBranches(slug?: string | null): Branch[] {
  if (slug) {
    const branch = findBranchBySlug(slug);
    return branch ? [branch] : [];
  }
  return findAllBranches();
}

export function getBranchBySlug(slug: string): Branch | undefined {
  return findBranchBySlug(slug);
}

export function listLabs(filters?: {
  branch?: string | null;
  query?: string | null;
}): LabWithBranch[] {
  let labs = findAllLabs();

  if (filters?.branch) {
    const normalizedBranch = filters.branch.trim().toLowerCase();
    labs = labs.filter(
      (lab) => lab.branchSlug.toLowerCase() === normalizedBranch
    );
  }

  if (filters?.query) {
    const normalizedQuery = filters.query.trim().toLowerCase();
    labs = labs.filter(
      (lab) =>
        lab.title.toLowerCase().includes(normalizedQuery) ||
        lab.branchName.toLowerCase().includes(normalizedQuery) ||
        lab.desc.toLowerCase().includes(normalizedQuery)
    );
  }

  return labs;
}

export function getLabBySlug(labSlug: string): LabWithBranch | undefined {
  return findLabBySlug(labSlug);
}

import { allBranches } from "@/data/labs";
import type { Branch, Lab, LabWithBranch } from "@/types/lab";

export function findAllBranches(): Branch[] {
  return allBranches;
}

export function findBranchBySlug(slug: string): Branch | undefined {
  return allBranches.find((branch) => branch.slug === slug);
}

export function findAllLabs(): LabWithBranch[] {
  return allBranches.flatMap((branch) =>
    branch.labs.map((lab) => ({
      ...lab,
      branchName: branch.title,
      branchSlug: branch.slug,
    }))
  );
}

export function findLabBySlug(labSlug: string): LabWithBranch | undefined {
  for (const branch of allBranches) {
    const lab: Lab | undefined = branch.labs.find((item) => item.slug === labSlug);
    if (lab) {
      return {
        ...lab,
        branchName: branch.title,
        branchSlug: branch.slug,
      };
    }
  }
  return undefined;
}

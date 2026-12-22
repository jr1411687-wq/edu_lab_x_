import {
  findAllPracticalEntries,
  findExperimentsByLabSlug,
  findPracticalById,
} from "@/server/repositories/experimentRepository";
import type { ExperimentSummary, PracticalData } from "@/types/experiment";

export function listExperiments(filters?: {
  labSlug?: string | null;
  category?: string | null;
}): ExperimentSummary[] {
  let items: ExperimentSummary[];

  if (filters?.labSlug) {
    items = findExperimentsByLabSlug(filters.labSlug);
  } else {
    items = findAllPracticalEntries().map(([id, data]) => ({
      id,
      title: data.title,
      aim: data.aim,
      category: data.category,
      printedNumber: data.printedNumber,
      hasSimulation: Boolean(data.simulation) || id.startsWith("mpmc-"),
    }));
  }

  if (filters?.category) {
    const normalizedCategory = filters.category.trim().toLowerCase();
    items = items.filter(
      (item) => item.category?.toLowerCase() === normalizedCategory
    );
  }

  return items;
}

export function getExperimentById(expId: string): PracticalData | undefined {
  return findPracticalById(expId);
}

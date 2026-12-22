import { practicalsData } from "@/data/experiments";
import { adcExperiments } from "@/data/experiments/adc";
import { mpmcExperiments } from "@/data/experiments/mpmc";
import { LAB_SLUGS } from "@/lib/constants";
import type { ExperimentSummary, PracticalData } from "@/types/experiment";

export function findAllPracticalEntries(): [string, PracticalData][] {
  return Object.entries(practicalsData);
}

export function findPracticalById(expId: string): PracticalData | undefined {
  return practicalsData[expId];
}

export function findExperimentsByLabSlug(labSlug: string): ExperimentSummary[] {
  if (labSlug === LAB_SLUGS.ADC) {
    return adcExperiments.map((exp) => ({
      id: exp.id,
      title: exp.title,
      aim: exp.aim,
      category: exp.category,
      printedNumber: exp.printedNumber,
      hasSimulation: Boolean(exp.simulation),
    }));
  }

  if (labSlug === LAB_SLUGS.MPMC) {
    return mpmcExperiments.map((exp) => ({
      id: exp.id,
      title: exp.title,
      aim: exp.description,
      category: exp.category,
      printedNumber: exp.printedNumber,
      hasSimulation: true,
    }));
  }

  return [];
}

export type PracticalDiagram = {
  src: string;
  title: string;
  caption?: string;
};

export type PracticalWorkingProcedure = {
  title: string;
  steps: string[];
  image?: PracticalDiagram;
};

export type PracticalProgramSection = {
  title: string;
  description?: string;
  rows: [string, string, string, string][];
};

export type PracticalData = {
  title: string;
  aim: string;
  theory: string;
  procedure?: string[] | null;
  workingProcedures?: PracticalWorkingProcedure[];
  procedureGroups?: { title: string; steps: string[] }[];
  precautions?: string[] | null;
  result?: string | null;
  apparatus?: string[] | null;
  diagrams?: PracticalDiagram[];
  waveforms?: PracticalDiagram[];
  category?: string;
  simulation?: string;
  printedNumber?: string;
  references?: { label: string; url: string }[];
  programSections?: PracticalProgramSection[];
};

export type ExperimentSummary = {
  id: string;
  title: string;
  aim: string;
  category?: string;
  printedNumber?: string;
  hasSimulation: boolean;
};

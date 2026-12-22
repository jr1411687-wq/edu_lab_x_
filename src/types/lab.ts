export type Lab = {
  slug: string;
  title: string;
  shortName?: string;
  semester?: number;
  desc: string;
  overview?: string;
  objectives?: string[];
  experiments?: string[];
  history?: string;
  image?: string;
};

export type Branch = {
  slug: string;
  title: string;
  labs: Lab[];
};

export type LabWithBranch = Lab & {
  branchName: string;
  branchSlug: string;
};

export type CampusBuilding = {
  id: string;
  name: string;
  description: string;
  position: [number, number];
  image: string;
  address: string;
  offices: string[];
};

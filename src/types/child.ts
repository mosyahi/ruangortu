export type Gender = "L" | "P";

export interface ChildProfile {
  id: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  gender: Gender;
  birthWeightKg?: number;
  birthHeightCm?: number;
  birthHeadCm?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChildProfileInput {
  name: string;
  birthDate: string;
  gender: Gender;
  birthWeightKg?: number;
  birthHeightCm?: number;
  birthHeadCm?: number;
  notes?: string;
}

export interface GrowthMeasurement {
  id: string;
  childId: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  heightCm?: number;
  headCm?: number;
  note?: string;
}

export interface ImmunizationRecord {
  done: boolean;
  date?: string;
  location?: string;
  kipiNote?: string;
}

export interface RuangOrtuStore {
  version: 1;
  activeChildId: string | null;
  children: ChildProfile[];
  growthRecords: GrowthMeasurement[];
  immunizations: Record<string, Record<string, ImmunizationRecord>>;
  milestones: Record<string, Record<string, boolean>>;
}

export interface RuangOrtuBackupFile {
  app: "RuangOrtu";
  version: 1;
  exportedAt: string;
  data: RuangOrtuStore;
}

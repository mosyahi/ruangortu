import type {
  ChildProfile,
  ChildProfileInput,
  Gender,
  RuangOrtuBackupFile,
  RuangOrtuStore,
} from "@/types/child";

export const STORE_KEY = "ruangortu:store:v1";
export const STORE_CHANGE_EVENT = "ruangortu:store-change";

export const EMPTY_STORE: RuangOrtuStore = {
  version: 1,
  activeChildId: null,
  children: [],
  growthRecords: [],
  immunizations: {},
  milestones: {},
};

export const EMPTY_STORE_RAW = JSON.stringify(EMPTY_STORE);

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `child_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function emitStoreChange(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
}

export function readStoreRaw(): string {
  if (!isBrowser()) return EMPTY_STORE_RAW;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ?? EMPTY_STORE_RAW;
  } catch {
    return EMPTY_STORE_RAW;
  }
}

function isValidGender(value: unknown): value is Gender {
  return value === "L" || value === "P";
}

function sanitizeNumber(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return undefined;
  }
  return Math.round(value * 100) / 100;
}

function sanitizeChild(raw: unknown): ChildProfile | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.id !== "string" ||
    !obj.id.trim() ||
    typeof obj.name !== "string" ||
    !obj.name.trim() ||
    typeof obj.birthDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(obj.birthDate) ||
    !isValidGender(obj.gender)
  ) {
    return null;
  }

  const nowIso = new Date().toISOString();
  return {
    id: obj.id.trim(),
    name: obj.name.trim(),
    birthDate: obj.birthDate,
    gender: obj.gender,
    birthWeightKg: sanitizeNumber(obj.birthWeightKg),
    birthHeightCm: sanitizeNumber(obj.birthHeightCm),
    birthHeadCm: sanitizeNumber(obj.birthHeadCm),
    notes: typeof obj.notes === "string" && obj.notes.trim() ? obj.notes.trim() : undefined,
    createdAt: typeof obj.createdAt === "string" ? obj.createdAt : nowIso,
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : nowIso,
  };
}

export function normalizeStore(raw: unknown): RuangOrtuStore {
  if (!raw || typeof raw !== "object") return EMPTY_STORE;
  const obj = raw as Record<string, unknown>;

  const children: ChildProfile[] = Array.isArray(obj.children)
    ? obj.children
        .map(sanitizeChild)
        .filter((item): item is ChildProfile => item !== null)
    : [];

  const validChildIds = new Set(children.map((c) => c.id));
  const rawActiveId =
    typeof obj.activeChildId === "string" ? obj.activeChildId : null;
  const activeChildId =
    rawActiveId && validChildIds.has(rawActiveId)
      ? rawActiveId
      : (children[0]?.id ?? null);

  const growthRecords = Array.isArray(obj.growthRecords)
    ? obj.growthRecords.filter(
        (rec): rec is RuangOrtuStore["growthRecords"][number] =>
          Boolean(
            rec &&
              typeof rec === "object" &&
              typeof (rec as { id?: unknown }).id === "string" &&
              typeof (rec as { childId?: unknown }).childId === "string" &&
              validChildIds.has((rec as { childId: string }).childId) &&
              typeof (rec as { date?: unknown }).date === "string" &&
              typeof (rec as { weightKg?: unknown }).weightKg === "number"
          )
      )
    : [];

  const immunizations =
    obj.immunizations && typeof obj.immunizations === "object"
      ? (obj.immunizations as RuangOrtuStore["immunizations"])
      : {};

  const milestones =
    obj.milestones && typeof obj.milestones === "object"
      ? (obj.milestones as RuangOrtuStore["milestones"])
      : {};

  return {
    version: 1,
    activeChildId,
    children,
    growthRecords,
    immunizations,
    milestones,
  };
}

export function parseStoreRaw(raw: string): RuangOrtuStore {
  if (!raw || raw === EMPTY_STORE_RAW) return EMPTY_STORE;
  try {
    return normalizeStore(JSON.parse(raw));
  } catch {
    return EMPTY_STORE;
  }
}

export function writeStore(store: RuangOrtuStore): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
    emitStoreChange();
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function readCurrentStore(): RuangOrtuStore {
  return parseStoreRaw(readStoreRaw());
}

export function addChildProfile(input: ChildProfileInput): ChildProfile {
  const store = readCurrentStore();
  const nowIso = new Date().toISOString();
  const child: ChildProfile = {
    id: generateId(),
    name: input.name.trim(),
    birthDate: input.birthDate,
    gender: input.gender,
    birthWeightKg: sanitizeNumber(input.birthWeightKg),
    birthHeightCm: sanitizeNumber(input.birthHeightCm),
    birthHeadCm: sanitizeNumber(input.birthHeadCm),
    notes: input.notes?.trim() ? input.notes.trim() : undefined,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const next: RuangOrtuStore = {
    ...store,
    activeChildId: child.id,
    children: [...store.children, child],
  };

  writeStore(next);
  return child;
}

export function updateChildProfile(
  childId: string,
  input: ChildProfileInput
): void {
  const store = readCurrentStore();
  const nowIso = new Date().toISOString();
  const children = store.children.map((child) =>
    child.id === childId
      ? {
          ...child,
          name: input.name.trim(),
          birthDate: input.birthDate,
          gender: input.gender,
          birthWeightKg: sanitizeNumber(input.birthWeightKg),
          birthHeightCm: sanitizeNumber(input.birthHeightCm),
          birthHeadCm: sanitizeNumber(input.birthHeadCm),
          notes: input.notes?.trim() ? input.notes.trim() : undefined,
          updatedAt: nowIso,
        }
      : child
  );

  writeStore({ ...store, children });
}

export function deleteChildProfile(childId: string): void {
  const store = readCurrentStore();
  const remaining = store.children.filter((c) => c.id !== childId);
  const nextActiveId =
    store.activeChildId === childId
      ? (remaining[0]?.id ?? null)
      : store.activeChildId;

  const nextImmunizations = { ...store.immunizations };
  delete nextImmunizations[childId];
  const nextMilestones = { ...store.milestones };
  delete nextMilestones[childId];

  writeStore({
    ...store,
    activeChildId: nextActiveId,
    children: remaining,
    growthRecords: store.growthRecords.filter((r) => r.childId !== childId),
    immunizations: nextImmunizations,
    milestones: nextMilestones,
  });
}

export function setActiveChildId(childId: string): void {
  const store = readCurrentStore();
  if (!store.children.some((c) => c.id === childId)) return;
  writeStore({ ...store, activeChildId: childId });
}

function monthsAgoIso(monthsAgo: number, extraDays = 0): string {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  d.setDate(d.getDate() - extraDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function seedDemoProfiles(): void {
  const nowIso = new Date().toISOString();
  const arka: ChildProfile = {
    id: "demo-arka",
    name: "Arka",
    birthDate: monthsAgoIso(10, 12),
    gender: "L",
    birthWeightKg: 3.2,
    birthHeightCm: 49,
    birthHeadCm: 34,
    notes: "Contoh profil bayi fase MPASI 9–11 bulan",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const nadia: ChildProfile = {
    id: "demo-nadia",
    name: "Nadia",
    birthDate: monthsAgoIso(28, 5),
    gender: "P",
    birthWeightKg: 3.0,
    birthHeightCm: 48,
    birthHeadCm: 33.5,
    notes: "Contoh profil balita aktif usia 2 tahun+",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  writeStore({
    version: 1,
    activeChildId: arka.id,
    children: [arka, nadia],
    growthRecords: [],
    immunizations: {},
    milestones: {},
  });
}

export function exportStoreToJson(): string {
  const backup: RuangOrtuBackupFile = {
    app: "RuangOrtu",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: readCurrentStore(),
  };
  return JSON.stringify(backup, null, 2);
}

export function importStoreFromJson(
  rawText: string
): { ok: true; childCount: number } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "Format file JSON tidak dikenali." };
    }

    const obj = parsed as Record<string, unknown>;
    const payload =
      obj.app === "RuangOrtu" && obj.data && typeof obj.data === "object"
        ? obj.data
        : obj;

    if (!Array.isArray((payload as { children?: unknown }).children)) {
      return {
        ok: false,
        error: "File ini bukan backup RuangOrtu yang valid.",
      };
    }

    const normalized = normalizeStore(payload);
    writeStore(normalized);
    return { ok: true, childCount: normalized.children.length };
  } catch {
    return {
      ok: false,
      error: "File gagal dibaca. Pastikan memilih file .json hasil export RuangOrtu.",
    };
  }
}

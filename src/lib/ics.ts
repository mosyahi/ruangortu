import { parseIsoDate } from "@/lib/age";
import type { VaccineScheduleItem } from "@/data/immunizations";

export function addMonthsToIso(birthDateIso: string, months: number): string {
  const base = parseIsoDate(birthDateIso);
  if (!base) return birthDateIso;
  const target = new Date(
    base.getFullYear(),
    base.getMonth() + months,
    base.getDate()
  );
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, "0");
  const d = String(target.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatIcsDate(isoDate: string): string {
  return isoDate.replace(/-/g, "");
}

function nextDayIso(isoDate: string): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return isoDate;
  const next = new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate() + 1
  );
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, "0");
  const d = String(next.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatUtcStamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  const ss = String(date.getUTCSeconds()).padStart(2, "0");
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

export function buildVaccineIcs(params: {
  childName: string;
  birthDateIso: string;
  vaccines: VaccineScheduleItem[];
}): string {
  const stamp = formatUtcStamp(new Date());
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RuangOrtu//Jadwal Imunisasi Indonesia//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(`Imunisasi ${params.childName} — RuangOrtu`)}`,
  ];

  for (const vaccine of params.vaccines) {
    const dueIso = addMonthsToIso(params.birthDateIso, vaccine.recommendedMonth);
    const endIso = nextDayIso(dueIso);
    const programLabel =
      vaccine.program === "pemerintah"
        ? "Gratis Program Pemerintah (Posyandu/Puskesmas)"
        : "Rekomendasi Tambahan IDAI (Klinik/RS)";
    const description = [
      `Anjuran: ${vaccine.ageLabel}`,
      `Program: ${programLabel}`,
      `Melindungi dari: ${vaccine.protectsAgainst}`,
      `Catatan: Pengingat ini dibuat dari RuangOrtu. Bawa Buku KIA saat kunjungan.`,
    ].join("\n");

    lines.push(
      "BEGIN:VEVENT",
      `UID:ruangortu-${vaccine.id}-${formatIcsDate(dueIso)}@ruangortu.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${formatIcsDate(dueIso)}`,
      `DTEND;VALUE=DATE:${formatIcsDate(endIso)}`,
      `SUMMARY:${escapeIcsText(`Imunisasi ${params.childName}: ${vaccine.shortName}`)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      "BEGIN:VALARM",
      "TRIGGER:-P3D",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcsText(`3 hari lagi jadwal imunisasi ${vaccine.shortName} untuk ${params.childName}`)}`,
      "END:VALARM",
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}

export function downloadIcsFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

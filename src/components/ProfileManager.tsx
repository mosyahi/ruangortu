"use client";

import Link from "next/link";
import { useState } from "react";
import { FamilyHeartScene } from "@/components/AnimatedScenes";
import { BackupControls } from "@/components/BackupControls";
import { ChildProfileForm } from "@/components/ChildProfileForm";
import { EditIcon, PlusIcon, TrashIcon } from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { calculateChildAge, formatDateId } from "@/lib/age";
import {
  addChildProfile,
  deleteChildProfile,
  seedDemoProfiles,
  setActiveChildId,
  updateChildProfile,
} from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";
import type { ChildProfileInput } from "@/types/child";

export function ProfileManager() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const editingChild =
    store.children.find((child) => child.id === editingId) ?? null;

  function handleAdd(input: ChildProfileInput) {
    addChildProfile(input);
    setShowAddForm(false);
  }

  function handleUpdate(input: ChildProfileInput) {
    if (!editingId) return;
    updateChildProfile(editingId, input);
    setEditingId(null);
  }

  function handleDelete(childId: string) {
    deleteChildProfile(childId);
    setConfirmDeleteId(null);
    if (editingId === childId) setEditingId(null);
  }

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Title with Animated Family Scene */}
      <div className="rounded-[2rem] border-2 border-[#f2dfd1] bg-gradient-to-br from-[#ffefe5] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#f2d8c8] bg-white px-3 py-0.5 text-xs font-extrabold text-[#d4623e]">
              Keluarga &amp; Privasi Lokal
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620]">
              Profil Anak &amp; Backup Data
            </h1>
            <p className="max-w-xl text-sm text-[#6d5950]">
              Kelola satu atau beberapa profil anak. Profil yang dipilih aktif
              akan digunakan di Dashboard, KMS, Imunisasi, dan Milestone.
            </p>

            {hydrated && store.children.length > 0 && !showAddForm && !editingChild && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setShowAddForm(true);
                  }}
                  className="ro-btn-primary inline-flex w-fit cursor-pointer items-center gap-1.5 px-4 py-2 text-sm font-extrabold"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Tambah Anak</span>
                </button>
              </div>
            )}
          </div>

          <FamilyHeartScene className="h-28 w-28 sm:h-32 sm:w-32" />
        </div>
      </div>

      {/* Loading skeleton before hydration */}
      {!hydrated ? (
        <div className="h-44 rounded-xl border border-[#e5e3dc] bg-white" />
      ) : (
        <>
          {/* Add or Edit Form */}
          {(showAddForm || editingChild || store.children.length === 0) && (
            <section className="ro-card p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-stone-900">
                    {editingChild
                      ? `Edit Profil ${editingChild.name}`
                      : store.children.length === 0
                        ? "Buat Profil Anak Pertama"
                        : "Tambah Profil Anak"}
                  </h2>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Cukup isi nama panggilan, tanggal lahir, dan jenis kelamin
                    untuk mulai menggunakan RuangOrtu.
                  </p>
                </div>

                {store.children.length === 0 && (
                  <button
                    type="button"
                    onClick={() => seedDemoProfiles()}
                    className="cursor-pointer rounded-lg border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-900"
                  >
                    Isi Contoh Profil
                  </button>
                )}
              </div>

              <ChildProfileForm
                key={editingChild ? editingChild.id : "new-child"}
                initial={editingChild}
                submitLabel={
                  editingChild ? "Simpan Perubahan" : "Simpan Profil Anak"
                }
                onSubmit={editingChild ? handleUpdate : handleAdd}
                onCancel={
                  store.children.length > 0
                    ? () => {
                        setShowAddForm(false);
                        setEditingId(null);
                      }
                    : undefined
                }
              />
            </section>
          )}

          {/* Profile List */}
          {store.children.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-stone-900">
                  Daftar Profil Anak ({store.children.length})
                </h2>
                <Link
                  href="/"
                  className="text-xs font-medium text-[#b85637] hover:underline"
                >
                  Lihat Dashboard →
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {store.children.map((child) => {
                  const isActive = activeChild?.id === child.id;
                  const age = calculateChildAge(child.birthDate);
                  const birthParts: string[] = [];
                  if (child.birthWeightKg)
                    birthParts.push(`BB lahir ${child.birthWeightKg} kg`);
                  if (child.birthHeightCm)
                    birthParts.push(`PB ${child.birthHeightCm} cm`);
                  if (child.birthHeadCm)
                    birthParts.push(`LK ${child.birthHeadCm} cm`);

                  return (
                    <article
                      key={child.id}
                      className={`rounded-xl border bg-white p-5 transition-colors ${
                        isActive
                          ? "border-[#b85637]"
                          : "border-[#e5e3dc] hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold text-stone-900">
                              {child.name}
                            </h3>
                            <span className="rounded bg-[#f3f1ea] px-2 py-0.5 text-xs text-stone-600">
                              {child.gender === "L" ? "Laki-laki" : "Perempuan"}
                            </span>
                            {isActive && (
                              <span className="rounded bg-[#fdf3ef] px-2 py-0.5 text-xs font-medium text-[#b85637]">
                                Aktif
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-stone-700">
                            Usia: {age.label}
                          </p>
                          <p className="text-xs text-stone-500">
                            Lahir {formatDateId(child.birthDate)}
                            {birthParts.length > 0
                              ? ` · ${birthParts.join(" · ")}`
                              : ""}
                          </p>
                          {child.notes && (
                            <p className="pt-1 text-xs text-stone-500">
                              Catatan: {child.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f0eee8] pt-3">
                        {isActive ? (
                          <span className="text-xs font-medium text-[#b85637]">
                            Sedang digunakan
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveChildId(child.id)}
                            className="cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1 text-xs font-medium text-stone-800 transition-colors hover:border-[#b85637] hover:text-[#b85637]"
                          >
                            Jadikan Aktif
                          </button>
                        )}

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setShowAddForm(false);
                              setConfirmDeleteId(null);
                              setEditingId(child.id);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#e5e3dc] bg-white px-2.5 py-1 text-xs text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900"
                          >
                            <EditIcon className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          {confirmDeleteId === child.id ? (
                            <button
                              type="button"
                              onClick={() => handleDelete(child.id)}
                              className="cursor-pointer rounded-md bg-[#b42318] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#912018]"
                            >
                              Konfirmasi Hapus
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(child.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#e5e3dc] bg-white px-2.5 py-1 text-xs text-stone-600 transition-colors hover:border-[#f3d1ce] hover:text-[#b42318]"
                            >
                              <TrashIcon className="h-3.5 w-3.5" />
                              <span>Hapus</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      {/* Backup & Restore */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-stone-900">
          Backup &amp; Pulihkan Data
        </h2>
        <BackupControls hasData={store.children.length > 0} />
      </section>

      <MedicalDisclaimer compact />
    </main>
  );
}

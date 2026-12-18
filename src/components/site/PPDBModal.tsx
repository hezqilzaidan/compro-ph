"use client";

import { useState } from "react";
import { CheckCircle2, Send, X } from "lucide-react";
import { schoolInfo, waLink } from "@/data/schoolData";
import { useModalBehavior } from "./useModalBehavior";

export type PPDBPurpose = "info" | "kunjungan";

interface PPDBModalProps {
  open: boolean;
  purpose: PPDBPurpose;
  onClose: () => void;
}

const programOptions = [
  { label: "Playgroup", age: "Usia 3 – 4 Th", value: "Playgroup (Usia 3 – 4 Tahun)" },
  { label: "TK A", age: "Usia 4 – 5 Th", value: "TK A (Usia 4 – 5 Tahun)" },
  { label: "TK B", age: "Usia 5 – 6 Th", value: "TK B (Usia 5 – 6 Tahun)" },
] as const;

const inputClass =
  "w-full rounded-[10px] border bg-surface px-4 py-3 text-sm text-obsidian outline-none transition-colors " +
  "placeholder:text-muted/60 focus:border-sky focus:ring-2 focus:ring-sky/20";

const labelClass = "mb-1.5 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-muted";

interface FormErrors {
  parentName?: string;
  childName?: string;
  childAge?: string;
  phone?: string;
}

function validate(
  parentName: string,
  childName: string,
  childAge: string,
  phone: string
): FormErrors {
  const errors: FormErrors = {};
  if (!parentName.trim()) errors.parentName = "Nama orang tua wajib diisi.";
  if (!childName.trim()) errors.childName = "Nama anak wajib diisi.";
  const age = Number(childAge);
  if (!childAge.trim() || Number.isNaN(age) || age < 1 || age > 7) {
    errors.childAge = "Isi usia anak antara 1 – 7 tahun.";
  }
  const digits = phone.replace(/[\s-]/g, "");
  if (!/^(\+?62|0)8[0-9]{6,13}$/.test(digits)) {
    errors.phone = "Gunakan nomor WhatsApp aktif (contoh: 0812xxxxxxx).";
  }
  return errors;
}

/**
 * PPDB / School Visit inquiry modal — the #1 conversion flow of the site.
 * Validates cleanly, then opens a pre-formatted WhatsApp message to the
 * school number (from schoolData.ts) and shows a polite confirmation state.
 */
export default function PPDBModal({ open, purpose, onClose }: PPDBModalProps) {
  useModalBehavior(open, onClose);

  if (!open) return null;

  // Rendering the panel only while open means it remounts on every open,
  // giving us a fresh form (no sync-effect reset needed).
  return <PPDBPanel purpose={purpose} onClose={onClose} />;
}

function PPDBPanel({ purpose, onClose }: { purpose: PPDBPurpose; onClose: () => void }) {
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [program, setProgram] = useState<string>(programOptions[0].value);
  const [goal, setGoal] = useState<PPDBPurpose>(purpose);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sentMessage, setSentMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(parentName, childName, childAge, phone);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const goalLabel =
      goal === "kunjungan" ? "menjadwalkan kunjungan sekolah" : "mendapatkan informasi PPDB";
    const message =
      `Assalamu'alaikum, saya ingin ${goalLabel} di ${schoolInfo.name}.\n\n` +
      `• Nama Orang Tua: ${parentName.trim()}\n` +
      `• Nama Anak: ${childName.trim()} (Usia: ${childAge.trim()} tahun)\n` +
      `• Pilihan Program: ${program}\n` +
      `• Nomor WhatsApp: ${phone.trim()}`;

    setSentMessage(message);
    setSubmitted(true);
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Formulir PPDB & Kunjungan Sekolah"
    >
      {/* Scrim */}
      <div
        className="animate-modal-scrim absolute inset-0 bg-obsidian/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        data-lenis-prevent
        className="animate-modal-panel relative max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[15px] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-primary px-7 py-6 md:px-8">
          <div className="text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky">
              Pendaftaran
            </p>
            <h3 className="mt-1.5 text-xl font-bold leading-snug md:text-[22px]">
              Formulir PPDB &amp; Kunjungan Sekolah
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-sky hover:text-white"
          >
            <X strokeWidth={1.6} className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          /* ---------- Confirmation state ---------- */
          <div className="px-7 py-12 text-center md:px-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald/10">
              <CheckCircle2 strokeWidth={1.4} className="h-8 w-8 text-emerald" />
            </span>
            <h4 className="mt-5 text-xl font-bold text-primary">
              Terima kasih, {parentName.trim().split(/\s+/)[0]}!
            </h4>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-body">
              Pesan WhatsApp Anda telah disiapkan. Jika aplikasi WhatsApp tidak terbuka
              otomatis, klik tombol di bawah untuk mengirim ulang — tim kami akan merespons
              pada jam operasional sekolah.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waLink(sentMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] bg-emerald px-6 py-3 text-[13px] font-bold uppercase tracking-[1px] text-white transition-colors hover:bg-emerald/90"
              >
                <Send strokeWidth={1.6} className="h-4 w-4" />
                Kirim Ulang ke WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-[10px] border border-border px-6 py-3 text-[13px] font-bold uppercase tracking-[1px] text-primary transition-colors hover:border-primary"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          /* ---------- Form state ---------- */
          <form onSubmit={handleSubmit} noValidate className="px-7 py-7 md:px-8 md:py-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ppdb-parent" className={labelClass}>
                  Nama Orang Tua
                </label>
                <input
                  id="ppdb-parent"
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Contoh: Ibu Siti Aminah"
                  className={`${inputClass} ${errors.parentName ? "border-crimson" : "border-border"}`}
                />
                {errors.parentName && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.parentName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-phone" className={labelClass}>
                  Nomor WhatsApp
                </label>
                <input
                  id="ppdb-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={`${inputClass} ${errors.phone ? "border-crimson" : "border-border"}`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-child" className={labelClass}>
                  Nama Anak
                </label>
                <input
                  id="ppdb-child"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Nama lengkap buah hati"
                  className={`${inputClass} ${errors.childName ? "border-crimson" : "border-border"}`}
                />
                {errors.childName && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.childName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-age" className={labelClass}>
                  Usia Anak
                </label>
                <input
                  id="ppdb-age"
                  type="number"
                  min={1}
                  max={7}
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder="Contoh: 4"
                  className={`${inputClass} ${errors.childAge ? "border-crimson" : "border-border"}`}
                />
                {errors.childAge && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.childAge}</p>
                )}
              </div>
            </div>

            <fieldset className="mt-5" role="radiogroup" aria-label="Pilihan Program">
              <legend className={labelClass}>Pilihan Program</legend>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {programOptions.map((option) => {
                  const active = program === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setProgram(option.value)}
                      className={`rounded-[10px] border px-3 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${
                        active
                          ? "border-primary bg-sky-tint ring-2 ring-primary/15"
                          : "border-border bg-surface hover:border-sky/50"
                      }`}
                    >
                      <span className="block text-[13.5px] font-bold text-primary">
                        {option.label}
                      </span>
                      <span
                        className={`mt-0.5 block text-[11.5px] font-medium leading-tight ${
                          active ? "text-sky-deep" : "text-muted"
                        }`}
                      >
                        {option.age}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className={labelClass}>Tujuan</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { value: "info", title: "Info PPDB", desc: "Tanya syarat, biaya & alur pendaftaran" },
                    { value: "kunjungan", title: "Jadwalkan Kunjungan", desc: "Lihat langsung suasana sekolah" },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setGoal(option.value)}
                    aria-pressed={goal === option.value}
                    className={`rounded-[10px] border p-4 text-left transition-all duration-200 ${
                      goal === option.value
                        ? "border-sky bg-sky-tint ring-2 ring-sky/20"
                        : "border-border bg-surface hover:border-sky/50"
                    }`}
                  >
                    <span className="block text-[13.5px] font-bold text-primary">{option.title}</span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-muted">{option.desc}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-none bg-primary px-7 py-4 text-[14px] font-bold uppercase tracking-[1px] text-white transition-all duration-300 ease-out [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] hover:bg-primary-dark hover:[clip-path:polygon(0_0,calc(100%-12px)_0,100%_100%,0_100%)]"
            >
              Kirim via WhatsApp
              <Send strokeWidth={1.6} className="h-[18px] w-[18px] text-sky transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-center text-[12px] leading-relaxed text-muted">
              Dengan mengirim formulir ini, Anda akan diarahkan ke WhatsApp resmi{" "}
              {schoolInfo.name} ({schoolInfo.whatsappDisplay}) tanpa menyimpan data pribadi Anda.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

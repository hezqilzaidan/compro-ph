"use client";

import { useState } from "react";
import {
  BookOpen,
  Cake,
  CalendarDays,
  CheckCircle,
  DocumentText,
  EmojiHappy,
  PuzzlePiece,
  Shapes,
  User,
  Whatsapp,
  Xmark,
} from "reicon-react";
import { mediaAssets } from "@/data/mediaAssets";
import { schoolInfo, waLink } from "@/data/schoolData";
import SafeImage from "./SafeImage";
import { useModalBehavior } from "./useModalBehavior";

export type PPDBPurpose = "info" | "kunjungan";

interface PPDBModalProps {
  open: boolean;
  purpose: PPDBPurpose;
  onClose: () => void;
}

const programOptions = [
  {
    label: "Playgroup",
    age: "Usia 3 - 4 Th",
    value: "Playgroup (Usia 3 - 4 Tahun)",
    icon: Shapes,
    badgeBg: "bg-emerald-50",
    badgeColor: "text-emerald",
  },
  {
    label: "TK A",
    age: "Usia 4 - 5 Th",
    value: "TK A (Usia 4 - 5 Tahun)",
    icon: PuzzlePiece,
    badgeBg: "bg-sky-50",
    badgeColor: "text-sky-deep",
  },
  {
    label: "TK B",
    age: "Usia 5 - 6 Th",
    value: "TK B (Usia 5 - 6 Tahun)",
    icon: BookOpen,
    badgeBg: "bg-amber-50",
    badgeColor: "text-[#B45309]",
  },
] as const;

const inputClass =
  "w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-[14px] text-obsidian outline-none transition-all duration-200 " +
  "placeholder:text-muted/55 hover:border-slate-300 focus:border-sky focus:ring-4 focus:ring-sky/12";

const labelClass = "mb-1.5 flex items-center gap-1 text-[13px] font-semibold text-primary";

function RequiredMark() {
  return (
    <span className="font-bold text-crimson" aria-hidden="true">
      *
    </span>
  );
}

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
    errors.childAge = "Isi usia anak antara 1 - 7 tahun.";
  }
  const digits = phone.replace(/[\s-]/g, "");
  if (!/^(\+?62|0)8[0-9]{6,13}$/.test(digits)) {
    errors.phone = "Gunakan nomor WhatsApp aktif (contoh: 0812xxxxxxx).";
  }
  return errors;
}

/**
 * PPDB / School Visit inquiry modal (primary conversion flow of the site).
 * Warm modern PAUD aesthetic: clean Montessori color ribbon, subtle geometric
 * sun & cloud motif, clear red required asterisks, Reicon icons, and direct WhatsApp CTA.
 */
export default function PPDBModal({ open, purpose, onClose }: PPDBModalProps) {
  useModalBehavior(open, onClose);

  if (!open) return null;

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
      `Halo Admin ${schoolInfo.name}, saya ingin ${goalLabel}.\n\n` +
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
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Formulir PPDB & Kunjungan Sekolah"
    >
      {/* Scrim */}
      <div
        className="animate-modal-scrim absolute inset-0 bg-obsidian/55 backdrop-blur-[3px]"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        data-lenis-prevent
        className="animate-modal-panel relative max-h-[92vh] w-full max-w-[600px] overflow-y-auto rounded-[20px] bg-white shadow-[0_24px_70px_rgba(11,37,69,0.22)]"
      >
        {/* Subtle 4-color Montessori ribbon along the very top edge */}
        <div className="flex h-1.5 w-full" aria-hidden="true">
          <span className="flex-1 bg-sky" />
          <span className="flex-1 bg-gold" />
          <span className="flex-1 bg-crimson" />
          <span className="flex-1 bg-emerald" />
        </div>

        {/* Light, warm PAUD editorial header with minimalist geometric motif */}
        <div className="relative overflow-hidden border-b border-slate-200/75 bg-gradient-to-br from-[#F4FAFE] via-[#EFF8FD] to-white px-6 pb-5 pt-6 md:px-8">
          {/* Playful-yet-restrained geometric Montessori sun, cloud & shapes accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 120"
            fill="none"
            className="pointer-events-none absolute -bottom-1 right-0 h-28 w-56 select-none"
          >
            <circle cx="192" cy="36" r="24" fill="#EAB308" fillOpacity="0.14" />
            <circle cx="144" cy="28" r="6" fill="#009FE3" fillOpacity="0.18" />
            <rect
              x="122"
              y="56"
              width="12"
              height="12"
              rx="3"
              transform="rotate(20 122 56)"
              fill="#D91E2A"
              fillOpacity="0.14"
            />
            <path
              d="M92 120C106 94 134 84 158 92C170 70 198 60 222 72C230 76 236 82 240 88V120H92Z"
              fill="#009FE3"
              fillOpacity="0.09"
            />
            <path
              d="M138 120C150 100 174 92 196 100C208 86 226 82 240 88V120H138Z"
              fill="#FFFFFF"
              fillOpacity="0.85"
            />
          </svg>

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky/20 bg-white p-1.5 shadow-xs">
                <SafeImage
                  src={mediaAssets.logoTransparent}
                  alt={`Logo ${schoolInfo.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-[20px] font-bold leading-snug text-primary md:text-[22px]">
                  Formulir PPDB &amp; Kunjungan
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-body">
                  Lengkapi data singkat ananda, tim {schoolInfo.name} siap menyambut Anda.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup formulir"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-primary transition-colors hover:border-sky hover:bg-sky hover:text-white"
            >
              <Xmark className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {submitted ? (
          /* ---------- Confirmation state ---------- */
          <div className="px-6 py-11 text-center md:px-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald/10">
              <CheckCircle weight="Filled" className="h-8 w-8 text-emerald" />
            </span>
            <h4 className="mt-5 text-xl font-bold text-primary">
              Terima kasih, {parentName.trim().split(/\s+/)[0]}!
            </h4>
            <p className="mx-auto mt-2.5 max-w-md text-[14px] leading-relaxed text-body">
              Pesan WhatsApp Anda telah disiapkan. Jika aplikasi WhatsApp tidak terbuka otomatis,
              klik tombol di bawah untuk mengirim ulang. Tim kami akan merespons pada jam
              operasional sekolah.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waLink(sentMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald px-6 py-3 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-emerald/90"
              >
                <Whatsapp className="h-4.5 w-4.5" />
                Kirim Ulang ke WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-[13.5px] font-bold text-primary transition-colors hover:border-primary"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          /* ---------- Form state ---------- */
          <form onSubmit={handleSubmit} noValidate className="px-6 py-6 md:px-8 md:py-7">
            <div className="mb-5 flex items-center justify-between text-[12px] text-muted">
              <span>Data Orang Tua &amp; Ananda</span>
              <span>
                <span className="font-bold text-crimson">*</span> Wajib diisi
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ppdb-parent" className={labelClass}>
                  <span>Nama Orang Tua / Wali</span>
                  <RequiredMark />
                </label>
                <div className="relative">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted/75"
                  />
                  <input
                    id="ppdb-parent"
                    type="text"
                    required
                    aria-required="true"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Contoh: Ibu Siti Aminah"
                    className={`${inputClass} ${
                      errors.parentName ? "border-crimson bg-red-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.parentName && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.parentName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-phone" className={labelClass}>
                  <span>Nomor WhatsApp Aktif</span>
                  <RequiredMark />
                </label>
                <div className="relative">
                  <Whatsapp
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-emerald/80"
                  />
                  <input
                    id="ppdb-phone"
                    type="tel"
                    required
                    aria-required="true"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className={`${inputClass} ${
                      errors.phone ? "border-crimson bg-red-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-child" className={labelClass}>
                  <span>Nama Lengkap Anak</span>
                  <RequiredMark />
                </label>
                <div className="relative">
                  <EmojiHappy
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-sky"
                  />
                  <input
                    id="ppdb-child"
                    type="text"
                    required
                    aria-required="true"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Nama panggilan / lengkap anak"
                    className={`${inputClass} ${
                      errors.childName ? "border-crimson bg-red-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.childName && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.childName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ppdb-age" className={labelClass}>
                  <span>Usia Anak (Tahun)</span>
                  <RequiredMark />
                </label>
                <div className="relative">
                  <Cake
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#D97706]"
                  />
                  <input
                    id="ppdb-age"
                    type="number"
                    required
                    aria-required="true"
                    min={1}
                    max={7}
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder="Contoh: 4"
                    className={`${inputClass} ${
                      errors.childAge ? "border-crimson bg-red-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.childAge && (
                  <p className="mt-1.5 text-[12px] font-medium text-crimson">{errors.childAge}</p>
                )}
              </div>
            </div>

            {/* Pilihan Program: 3 tactile Montessori cards */}
            <fieldset className="mt-5" role="radiogroup" aria-label="Pilihan Program">
              <legend className={labelClass}>
                <span>Pilihan Program</span>
                <RequiredMark />
              </legend>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {programOptions.map((option) => {
                  const active = program === option.value;
                  const ProgramIcon = option.icon;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setProgram(option.value)}
                      className={`relative rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${
                        active
                          ? "border-sky bg-sky-tint/70 shadow-xs ring-2 ring-sky/15"
                          : "border-slate-200 bg-white hover:border-sky/50 hover:bg-slate-50/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${option.badgeBg} ${option.badgeColor}`}
                        >
                          <ProgramIcon className="h-[17px] w-[17px]" />
                        </span>
                        {active && (
                          <CheckCircle
                            weight="Filled"
                            aria-hidden="true"
                            className="h-4.5 w-4.5 text-sky-deep"
                          />
                        )}
                      </div>
                      <span className="mt-2.5 block text-[13.5px] font-bold text-primary">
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

            {/* Tujuan: 2 crisp selectable cards */}
            <fieldset className="mt-5">
              <legend className={labelClass}>
                <span>Tujuan</span>
                <RequiredMark />
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      value: "info",
                      title: "Info PPDB",
                      desc: "Tanya syarat, biaya & alur pendaftaran",
                      icon: DocumentText,
                    },
                    {
                      value: "kunjungan",
                      title: "Jadwalkan Kunjungan",
                      desc: "Lihat langsung suasana kelas & guru",
                      icon: CalendarDays,
                    },
                  ] as const
                ).map((option) => {
                  const active = goal === option.value;
                  const GoalIcon = option.icon;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setGoal(option.value)}
                      aria-pressed={active}
                      className={`relative flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? "border-sky bg-sky-tint/70 shadow-xs ring-2 ring-sky/15"
                          : "border-slate-200 bg-white hover:border-sky/50 hover:bg-slate-50/60"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          active ? "bg-white text-sky-deep shadow-xs" : "bg-surface text-muted"
                        }`}
                      >
                        <GoalIcon className="h-[17px] w-[17px]" />
                      </span>
                      <span className="min-w-0 flex-1 pr-4">
                        <span className="block text-[13.5px] font-bold text-primary">
                          {option.title}
                        </span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-muted">
                          {option.desc}
                        </span>
                      </span>
                      {active && (
                        <CheckCircle
                          weight="Filled"
                          aria-hidden="true"
                          className="absolute right-3 top-3 h-4.5 w-4.5 text-sky-deep"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="submit"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald px-6 py-3.5 text-[14px] font-bold tracking-[0.02em] text-white shadow-[0_10px_24px_rgba(21,122,75,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald/92 hover:shadow-[0_14px_30px_rgba(21,122,75,0.3)] active:translate-y-0"
            >
              <Whatsapp className="h-5 w-5 shrink-0" />
              <span>Kirim Pendaftaran via WhatsApp</span>
            </button>

            <p className="mt-3.5 text-center text-[12px] leading-relaxed text-muted">
              Akan diarahkan langsung ke WhatsApp resmi {schoolInfo.name} ({schoolInfo.whatsappDisplay}
              ) tanpa menyimpan data pribadi Anda.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

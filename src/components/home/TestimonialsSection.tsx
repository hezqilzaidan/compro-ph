import { testimonials } from "@/data/schoolData";
import CategoryPill from "@/components/site/CategoryPill";
import ScrollReveal from "@/components/site/ScrollReveal";

/**
 * Section 5 — Kata Orang Tua (Parent Testimonials).
 * 3 compact editorial cards with crisp geometric quote marks, monogram avatars,
 * and BSJ-style angled program badges — zero fake stock faces or emoji stars.
 */
export default function TestimonialsSection() {
  return (
    <section id="testimoni" className="bg-[#F8FAFC] py-14 md:py-16">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky-deep md:text-[14px]">
            Kata Orang Tua
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Kepercayaan Orang Tua adalah Amanah Kami
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-body">
            Cerita hangat para ayah dan bunda yang mempercayakan langkah awal tumbuh kembang buah
            hati bersama SPS Permata Hati.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <ScrollReveal key={item.id} delayMs={index * 60} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[15px] border border-slate-200/80 bg-white p-7 shadow-sm transition-colors duration-300 hover:border-sky/50">
                <div>
                  {/* Top accent bar + subtle editorial geometric quote mark */}
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="mt-1 block h-1 w-10 rounded-full bg-sky"
                      aria-hidden="true"
                    />
                    <svg
                      width="34"
                      height="26"
                      viewBox="0 0 34 26"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0 text-sky/20"
                    >
                      <path
                        d="M0 14.2C0 6.5 4.8 1.5 12.6 0L14.2 3.8C9.7 5.2 7.5 8.1 7.2 12.2H13.6V26H0V14.2ZM19.4 14.2C19.4 6.5 24.2 1.5 32 0L33.6 3.8C29.1 5.2 26.9 8.1 26.6 12.2H33V26H19.4V14.2Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {/* Editorial quote body */}
                  <blockquote className="mt-5 text-[15.5px] leading-relaxed text-[#475569]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Author footer: monogram + name + angled program badge */}
                <footer className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-tint text-sm font-bold tracking-wide text-primary"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-[15px] font-bold leading-tight text-primary">
                        {item.parentName}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-medium text-muted">{item.role}</p>
                    </div>
                  </div>
                  <CategoryPill
                    category={item.program}
                    color={item.programColor}
                    className="shrink-0"
                  />
                </footer>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Leaf } from 'lucide-react';
import { HERO_IMAGE_PATH, IMPACT_STATS, type ImpactStat } from '../data/content';

function AnimatedMetric({ stat }: { stat: ImpactStat }) {
  const [displayValue, setDisplayValue] = useState(stat.value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const startTime = performance.now();
          const startValue = stat.value * 0.25;

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(startValue + (stat.value - startValue) * eased);
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplayValue(stat.value);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, stat.value]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? displayValue.toLocaleString('id-ID', {
          minimumFractionDigits: stat.decimals,
          maximumFractionDigits: stat.decimals,
        })
      : Math.round(displayValue).toLocaleString('id-ID');

  return (
    <div
      ref={ref}
      className="bg-[#FAF9F6] border border-[#2C4232]/10 rounded-xl p-6 flex flex-col justify-between gap-4"
    >
      <div>
        <p className="font-display text-3xl sm:text-[2rem] font-bold tracking-tight text-[#2C4232] tabular-nums leading-none">
          {formatted}
          <span className="text-[#4A6B53] font-semibold">{stat.suffix}</span>
        </p>
        <h3 className="mt-3 font-display text-base font-semibold text-[#1F2937]">
          {stat.label}
        </h3>
      </div>
      <p className="text-sm leading-relaxed text-[#1F2937]/70">{stat.context}</p>
    </div>
  );
}

export function HeroAndImpact() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section id="beranda" className="pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[#4A6B53] mb-5">
                  Kampanye Hidup Minim Sampah · Indonesia
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold tracking-[-0.025em] leading-[1.08] text-[#2C4232] text-balance">
                  Langkah Kecil Hari Ini, Bumi Lestari Selamanya.
                </h1>

                <p className="mt-6 text-base sm:text-lg leading-[1.65] text-[#1F2937]/80 max-w-[54ch]">
                  Hidup minim sampah tidak menuntut kesempurnaan instan. Melalui
                  panduan sustainability yang membumi dan perlengkapan harian
                  bebas plastik, kami mendampingi Anda mengurangi jejak sampah
                  mulai dari rumah sendiri.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#produk"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-lg bg-[#C86D51] text-[#FAF9F6] text-sm sm:text-[15px] font-semibold hover:bg-[#b55f44] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
                  >
                    <span>Jelajahi Produk</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </a>

                  <a
                    href="#edukasi"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-lg border border-[#2C4232]/25 text-[#2C4232] text-sm sm:text-[15px] font-semibold hover:bg-[#F3EFE6] hover:border-[#2C4232]/40 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53]"
                  >
                    <BookOpen className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Pelajari Panduan Zero Waste</span>
                  </a>
                </div>
              </div>

              {/* Grounded Editorial Proof Strip */}
              <div className="mt-12 pt-6 border-t border-[#2C4232]/10 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#1F2937]/65 mt-0.5">
                    Kemasan bebas plastik
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                    28 Kota
                  </p>
                  <p className="text-xs text-[#1F2937]/65 mt-0.5">
                    Jaringan penggerak lokal
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                    5 Prinsip
                  </p>
                  <p className="text-xs text-[#1F2937]/65 mt-0.5">
                    Panduan 5R aplikatif
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Focal Anchor */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-[#F3EFE6] border border-[#2C4232]/10">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Perlengkapan hidup minim sampah BumiLestari di atas meja batu travertine: tas kain organik, toples kaca isi ulang, sikat gigi bambu, sabun natural, dan tumbler sage green"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E6E0D3]">
                    <Leaf className="w-10 h-10 text-[#4A6B53] mb-3" strokeWidth={1.5} />
                    <p className="font-display font-semibold text-[#2C4232]">
                      Koleksi Esensial Minim Sampah
                    </p>
                    <p className="text-sm text-[#1F2937]/65 mt-1">
                      BumiLestari · Gaya Hidup Berkelanjutan
                    </p>
                  </div>
                )}

                {/* Subtle Editorial Caption Overlay with Measured Scrim */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F2937]/75 via-[#1F2937]/30 to-transparent px-6 pt-12 pb-5">
                  <p className="text-xs sm:text-sm text-[#FAF9F6]/95 font-medium">
                    Kurasi perlengkapan rumah tangga berbahan bambu, katun organik, dan stainless steel — dibuat untuk bertahan bertahun-tahun.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Impact Counter (Full-width 4-column strip below hero) */}
      <section
        id="tentang"
        className="py-16 lg:py-20 bg-[#F3EFE6] border-y border-[#2C4232]/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#4A6B53] mb-2">
                Mengapa Gerakan Ini Mendesak
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#2C4232] text-balance">
                Fakta Sampah Indonesia dan Dampak Nyata Pilihan Kolektif Kita
              </h2>
            </div>
            <p className="text-sm text-[#1F2937]/70 max-w-sm leading-relaxed">
              Setiap keputusan kecil di rumah—dari membawa tumbler hingga
              memilah sampah dapur—berakumulasi menjadi perubahan berskala besar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPACT_STATS.map((stat) => (
              <AnimatedMetric key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

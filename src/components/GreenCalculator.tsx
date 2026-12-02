import { useMemo, useState } from 'react';
import { Award, Check, Compass, RotateCcw, Sprout, Sun } from 'lucide-react';
import { GREEN_HABITS } from '../data/content';

interface TierInfo {
  title: string;
  description: string;
  icon: typeof Sprout;
  accentClass: string;
}

function getTier(score: number): TierInfo {
  if (score >= 85) {
    return {
      title: 'Duta BumiLestari',
      description:
        'Kebiasaan harian Anda telah menjadi teladan nyata gaya hidup minim sampah. Bagikan inspirasi ini ke lingkaran terdekat Anda.',
      icon: Award,
      accentClass: 'text-[#2C4232]',
    };
  }
  if (score >= 60) {
    return {
      title: 'Pelopor Minim Sampah',
      description:
        'Fondasi kebiasaan hijau Anda sudah sangat kuat. Beberapa langkah lanjutan di rumah akan membuat dampak Anda berlipat ganda.',
      icon: Sun,
      accentClass: 'text-[#4A6B53]',
    };
  }
  if (score >= 30) {
    return {
      title: 'Penggerak Sadar',
      description:
        'Anda sudah memulai langkah penting mengurangi plastik sekali pakai. Pilih satu kebiasaan baru minggu ini agar makin konsisten.',
      icon: Compass,
      accentClass: 'text-[#C86D51]',
    };
  }
  return {
    title: 'Langkah Awal',
    description:
      'Setiap perjalanan panjang dimulai dari satu kebiasaan kecil. Centang aksi yang sudah Anda lakukan hari ini untuk melihat dampaknya.',
    icon: Sprout,
    accentClass: 'text-[#4A6B53]',
  };
}

export function GreenCalculator() {
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'tumbler',
    'tote-bag',
  ]);

  const toggleHabit = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { score, plasticPerMonth, co2PerMonth, nextTip } = useMemo(() => {
    let totalPoints = 0;
    let totalPlastic = 0;
    let totalCo2 = 0;
    let firstUncheckedTip: string | null = null;

    for (const habit of GREEN_HABITS) {
      if (checkedIds.includes(habit.id)) {
        totalPoints += habit.points;
        totalPlastic += habit.plasticItemsPerMonth;
        totalCo2 += habit.co2KgPerMonth;
      } else if (!firstUncheckedTip) {
        firstUncheckedTip = habit.tipIfUnchecked;
      }
    }

    return {
      score: Math.min(100, totalPoints),
      plasticPerMonth: totalPlastic,
      co2PerMonth: totalCo2,
      nextTip:
        firstUncheckedTip ??
        'Luar biasa! Seluruh kebiasaan hijau harian telah Anda terapkan. Ajak keluarga atau rekan kerja mencoba tantangan 30 hari bersama.',
    };
  }, [checkedIds]);

  const tier = getTier(score);
  const TierIcon = tier.icon;

  return (
    <section id="kalkulator" className="py-20 lg:py-28 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#4A6B53] mb-2">
            Tantangan Harian Interaktif
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#2C4232] text-balance">
            Ukur Skor Gaya Hidup Hijau Anda Hari Ini
          </h2>
          <p className="mt-3 text-base text-[#1F2937]/75 leading-relaxed">
            Centang kebiasaan ramah lingkungan yang sudah Anda jalankan hari
            ini untuk mengetahui skor kebiasaan hijau beserta estimasi sampah
            plastik dan emisi karbon yang berhasil Anda tekan setiap bulan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive 8-item Habit Checklist */}
          <div className="lg:col-span-7 space-y-3">
            {GREEN_HABITS.map((habit) => {
              const checked = checkedIds.includes(habit.id);
              return (
                <button
                  key={habit.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 flex items-start gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53] ${
                    checked
                      ? 'bg-[#F3EFE6] border-[#4A6B53]/50'
                      : 'bg-[#FAF9F6] border-[#2C4232]/12 hover:border-[#4A6B53]/35 hover:bg-[#F3EFE6]/45'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      checked
                        ? 'bg-[#2C4232] border-[#2C4232] text-[#FAF9F6]'
                        : 'bg-[#FAF9F6] border-[#2C4232]/30 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-[15px] sm:text-base font-semibold text-[#1F2937]">
                        {habit.title}
                      </span>
                      <span className="text-xs font-medium text-[#4A6B53] tabular-nums whitespace-nowrap shrink-0">
                        +{habit.points} poin
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#1F2937]/70 leading-relaxed">
                      {habit.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Score & Impact Summary Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F3EFE6] border border-[#2C4232]/12 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#2C4232]/10">
              <div>
                <p className="text-xs font-medium text-[#4A6B53]">
                  Skor Gaya Hidup Hijau Anda
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-bold text-[#2C4232] tabular-nums">
                    {score}
                  </span>
                  <span className="text-base font-medium text-[#1F2937]/50 tabular-nums">
                    / 100
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckedIds([])}
                disabled={checkedIds.length === 0}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium text-[#1F2937]/70 hover:text-[#2C4232] hover:bg-[#FAF9F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-[#1F2937]/70 mb-2">
                <span>
                  {checkedIds.length} dari {GREEN_HABITS.length} kebiasaan aktif
                </span>
                <span className="tabular-nums font-semibold text-[#2C4232]">
                  {score}%
                </span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-[#FAF9F6] overflow-hidden border border-[#2C4232]/10"
                role="progressbar"
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Skor gaya hidup hijau"
              >
                <div
                  className="h-full rounded-full bg-[#4A6B53] transition-all duration-300 ease-out"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>

            {/* Tier Classification (Icon + Text Label, never hue-only) */}
            <div className="mt-6 pt-5 border-t border-[#2C4232]/10">
              <div className={`flex items-center gap-2 ${tier.accentClass}`}>
                <TierIcon className="w-5 h-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#2C4232]">
                  {tier.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#1F2937]/75">
                {tier.description}
              </p>
            </div>

            {/* Quantified Monthly Impact Estimate */}
            <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#2C4232]/10">
              <div className="bg-[#FAF9F6] rounded-xl p-4 border border-[#2C4232]/8">
                <p className="font-display text-2xl font-bold text-[#2C4232] tabular-nums">
                  {plasticPerMonth}
                </p>
                <p className="text-xs text-[#1F2937]/70 mt-1">
                  Item plastik dicegah / bulan
                </p>
              </div>
              <div className="bg-[#FAF9F6] rounded-xl p-4 border border-[#2C4232]/8">
                <p className="font-display text-2xl font-bold text-[#2C4232] tabular-nums">
                  {co2PerMonth.toLocaleString('id-ID', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{' '}
                  <span className="text-sm font-semibold text-[#4A6B53]">kg</span>
                </p>
                <p className="text-xs text-[#1F2937]/70 mt-1">
                  Estimasi CO₂ ditekan / bulan
                </p>
              </div>
            </div>

            {/* Personalized Next Step */}
            <div className="mt-6 pt-5 border-t border-[#2C4232]/10">
              <p className="text-xs font-semibold text-[#C86D51]">
                Saran Langkah Berikutnya
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]/80">
                {nextTip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

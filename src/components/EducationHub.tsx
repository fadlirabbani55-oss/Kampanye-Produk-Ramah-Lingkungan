import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BEGINNER_ZONES,
  CARBON_FACTS,
  PRINCIPLES_5R,
} from '../data/content';

type EduTab = '5r' | 'panduan' | 'fakta';

const TABS: { id: EduTab; label: string }[] = [
  { id: '5r', label: 'Prinsip 5R' },
  { id: 'panduan', label: 'Panduan Pemula di Rumah' },
  { id: 'fakta', label: 'Fakta & Jejak Karbon' },
];

export function EducationHub() {
  const [activeTab, setActiveTab] = useState<EduTab>('5r');

  return (
    <section id="edukasi" className="py-20 lg:py-28 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header & Interactive Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2C4232]/12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4A6B53] mb-2">
              Pusat Edukasi Sustainability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#2C4232] text-balance">
              Memahami Gaya Hidup Minim Sampah Secara Utuh dan Praktis
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Topik edukasi sustainability"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-[#2C4232]/10 self-start lg:self-auto"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53] ${
                    isSelected
                      ? 'bg-[#2C4232] text-[#FAF9F6]'
                      : 'text-[#1F2937]/75 hover:text-[#2C4232] hover:bg-[#FAF9F6]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel 1: Prinsip 5R */}
        {activeTab === '5r' && (
          <div role="tabpanel" className="mt-10">
            <p className="text-base text-[#1F2937]/75 max-w-2xl leading-relaxed mb-8">
              Hierarki 5R yang dipopulerkan oleh Bea Johnson diurutkan dari
              langkah yang paling berdampak. Mulailah dari menolak (Refuse)
              sebelum sampai pada tahap mendaur ulang (Recycle).
            </p>

            <div className="divide-y divide-[#2C4232]/12 border-y border-[#2C4232]/12">
              {PRINCIPLES_5R.map((item) => (
                <div
                  key={item.term}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
                >
                  <div className="md:col-span-3">
                    <span className="font-display text-sm font-semibold text-[#C86D51] tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#2C4232] mt-1">
                      {item.term}
                    </h3>
                    <p className="text-sm font-medium text-[#4A6B53] mt-0.5">
                      {item.indonesian}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-[15px] leading-relaxed text-[#1F2937]/85">
                      {item.summary}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#4A6B53]">
                      Dampak: {item.impactNote}
                    </p>
                  </div>

                  <div className="md:col-span-4 bg-[#F3EFE6] rounded-xl p-5">
                    <p className="text-xs font-semibold text-[#2C4232]/70 mb-1.5">
                      Contoh Aksi Harian
                    </p>
                    <p className="text-sm leading-relaxed text-[#1F2937]/85">
                      {item.dailyAction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Panel 2: Panduan Pemula di Rumah */}
        {activeTab === 'panduan' && (
          <div role="tabpanel" className="mt-10">
            <p className="text-base text-[#1F2937]/75 max-w-2xl leading-relaxed mb-8">
              Tidak perlu mengganti seluruh isi rumah dalam semalam. Habiskan
              dahulu barang yang sudah Anda miliki, lalu gantikan secara
              bertahap satu per satu berdasarkan zona aktivitas berikut.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {BEGINNER_ZONES.map((zone, idx) => (
                <article
                  key={zone.zone}
                  className="bg-[#F3EFE6] border border-[#2C4232]/10 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#C86D51] tabular-nums">
                      0{idx + 1}. Zona Rumah
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#2C4232] mt-1.5">
                      {zone.zone}
                    </h3>
                    <p className="text-sm text-[#1F2937]/70 mt-2 leading-relaxed">
                      {zone.subtitle}
                    </p>

                    <div className="mt-6 divide-y divide-[#2C4232]/10 border-t border-[#2C4232]/10">
                      {zone.swaps.map((swap) => (
                        <div key={swap.before} className="py-4 first:pt-4 last:pb-0">
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="line-through text-[#1F2937]/50">
                              {swap.before}
                            </span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#4A6B53] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-semibold text-[#2C4232]">
                              {swap.after}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#1F2937]/70">
                            {swap.benefit}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab Panel 3: Fakta Menarik Sustainability & Jejak Karbon */}
        {activeTab === 'fakta' && (
          <div role="tabpanel" className="mt-10">
            <p className="text-base text-[#1F2937]/75 max-w-2xl leading-relaxed mb-8">
              Setiap produk sekali pakai membawa jejak energi sejak proses
              ekstraksi bahan baku, produksi, transportasi, hingga penguraiannya
              di alam. Berikut perbandingan data terukurnya.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CARBON_FACTS.map((fact) => (
                <article
                  key={fact.title}
                  className="bg-[#FAF9F6] border border-[#2C4232]/12 rounded-xl p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <p className="text-xs font-medium text-[#4A6B53]">
                      {fact.title}
                    </p>
                    <p className="font-display text-3xl font-bold text-[#2C4232] mt-2 tabular-nums">
                      {fact.metric}
                    </p>
                    <p className="text-xs font-medium text-[#C86D51] mt-1">
                      {fact.unit}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#1F2937]/80">
                      {fact.detail}
                    </p>
                  </div>

                  {/* Clean Comparison Meter */}
                  <div className="pt-4 border-t border-[#2C4232]/10 space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#1F2937]/70 mb-1">
                        <span>{fact.comparisonLabel}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F3EFE6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#C86D51]"
                          style={{ width: `${fact.comparisonPercent}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#2C4232] font-medium mb-1">
                        <span>{fact.ecoLabel}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F3EFE6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#4A6B53]"
                          style={{ width: `${fact.ecoPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

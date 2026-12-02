import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';

const EBOOK_WEEKS = [
  {
    week: 'Minggu 1',
    title: 'Audit Sampah Dapur & Refill Dasar',
    detail: 'Memetakan 5 jenis sampah terbanyak di rumah dan menyiapkan tas belanja serta tumbler.',
  },
  {
    week: 'Minggu 2',
    title: 'Transisi Kamar Mandi Bebas Plastik',
    detail: 'Beralih bertahap ke sikat gigi bambu, sabun batang natural, dan handuk wajah kain.',
  },
  {
    week: 'Minggu 3',
    title: 'Belanja Pasar Tradisional & Minim Food Waste',
    detail: 'Strategi meal-prep mingguan dan cara menyimpan sayur agar tahan 2x lebih lama.',
  },
  {
    week: 'Minggu 4',
    title: 'Kompos Skala Rumah & Bank Sampah Lokal',
    detail: 'Panduan membuat komposter ember tumpuk tanpa bau dan mencari titik setor daur ulang.',
  },
];

export function CampaignAndFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Mohon masukkan nama lengkap Anda (minimal 2 karakter).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Format alamat email belum valid. Contoh: nama@email.com');
      return;
    }

    setError(null);
    setSubmittedName(trimmedName);
    setName('');
    setEmail('');
  };

  return (
    <>
      {/* Section 7: Campaign / Newsletter Form (#BebasSampah) */}
      <section
        id="komunitas"
        className="py-20 lg:py-24 bg-[#2C4232] text-[#FAF9F6]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Pitch */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#D4A373] tracking-wide">
                Gerakan #BebasSampah · Gratis E-Book
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight leading-tight text-[#FAF9F6] text-balance">
                Bergabung Bersama 14.280+ Penggerak Hidup Minim Sampah
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#FAF9F6]/80 max-w-[52ch]">
                Daftarkan nama dan email Anda untuk menerima e-book gratis{' '}
                <strong className="font-semibold text-[#FAF9F6]">
                  “Panduan 30 Hari Zero Waste”
                </strong>{' '}
                beserta buletin bulanan berisi tips kompos, jadwal bersih
                pantai, dan direktori toko isi ulang di kota Anda.
              </p>

              <div className="mt-8 pt-6 border-t border-[#FAF9F6]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#FAF9F6]/80">
                <div>
                  <p className="font-semibold text-[#FAF9F6]">
                    E-Book 48 Halaman (PDF)
                  </p>
                  <p className="text-xs text-[#FAF9F6]/70 mt-1">
                    Checklist mingguan, resep pembersih alami, dan direktori bank sampah.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF9F6]">
                    Tanpa Spam, 1x Sebulan
                  </p>
                  <p className="text-xs text-[#FAF9F6]/70 mt-1">
                    Hanya kisah komunitas, data dampak, dan undangan lokakarya lokal.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Form / Confirmation */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF9F6] text-[#1F2937] rounded-2xl p-6 sm:p-8">
                {!submittedName ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#2C4232]">
                        Dapatkan Panduan 30 Hari Zero Waste
                      </h3>
                      <p className="text-sm text-[#1F2937]/70 mt-1">
                        Isi formulir singkat di bawah ini untuk bergabung dalam
                        kampanye #BebasSampah.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="campaign-name"
                        className="block text-sm font-medium text-[#2C4232] mb-1.5"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="campaign-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Contoh: Nadia Pratama"
                        autoComplete="name"
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#2C4232]/20 text-sm text-[#1F2937] placeholder:text-[#1F2937]/40 focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/20 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="campaign-email"
                        className="block text-sm font-medium text-[#2C4232] mb-1.5"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="campaign-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="nama@email.com"
                        autoComplete="email"
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#2C4232]/20 text-sm text-[#1F2937] placeholder:text-[#1F2937]/40 focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/20 transition-colors"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#B43C29] bg-[#C86D51]/10 border border-[#C86D51]/30 rounded-lg px-3.5 py-2.5"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C86D51] text-[#FAF9F6] text-sm font-semibold hover:bg-[#b55f44] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
                    >
                      <span>Gabung #BebasSampah &amp; Unduh E-Book</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : (
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#4A6B53] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#2C4232]">
                          Selamat Bergabung, {submittedName}!
                        </h3>
                        <p className="text-sm text-[#1F2937]/75 mt-1 leading-relaxed">
                          Tautan unduhan e-book{' '}
                          <strong>Panduan 30 Hari Zero Waste</strong> telah kami
                          siapkan untuk Anda. Anda juga dapat membaca ringkasan
                          peta jalan 4 minggu langsung di bawah ini.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setShowPreview((prev) => !prev)}
                        className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#4A6B53] transition-colors cursor-pointer"
                      >
                        <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {showPreview
                            ? 'Sembunyikan Ringkasan E-Book'
                            : 'Baca Ringkasan 4 Minggu'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedName(null);
                          setShowPreview(false);
                        }}
                        className="min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium text-[#1F2937]/70 hover:text-[#2C4232] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                      >
                        Daftarkan Email Lain
                      </button>
                    </div>

                    {showPreview && (
                      <div className="pt-4 border-t border-[#2C4232]/10 space-y-3">
                        {EBOOK_WEEKS.map((item) => (
                          <div
                            key={item.week}
                            className="bg-[#F3EFE6] rounded-lg p-3.5"
                          >
                            <p className="text-xs font-semibold text-[#C86D51]">
                              {item.week}
                            </p>
                            <p className="font-display text-sm font-bold text-[#2C4232] mt-0.5">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#1F2937]/75 mt-1 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Quiet Editorial Footer */}
      <footer className="bg-[#F3EFE6] border-t border-[#2C4232]/12 text-[#1F2937]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2C4232]/10">
            {/* Brand & Inspirational Quote */}
            <div className="md:col-span-5">
              <a
                href="#beranda"
                className="font-display text-xl font-bold tracking-tight text-[#2C4232]"
              >
                BumiLestari
              </a>
              <blockquote className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#1F2937]/80 max-w-md italic">
                “Kita tidak mewarisi bumi dari nenek moyang kita; kita
                meminjamnya dari anak cucu kita. Rawatlah lewat setiap pilihan
                kecil hari ini.”
              </blockquote>
              <p className="mt-2 text-xs font-medium text-[#4A6B53]">
                — Gerakan Hidup Minim Sampah Indonesia
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-[#2C4232]">
                Tautan Cepat
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#1F2937]/75">
                <li>
                  <a
                    href="#tentang"
                    className="hover:text-[#2C4232] transition-colors"
                  >
                    Tentang Kampanye
                  </a>
                </li>
                <li>
                  <a
                    href="#edukasi"
                    className="hover:text-[#2C4232] transition-colors"
                  >
                    Pusat Edukasi 5R
                  </a>
                </li>
                <li>
                  <a
                    href="#produk"
                    className="hover:text-[#2C4232] transition-colors"
                  >
                    Katalog Produk
                  </a>
                </li>
                <li>
                  <a
                    href="#kalkulator"
                    className="hover:text-[#2C4232] transition-colors"
                  >
                    Skor Gaya Hidup Hijau
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-[#2C4232]">
                Hubungi Kami
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#1F2937]/75">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#4A6B53] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Jl. Kemang Timur Raya No. 42, Jakarta Selatan &amp; Yogyakarta</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#4A6B53] shrink-0"
                    aria-hidden="true"
                  />
                  <span>halo@bumilestari.id</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#4A6B53] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">+62 812-3456-7890</span>
                </li>
              </ul>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#komunitas"
                  aria-label="Instagram BumiLestari"
                  className="w-10 h-10 rounded-lg border border-[#2C4232]/15 bg-[#FAF9F6] inline-flex items-center justify-center text-[#2C4232] hover:bg-[#2C4232] hover:text-[#FAF9F6] transition-colors duration-150"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#komunitas"
                  aria-label="YouTube Edukasi BumiLestari"
                  className="w-10 h-10 rounded-lg border border-[#2C4232]/15 bg-[#FAF9F6] inline-flex items-center justify-center text-[#2C4232] hover:bg-[#2C4232] hover:text-[#FAF9F6] transition-colors duration-150"
                >
                  <Youtube className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#komunitas"
                  aria-label="Email BumiLestari"
                  className="w-10 h-10 rounded-lg border border-[#2C4232]/15 bg-[#FAF9F6] inline-flex items-center justify-center text-[#2C4232] hover:bg-[#2C4232] hover:text-[#FAF9F6] transition-colors duration-150"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#1F2937]/60">
            <p>© 2026 BumiLestari Indonesia. Hak cipta dilindungi.</p>
            <p>Pengiriman bebas plastik · Kemasan kardus daur ulang 100%</p>
          </div>
        </div>
      </footer>
    </>
  );
}

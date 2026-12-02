import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Tentang Kampanye', href: '#tentang' },
  { label: 'Edukasi', href: '#edukasi' },
  { label: 'Produk', href: '#produk' },
  { label: 'Komunitas', href: '#komunitas' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#2C4232]/10">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#beranda"
          className="font-display text-xl font-bold tracking-tight text-[#2C4232] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A6B53]"
        >
          BumiLestari
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1F2937]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#2C4232] transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#4A6B53] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A6B53]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart trigger + primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja, ${cartCount} item`}
            className="relative inline-flex items-center justify-center gap-2 min-h-[40px] px-3 py-2 rounded-lg text-sm font-medium text-[#2C4232] hover:bg-[#F3EFE6] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53]"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span className="tabular-nums font-semibold text-xs min-w-[1.25rem] text-center">
              {cartCount}
            </span>
          </button>

          <a
            href="#kalkulator"
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-medium hover:bg-[#4A6B53] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4232]"
          >
            Mulai Aksi
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#2C4232] hover:bg-[#F3EFE6] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#2C4232]/12 px-5 py-5">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#1F2937] hover:bg-[#F3EFE6] hover:text-[#2C4232] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#2C4232]/10">
              <a
                href="#kalkulator"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#4A6B53] transition-colors duration-150"
              >
                Mulai Aksi
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

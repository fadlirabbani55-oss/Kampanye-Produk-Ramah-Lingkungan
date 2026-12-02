import { useState } from 'react';
import { Check, Leaf, Plus, X } from 'lucide-react';
import {
  formatRupiah,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/content';

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Semua',
  'Peralatan Makan',
  'Perawatan Diri',
  'Kebutuhan Rumah',
];

function BeeswaxStudioArtwork() {
  return (
    <div className="w-full h-full bg-[#EFE9DC] relative overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Ilustrasi Beeswax Food Wrap Set 3 Ukuran berbahan katun organik dan lilin lebah alami"
      >
        <defs>
          <linearGradient id="travertineBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F0E5" />
            <stop offset="100%" stopColor="#E6DCCB" />
          </linearGradient>
          <linearGradient id="beeswaxLarge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DFB27D" />
            <stop offset="100%" stopColor="#C9945A" />
          </linearGradient>
          <linearGradient id="beeswaxMed" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8C696" />
            <stop offset="100%" stopColor="#D4A373" />
          </linearGradient>
          <linearGradient id="beeswaxSmall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6E8E76" />
            <stop offset="100%" stopColor="#4A6B53" />
          </linearGradient>
          <pattern
            id="honeycombPattern"
            width="24"
            height="20.78"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M6 0L18 0L24 10.39L18 20.78L6 20.78L0 10.39Z"
              fill="none"
              stroke="#FAF9F6"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </pattern>
          <filter id="softDrop" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="#2C4232"
              floodOpacity="0.14"
            />
          </filter>
        </defs>

        {/* Travertine studio backdrop */}
        <rect width="400" height="300" fill="url(#travertineBg)" />

        {/* Subtle travertine stone block platform */}
        <path
          d="M42 222 L358 222 L374 268 L26 268 Z"
          fill="#DDD2BE"
          opacity="0.7"
        />
        <rect x="38" y="214" width="324" height="14" rx="2" fill="#E8DFCE" />

        {/* Soft eucalyptus botanical stem in background */}
        <g opacity="0.75">
          <path
            d="M325 215 Q316 155 344 92"
            fill="none"
            stroke="#4A6B53"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="316"
            cy="168"
            rx="14"
            ry="8"
            transform="rotate(-25 316 168)"
            fill="#6C8B74"
          />
          <ellipse
            cx="336"
            cy="146"
            rx="15"
            ry="8"
            transform="rotate(24 336 146)"
            fill="#4A6B53"
          />
          <ellipse
            cx="324"
            cy="118"
            rx="13"
            ry="7"
            transform="rotate(-22 324 118)"
            fill="#6C8B74"
          />
          <ellipse
            cx="346"
            cy="96"
            rx="11"
            ry="6"
            transform="rotate(15 346 96)"
            fill="#4A6B53"
          />
        </g>

        {/* Large Beeswax Wrap (Size L) */}
        <g filter="url(#softDrop)">
          <rect
            x="78"
            y="74"
            width="168"
            height="148"
            rx="8"
            fill="url(#beeswaxLarge)"
          />
          <rect
            x="78"
            y="74"
            width="168"
            height="148"
            rx="8"
            fill="url(#honeycombPattern)"
          />
          {/* Subtle cloth fold crease */}
          <line
            x1="162"
            y1="74"
            x2="162"
            y2="222"
            stroke="#8C5F32"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
        </g>

        {/* Medium Folded Beeswax Wrap (Size M) */}
        <g filter="url(#softDrop)">
          <rect
            x="130"
            y="108"
            width="146"
            height="118"
            rx="8"
            fill="url(#beeswaxMed)"
          />
          <rect
            x="130"
            y="108"
            width="146"
            height="118"
            rx="8"
            fill="url(#honeycombPattern)"
          />
        </g>

        {/* Small Sage Botanical Wrap Roll (Size S) tied with hemp twine */}
        <g filter="url(#softDrop)">
          <rect
            x="176"
            y="162"
            width="136"
            height="58"
            rx="28"
            fill="url(#beeswaxSmall)"
          />
          <rect
            x="176"
            y="162"
            width="136"
            height="58"
            rx="28"
            fill="url(#honeycombPattern)"
          />
          {/* Kraft paper band */}
          <rect x="226" y="161" width="36" height="60" fill="#F3EFE6" />
          {/* Hemp twine */}
          <line
            x1="244"
            y1="161"
            x2="244"
            y2="221"
            stroke="#C86D51"
            strokeWidth="2"
          />
          <circle cx="244" cy="191" r="3" fill="#C86D51" />
        </g>

        {/* Quiet woven size tag on corner */}
        <g transform="translate(88, 86)">
          <rect width="58" height="20" rx="3" fill="#FAF9F6" fillOpacity="0.92" />
          <text
            x="29"
            y="13.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fill="#2C4232"
            fontFamily="DM Sans, sans-serif"
          >
            SET S · M · L
          </text>
        </g>
      </svg>
    </div>
  );
}

function ProductMedia({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);

  if (product.artworkType === 'beeswax') {
    return <BeeswaxStudioArtwork />;
  }

  if (!product.image || imgError) {
    return (
      <div className="w-full h-full bg-[#EFE9DC] flex flex-col items-center justify-center p-6 text-center">
        <Leaf className="w-8 h-8 text-[#4A6B53] mb-2" strokeWidth={1.5} />
        <p className="font-display text-sm font-semibold text-[#2C4232]">
          {product.name}
        </p>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Semua');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="produk"
      className="py-20 lg:py-28 bg-[#F3EFE6] border-y border-[#2C4232]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4A6B53] mb-2">
              Katalog Produk Ramah Lingkungan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#2C4232] text-balance">
              Alternatif Harian Bebas Plastik yang Dirancang Tahan Lama
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter kategori produk"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F6] rounded-lg border border-[#2C4232]/10 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B53] ${
                    active
                      ? 'bg-[#2C4232] text-[#FAF9F6]'
                      : 'text-[#1F2937]/75 hover:text-[#2C4232] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group bg-[#FAF9F6] border border-[#2C4232]/10 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:3 Studio Media */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`Lihat detail ${product.name}`}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4A6B53]"
                >
                  <ProductMedia product={product} />
                </button>

                {/* Product Information */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Clean Unboxed Metadata — Zero Pills */}
                    <div className="flex items-center gap-2 text-xs text-[#4A6B53] font-medium">
                      <span>{product.category}</span>
                      <span aria-hidden="true" className="text-[#2C4232]/30">
                        ·
                      </span>
                      <span className="text-[#C86D51]">{product.ecoLabel}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-[#1F2937] leading-snug">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-left hover:text-[#2C4232] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm text-[#1F2937]/70 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Aligned Price & Action Baseline */}
                  <div className="mt-6 pt-4 border-t border-[#2C4232]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                        {formatRupiah(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4232] ${
                        isAdded
                          ? 'bg-[#4A6B53] text-[#FAF9F6]'
                          : 'bg-[#2C4232] text-[#FAF9F6] hover:bg-[#C86D51]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                          <span>Ditambahkan</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                          <span>Tambah ke Keranjang</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Detail Quick-View Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2937]/50 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div
            className="bg-[#FAF9F6] border border-[#2C4232]/15 rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#EFE9DC]">
                <ProductMedia product={selectedProduct} />
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-medium text-[#4A6B53]">
                      <span>{selectedProduct.category}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#2C4232]/30">
                        ·
                      </span>
                      <span className="text-[#C86D51]">{selectedProduct.ecoLabel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      aria-label="Tutup detail produk"
                      className="w-9 h-9 -mt-1.5 -mr-1.5 inline-flex items-center justify-center rounded-lg text-[#1F2937]/60 hover:text-[#2C4232] hover:bg-[#F3EFE6] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h3
                    id="product-modal-title"
                    className="mt-2 font-display text-xl font-bold text-[#2C4232]"
                  >
                    {selectedProduct.name}
                  </h3>

                  <p className="mt-2 font-display text-2xl font-bold text-[#2C4232] tabular-nums">
                    {formatRupiah(selectedProduct.price)}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#1F2937]/80">
                    {selectedProduct.shortDesc}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#2C4232]/10 space-y-3 text-xs">
                    <div>
                      <dt className="font-semibold text-[#2C4232]">Material</dt>
                      <dd className="text-[#1F2937]/75 mt-0.5 leading-relaxed">
                        {selectedProduct.material}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#2C4232]">Cara Perawatan</dt>
                      <dd className="text-[#1F2937]/75 mt-0.5 leading-relaxed">
                        {selectedProduct.careTip}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#2C4232]">Estimasi Plastik Dicegah</dt>
                      <dd className="text-[#4A6B53] font-medium mt-0.5">
                        {selectedProduct.annualPlasticSaved}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2C4232]/10">
                  <button
                    type="button"
                    onClick={() => {
                      handleAdd(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#C86D51] transition-colors duration-150 cursor-pointer"
                  >
                    + Tambah ke Keranjang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

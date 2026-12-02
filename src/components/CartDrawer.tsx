import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatRupiah, type Product } from '../data/content';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';
type PaymentMethod = 'QRIS' | 'Transfer Bank' | 'COD (Bayar di Tempat)';

const FREE_SHIPPING_THRESHOLD = 150000;
const FLAT_SHIPPING_COST = 18000;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderSummary, setOrderSummary] = useState<{
    orderNumber: string;
    customerName: string;
    total: number;
    itemCount: number;
    paymentMethod: PaymentMethod;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost =
    items.length === 0 || qualifiesFreeShipping ? 0 : FLAT_SHIPPING_COST;
  const grandTotal = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setOrderSummary(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Mohon masukkan nama penerima yang valid.');
      return;
    }
    if (phone.trim().length < 9) {
      setFormError('Mohon masukkan nomor WhatsApp aktif (minimal 9 digit).');
      return;
    }
    if (address.trim().length < 10) {
      setFormError('Mohon lengkapi alamat pengiriman beserta kota/kecamatan.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderSummary({
      orderNumber: `BL-2026-${randomCode}`,
      customerName: customerName.trim(),
      total: grandTotal,
      itemCount: totalItems,
      paymentMethod,
    });
    setFormError(null);
    onClearCart();
    setCustomerName('');
    setPhone('');
    setAddress('');
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2937]/45 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja BumiLestari"
    >
      <aside
        className="w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#2C4232]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#2C4232]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Kembali ke keranjang"
                className="w-9 h-9 -ml-2 inline-flex items-center justify-center rounded-lg text-[#2C4232] hover:bg-[#F3EFE6] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#2C4232]">
              {step === 'cart' && `Keranjang Belanja (${totalItems})`}
              {step === 'checkout' && 'Simulasi Checkout'}
              {step === 'confirmed' && 'Pesanan Dikonfirmasi'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup keranjang belanja"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#1F2937]/65 hover:text-[#2C4232] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: Cart Items View */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F3EFE6] border-b border-[#2C4232]/10">
                <p className="text-xs font-medium text-[#2C4232]">
                  {qualifiesFreeShipping
                    ? 'Selamat! Pesanan Anda mendapatkan Gratis Ongkir Bebas Plastik.'
                    : `Tambah ${formatRupiah(remainingForFreeShipping)} lagi untuk Gratis Ongkir Bebas Plastik.`}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#FAF9F6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#4A6B53] transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3EFE6] flex items-center justify-center text-[#4A6B53] mb-4">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#2C4232]">
                    Keranjang Anda Masih Kosong
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1F2937]/70 max-w-xs leading-relaxed">
                    Mulai langkah kecil dengan memilih perlengkapan harian ramah
                    lingkungan dari katalog BumiLestari.
                  </p>
                  <a
                    href="#produk"
                    onClick={handleClose}
                    className="mt-6 inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#4A6B53] transition-colors"
                  >
                    Lihat Katalog Produk
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#2C4232]/10">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#EFE9DC] border border-[#2C4232]/10 shrink-0 flex items-center justify-center">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Leaf className="w-6 h-6 text-[#4A6B53]" strokeWidth={1.5} />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-sm font-semibold text-[#1F2937] leading-snug">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Hapus ${product.name}`}
                            className="p-1 text-[#1F2937]/45 hover:text-[#C86D51] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-[#4A6B53] mt-0.5">
                          {product.ecoLabel}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#2C4232]/20 rounded-lg bg-[#FAF9F6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Kurangi jumlah ${product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#2C4232] hover:bg-[#F3EFE6] rounded-l-lg cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold text-[#1F2937] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`Tambah jumlah ${product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#2C4232] hover:bg-[#F3EFE6] rounded-r-lg cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="font-display text-sm font-bold text-[#2C4232] tabular-nums">
                            {formatRupiah(product.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 bg-[#F3EFE6] border-t border-[#2C4232]/12 space-y-3">
                <div className="flex items-center justify-between text-sm text-[#1F2937]/75">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#1F2937]">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#1F2937]/75">
                  <span>Ongkir Kemasan Bebas Plastik</span>
                  <span className="tabular-nums font-medium text-[#4A6B53]">
                    {shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#2C4232]/12 flex items-center justify-between">
                  <span className="font-display text-base font-bold text-[#2C4232]">
                    Total Pembayaran
                  </span>
                  <span className="font-display text-xl font-bold text-[#2C4232] tabular-nums">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[48px] mt-2 px-5 py-3 rounded-lg bg-[#C86D51] text-[#FAF9F6] text-sm font-semibold hover:bg-[#b55f44] transition-colors duration-150 cursor-pointer"
                >
                  Lanjut ke Simulasi Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: Checkout Simulation Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            noValidate
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <p className="text-xs text-[#4A6B53] bg-[#F3EFE6] rounded-lg px-3.5 py-2.5">
                Semua pesanan dikemas 100% tanpa bubble wrap plastik menggunakan
                kardus daur ulang dan selotip kertas kraft.
              </p>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#2C4232] mb-1.5"
                >
                  Nama Penerima
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Raka Mahendra"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF9F6] border border-[#2C4232]/20 text-sm focus:outline-none focus:border-[#4A6B53]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-[#2C4232] mb-1.5"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF9F6] border border-[#2C4232]/20 text-sm tabular-nums focus:outline-none focus:border-[#4A6B53]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#2C4232] mb-1.5"
                >
                  Alamat Pengiriman Lengkap
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nama jalan, nomor rumah, kecamatan, kota, dan kode pos"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#2C4232]/20 text-sm focus:outline-none focus:border-[#4A6B53] resize-none"
                />
              </div>

              <div>
                <p className="block text-xs font-semibold text-[#2C4232] mb-2">
                  Metode Pembayaran
                </p>
                <div className="space-y-2">
                  {(
                    [
                      'QRIS',
                      'Transfer Bank',
                      'COD (Bayar di Tempat)',
                    ] as PaymentMethod[]
                  ).map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        paymentMethod === method
                          ? 'bg-[#F3EFE6] border-[#4A6B53]'
                          : 'bg-[#FAF9F6] border-[#2C4232]/15 hover:bg-[#F3EFE6]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="accent-[#2C4232]"
                      />
                      <span className="text-sm font-medium text-[#1F2937]">
                        {method}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#B43C29] bg-[#C86D51]/10 border border-[#C86D51]/30 rounded-lg px-3.5 py-2.5"
                >
                  {formError}
                </p>
              )}
            </div>

            <div className="px-6 py-5 bg-[#F3EFE6] border-t border-[#2C4232]/12 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#1F2937]/75">
                  Total ({totalItems} item)
                </span>
                <span className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#4A6B53] transition-colors cursor-pointer"
              >
                Konfirmasi Pesanan
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Order Confirmed Receipt */}
        {step === 'confirmed' && orderSummary && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#4A6B53]/15 text-[#2C4232] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-6 h-6" strokeWidth={2} />
              </div>

              <p className="text-xs font-semibold text-[#4A6B53] tabular-nums">
                Pesanan #{orderSummary.orderNumber} Dikonfirmasi
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#2C4232]">
                Terima Kasih, {orderSummary.customerName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1F2937]/75">
                Simulasi pesanan Anda telah berhasil dicatat. Tim pengemasan
                bebas plastik BumiLestari sedang menyiapkan paket Anda.
              </p>

              <dl className="mt-6 bg-[#F3EFE6] border border-[#2C4232]/10 rounded-xl p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#1F2937]/70">Nomor Pesanan</dt>
                  <dd className="font-semibold text-[#2C4232] tabular-nums">
                    #{orderSummary.orderNumber}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#1F2937]/70">Jumlah Produk</dt>
                  <dd className="font-semibold text-[#1F2937] tabular-nums">
                    {orderSummary.itemCount} item
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#1F2937]/70">Metode Pembayaran</dt>
                  <dd className="font-semibold text-[#1F2937]">
                    {orderSummary.paymentMethod}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#2C4232]/10 flex items-center justify-between">
                  <dt className="font-semibold text-[#2C4232]">Total</dt>
                  <dd className="font-display text-lg font-bold text-[#2C4232] tabular-nums">
                    {formatRupiah(orderSummary.total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#4A6B53]">
                Kontribusi Anda: Pilihan produk hari ini diperkirakan membantu
                mencegah puluhan hingga ratusan sampah plastik sekali pakai
                dalam setahun ke depan.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full min-h-[46px] mt-8 px-5 py-3 rounded-lg bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold hover:bg-[#4A6B53] transition-colors cursor-pointer"
            >
              Kembali ke BumiLestari
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

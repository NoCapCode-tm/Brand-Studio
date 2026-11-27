import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, formatInr } from '../data/catalog';
import { SeoHead } from '../seo/SeoHead';

const INDIAN_STATES = [
  'Uttar Pradesh',
  'Delhi NCR',
  'Maharashtra',
  'Karnataka',
  'Gujarat',
  'Rajasthan',
  'Telangana',
  'Tamil Nadu',
  'West Bengal',
  'Punjab',
  'Haryana',
];

export function CheckoutPage() {
  const { cart, subtotalInr, discountInr, shippingInr, clearCart, promoCode } = useStore();

  const [shippingMethod, setShippingMethod] = useState<'express' | 'agra-sameday' | 'pickup'>(
    'express'
  );
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Agra',
    state: 'Uttar Pradesh',
    pincode: '282001',
    upiId: '',
  });

  const finalShipping =
    shippingMethod === 'pickup' ? 0 : shippingMethod === 'agra-sameday' ? 0 : shippingInr;
  const finalTotal = Math.max(0, subtotalInr - discountInr) + finalShipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderNum = `BSA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced(orderNum);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <>
        <SeoHead
          title="Order Confirmed — Brand Studio Agra"
          description="Your Brand Studio Agra order has been placed."
          noIndex
        />
        <section className="bg-white py-20 sm:py-28">
          <div className="bs-container max-w-2xl text-center space-y-6">
            <div className="w-14 h-14 bg-[#0A0A0A] text-white flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <p className="bs-eyebrow">ORDER CONFIRMED</p>
            <h1 className="bs-display-section text-[#0A0A0A]">Thank you, {form.fullName || 'Guest'}.</h1>
            <p className="text-sm text-[#52504C] leading-relaxed">
              Your atelier order <strong className="text-[#0A0A0A]">{orderPlaced}</strong> is
              confirmed. Dispatch &amp; tracking updates will be sent to{' '}
              <span className="text-[#0A0A0A] underline">{form.email}</span>.
            </p>
            <div className="p-6 bg-[#F7F5F2] border border-[#E5E5E3] text-xs text-[#3A3834] space-y-1.5">
              <p>
                <strong>Fulfillment:</strong>{' '}
                {shippingMethod === 'pickup'
                  ? 'Ready for pickup at 14/28 Taj Road, Sadar Bazar, Agra'
                  : shippingMethod === 'agra-sameday'
                    ? 'Same-Day Hand Courier within Agra'
                    : `Pan-India Express Insured Delivery to ${form.city}, ${form.state}`}
              </p>
              <p>
                <strong>Concierge Support:</strong> {BRAND_INFO.phone} • {BRAND_INFO.email}
              </p>
            </div>
            <div className="pt-4">
              <Link
                to="/shop"
                className="inline-block px-8 py-4 bg-[#0A0A0A] text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#242424] transition-colors"
              >
                CONTINUE EXPLORING
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Checkout — Brand Studio Agra"
        description="Complete your Brand Studio Agra order with UPI, Card, or Cash on Delivery across India."
        noIndex
      />

      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-8 sm:py-12">
        <div className="bs-container flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.18em] uppercase text-[#6E6B66] hover:text-[#0A0A0A] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> BACK TO COLLECTION
            </Link>
            <h1 className="bs-display-sub text-[#0A0A0A]">Atelier Checkout</h1>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#52504C]">
            <Lock className="w-3.5 h-3.5 text-[#0A0A0A]" />
            <span>256-Bit Encrypted Checkout</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="bs-container">
          {cart.length === 0 ? (
            <div className="py-16 text-center border border-[#E5E5E3] bg-[#F7F5F2] max-w-2xl mx-auto p-8">
              <p className="text-lg text-[#0A0A0A]">Your shopping bag is currently empty.</p>
              <p className="text-xs text-[#6E6B66] mt-2">
                Select garments from our collection before proceeding to checkout.
              </p>
              <Link
                to="/shop"
                className="inline-block mt-6 px-8 py-3.5 bg-[#0A0A0A] text-white text-[11px] tracking-[0.2em] uppercase"
              >
                SHOP COLLECTION
              </Link>
            </div>
          ) : (
            <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              {/* Left Form */}
              <div className="lg:col-span-7 space-y-10">
                {/* 1. Delivery Details */}
                <div className="space-y-5">
                  <p className="bs-eyebrow">01 / CLIENT &amp; SHIPPING DETAILS</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Vikramaditya Singh"
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="client@domain.com"
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={form.pincode}
                        onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                      Street Address &amp; Landmark *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Apartment, Suite, Street, Locality"
                      className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        State *
                      </label>
                      <select
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none bg-white"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Method */}
                <div className="space-y-4 pt-4 border-t border-[#E5E5E3]">
                  <p className="bs-eyebrow">02 / DELIVERY PREFERENCE</p>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      {
                        id: 'express',
                        title: 'Pan-India Express Insured Courier (2–5 Days)',
                        price: shippingInr === 0 ? 'COMPLIMENTARY' : formatInr(shippingInr),
                      },
                      {
                        id: 'agra-sameday',
                        title: 'Agra Same-Day Atelier Hand Courier (Agra Pin Codes)',
                        price: 'COMPLIMENTARY',
                      },
                      {
                        id: 'pickup',
                        title: 'Collect & Try On at Brand Studio Agra (14/28 Taj Road)',
                        price: 'COMPLIMENTARY',
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`p-4 border flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                          shippingMethod === opt.id
                            ? 'border-[#0A0A0A] bg-[#F7F5F2]'
                            : 'border-[#E5E5E3]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === opt.id}
                            onChange={() =>
                              setShippingMethod(opt.id as 'express' | 'agra-sameday' | 'pickup')
                            }
                            className="accent-[#0A0A0A]"
                          />
                          <span className="text-xs sm:text-sm text-[#0A0A0A]">{opt.title}</span>
                        </div>
                        <span className="text-[11px] tracking-[0.14em] uppercase font-medium">
                          {opt.price}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 3. Payment Method */}
                <div className="space-y-4 pt-4 border-t border-[#E5E5E3]">
                  <p className="bs-eyebrow">03 / PAYMENT METHOD</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'upi', label: 'UPI (GPay / PhonePe)' },
                      { id: 'card', label: 'Credit / Debit Card' },
                      { id: 'cod', label: 'Cash on Delivery' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id as 'upi' | 'card' | 'cod')}
                        className={`p-4 border text-left text-xs tracking-[0.12em] uppercase font-medium transition-colors ${
                          paymentMethod === pm.id
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-white text-[#0A0A0A] border-[#E5E5E3] hover:border-[#0A0A0A]'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="pt-2">
                      <label className="text-[11px] tracking-[0.14em] uppercase text-[#6E6B66] block mb-1.5">
                        UPI ID (Optional for instant collect request)
                      </label>
                      <input
                        type="text"
                        value={form.upiId}
                        onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                        placeholder="name@okaxis"
                        className="w-full sm:max-w-sm border border-[#D8D5CE] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Right Order Summary */}
              <div className="lg:col-span-5">
                <div className="border border-[#E5E5E3] bg-[#F7F5F2] p-6 sm:p-8 sticky top-28 space-y-6">
                  <h2 className="text-lg font-medium text-[#0A0A0A]">
                    Order Summary ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
                  </h2>

                  <div className="divide-y divide-[#E3DFD7] max-h-80 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.size}`} className="py-3.5 flex gap-3.5">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-14 h-18 object-cover bg-[#ECEAE6]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#0A0A0A] truncate">
                            {item.product.name}
                          </p>
                          <p className="text-[11px] text-[#6E6B66]">
                            Size {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className="text-xs font-medium tabular-nums">
                          {formatInr(item.product.priceInr * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-[#DCD8CF] pt-4 text-xs">
                    <div className="flex justify-between text-[#52504C]">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-[#0A0A0A]">{formatInr(subtotalInr)}</span>
                    </div>
                    {discountInr > 0 && (
                      <div className="flex justify-between text-[#2D5A3D]">
                        <span>Promo ({promoCode.toUpperCase()})</span>
                        <span className="tabular-nums">−{formatInr(discountInr)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#52504C]">
                      <span>Shipping</span>
                      <span className="tabular-nums text-[#0A0A0A]">
                        {finalShipping === 0 ? 'COMPLIMENTARY' : formatInr(finalShipping)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-[#DCD8CF] text-base font-medium text-[#0A0A0A]">
                      <span>Total Payable</span>
                      <span className="tabular-nums">{formatInr(finalTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#0A0A0A] text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#262626] transition-colors"
                  >
                    PLACE ATELIER ORDER — {formatInr(finalTotal)}
                  </button>

                  <p className="flex items-center justify-center gap-2 text-[11px] text-[#6E6B66]">
                    <ShieldCheck className="w-4 h-4 text-[#0A0A0A]" />
                    <span>14-day complimentary Agra or pan-India exchange</span>
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

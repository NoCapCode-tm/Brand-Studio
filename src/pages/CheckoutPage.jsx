import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, formatInr } from '../data/catalog';
import { LuxurySelect } from '../components/LuxurySelect';
import { SeoHead } from '../seo/SeoHead';
import styles from './CheckoutPage.module.css';

const STATE_OPTIONS = [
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
].map((state) => ({ value: state, label: state }));

export function CheckoutPage() {
  const { cart, subtotalInr, discountInr, shippingInr, clearCart, promoCode } = useStore();

  const [shippingMethod, setShippingMethod] = useState('express');
  const [paymentMethod, setPaymentMethod] = useState('nfc');
  const [orderPlaced, setOrderPlaced] = useState(null);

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

  const handleCheckout = (e) => {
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
        <section className={styles.confirmSection}>
          <div className={`bs-container ${styles.confirmBox}`}>
            <div className={styles.confirmIcon}>
              <Check className="bs-icon-lg" />
            </div>
            <p className="bs-eyebrow">ORDER CONFIRMED</p>
            <h1 className="bs-display-section">Thank you, {form.fullName || 'Guest'}.</h1>
            <p className={styles.confirmCopy}>
              Your order <strong>{orderPlaced}</strong> is confirmed. Updates will be sent to{' '}
              <u>{form.email}</u>.
            </p>
            <div className={styles.confirmDetails}>
              <p>
                <strong>Fulfillment:</strong>{' '}
                {shippingMethod === 'pickup'
                  ? `Ready for pickup at ${BRAND_INFO.address.street}, ${BRAND_INFO.address.city}`
                  : shippingMethod === 'agra-sameday'
                    ? 'Same-Day Hand Courier within Agra'
                    : `Pan-India Express Insured Delivery to ${form.city}, ${form.state}`}
              </p>
              <p>
                <strong>Phone / WhatsApp / DM:</strong> {BRAND_INFO.phone}
              </p>
            </div>
            <Link to="/shop" className={styles.continueBtn}>
              CONTINUE EXPLORING
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Checkout — Brand Studio Agra"
        description="Complete your Brand Studio Agra order using credit cards, debit cards, or NFC mobile payments."
        noIndex
      />

      <section className={styles.headerBand}>
        <div className={`bs-container ${styles.headerInner}`}>
          <div>
            <Link to="/shop" className={styles.backLink}>
              <ArrowLeft className="bs-icon-xs" /> BACK TO COLLECTION
            </Link>
            <h1 className="bs-display-sub">Atelier Checkout</h1>
          </div>
          <div className={styles.secureBadge}>
            <Lock className="bs-icon-xs" />
            <span>256-Bit Encrypted Checkout</span>
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className="bs-container">
          {cart.length === 0 ? (
            <div className={styles.emptyCard}>
              <p className={styles.emptyTitle}>Your shopping bag is currently empty.</p>
              <p className={styles.emptySub}>
                Select garments from our collection before proceeding to checkout.
              </p>
              <Link to="/shop" className={styles.shopBtn}>
                SHOP COLLECTION
              </Link>
            </div>
          ) : (
            <form onSubmit={handleCheckout} className={styles.checkoutGrid}>
              <div className={styles.formCol}>
                <div className={styles.stepBlock}>
                  <p className="bs-eyebrow">01 / CLIENT &amp; SHIPPING DETAILS</p>
                  <div className={styles.fieldGrid}>
                    <div>
                      <label className={styles.label}>Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Vikramaditya Singh"
                        className={styles.input}
                      />
                    </div>
                    <div>
                      <label className={styles.label}>Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="client@domain.com"
                        className={styles.input}
                      />
                    </div>
                    <div>
                      <label className={styles.label}>Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 84494 53335"
                        className={styles.input}
                      />
                    </div>
                    <div>
                      <label className={styles.label}>PIN Code *</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={form.pincode}
                        onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={styles.label}>Street Address &amp; Landmark *</label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Apartment, Suite, Street, Locality"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldGrid}>
                    <div>
                      <label className={styles.label}>City *</label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className={styles.input}
                      />
                    </div>
                    <div>
                      <span className={styles.label}>State *</span>
                      <LuxurySelect
                        id="checkout-state"
                        label="State"
                        value={form.state}
                        options={STATE_OPTIONS}
                        onChange={(val) => setForm({ ...form, state: val })}
                        variant="box"
                      />
                    </div>
                  </div>
                </div>

                <div className={`${styles.stepBlock} ${styles.stepDivider}`}>
                  <p className="bs-eyebrow">02 / DELIVERY PREFERENCE</p>
                  <div className={styles.radioStack}>
                    {[
                      {
                        id: 'express',
                        title: 'Pan-India Express Insured Courier (2–5 Days)',
                        price: shippingInr === 0 ? 'COMPLIMENTARY' : formatInr(shippingInr),
                      },
                      {
                        id: 'agra-sameday',
                        title: 'Agra Same-Day Hand Courier (Agra Pin Codes)',
                        price: 'COMPLIMENTARY',
                      },
                      {
                        id: 'pickup',
                        title:
                          'Collect & Try On at Brand Studio (25/34 A/15, Fatehabad Rd, Tajganj)',
                        price: 'COMPLIMENTARY',
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`${styles.radioCard} ${
                          shippingMethod === opt.id ? styles.radioCardActive : ''
                        }`}
                      >
                        <div className={styles.radioLeft}>
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === opt.id}
                            onChange={() => setShippingMethod(opt.id)}
                            className={styles.radioInput}
                          />
                          <span className={styles.radioText}>{opt.title}</span>
                        </div>
                        <span className={styles.radioPrice}>{opt.price}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className={`${styles.stepBlock} ${styles.stepDivider}`}>
                  <p className="bs-eyebrow">03 / PAYMENT METHOD</p>
                  <div className={styles.paymentGrid}>
                    {[
                      { id: 'nfc', label: 'NFC Mobile / Tap & Pay' },
                      { id: 'card', label: 'Credit / Debit Card' },
                      { id: 'cod', label: 'Pay at Tajganj Store' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`${styles.paymentBtn} ${
                          paymentMethod === pm.id ? styles.paymentBtnActive : ''
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'nfc' && (
                    <div className={styles.nfcBox}>
                      <label className={styles.label}>
                        Mobile / NFC Payment Handle (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.upiId}
                        onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                        placeholder="8449453335 / NFC Tap Ready"
                        className={styles.input}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className={styles.summaryCard}>
                  <h2 className={styles.summaryTitle}>
                    Order Summary ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
                  </h2>

                  <div className={styles.summaryItems}>
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.size}`} className={styles.summaryItem}>
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className={styles.summaryThumb}
                        />
                        <div className={styles.summaryMeta}>
                          <p className={styles.summaryName}>{item.product.name}</p>
                          <p className={styles.summarySize}>
                            Size {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className={styles.summaryPrice}>
                          {formatInr(item.product.priceInr * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className={styles.totalsBlock}>
                    <div className={styles.totalRow}>
                      <span>Subtotal</span>
                      <span className={styles.totalVal}>{formatInr(subtotalInr)}</span>
                    </div>
                    {discountInr > 0 && (
                      <div className={styles.discountRow}>
                        <span>Promo ({promoCode.toUpperCase()})</span>
                        <span className={styles.totalVal}>−{formatInr(discountInr)}</span>
                      </div>
                    )}
                    <div className={styles.totalRow}>
                      <span>Shipping</span>
                      <span className={styles.totalVal}>
                        {finalShipping === 0 ? 'COMPLIMENTARY' : formatInr(finalShipping)}
                      </span>
                    </div>
                    <div className={styles.grandTotal}>
                      <span>Total Payable</span>
                      <span className={styles.totalVal}>{formatInr(finalTotal)}</span>
                    </div>
                  </div>

                  <button type="submit" className={styles.placeOrderBtn}>
                    PLACE ATELIER ORDER — {formatInr(finalTotal)}
                  </button>

                  <p className={styles.payNote}>
                    <ShieldCheck className="bs-icon-md" />
                    <span>Credit Cards, Debit Cards &amp; NFC Mobile Payments Accepted</span>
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

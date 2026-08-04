import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle,
  CreditCard,
  Lock,
  Package,
  Truck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { generateOrderId, formatPrice } from '../utils/helpers';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const STEPS = ['Shipping', 'Payment', 'Confirm'];

const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [orderId, setOrderId] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: '',
  });
  const [errors, setErrors] = useState({});

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  useEffect(() => {
    if (cart.length === 0 && !orderId) {
      navigate('/cart');
    }
  }, [cart.length, orderId, navigate]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateStep0 = () => {
    const nextErrors = {};
    if (!form.firstName) nextErrors.firstName = 'Required';
    if (!form.lastName) nextErrors.lastName = 'Required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Valid email required';
    if (!form.address) nextErrors.address = 'Required';
    if (!form.city) nextErrors.city = 'Required';
    if (!form.zip) nextErrors.zip = 'Required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length < 16) {
      nextErrors.cardNumber = 'Valid card number required';
    }
    if (!form.expiry) nextErrors.expiry = 'Required';
    if (!form.cvv || form.cvv.length < 3) nextErrors.cvv = '3-4 digits required';
    if (!form.cardName) nextErrors.cardName = 'Required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return;
    if (step === 1 && !validateStep1()) return;
    if (step < 2) setStep((current) => current + 1);
  };

  const handlePlaceOrder = () => {
    const nextOrderId = generateOrderId();
    setOrderId(nextOrderId);

    const savedOrders = getFromStorage(STORAGE_KEYS.ORDERS, []);
    saveToStorage(STORAGE_KEYS.ORDERS, [
      {
        id: nextOrderId,
        items: cart,
        total,
        date: new Date().toISOString(),
        status: 'Processing',
      },
      ...savedOrders,
    ]);

    clearCart();
    setStep(3);
  };

  const Field = ({ label, name, type = 'text', placeholder, half }) => (
    <div className={half ? 'col-span-1' : 'col-span-2'}>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={form[name]}
        onChange={(event) => {
          if (name === 'cardNumber') {
            const digits = event.target.value.replace(/\D/g, '').slice(0, 16);
            const formatted = digits.match(/.{1,4}/g)?.join(' ') || digits;
            setForm((prev) => ({ ...prev, cardNumber: formatted }));
            setErrors((prev) => ({ ...prev, cardNumber: '' }));
            return;
          }

          if (name === 'expiry') {
            const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
            const formatted = digits.length >= 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
            setForm((prev) => ({ ...prev, expiry: formatted }));
            setErrors((prev) => ({ ...prev, expiry: '' }));
            return;
          }

          update(event);
        }}
        className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-sky-500/30"
        style={{
          background: 'var(--bg-secondary)',
          borderColor: errors[name] ? '#ef4444' : 'var(--border-color)',
          color: 'var(--text-primary)',
        }}
      />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  if (step === 3) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center px-6 max-w-md">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}>
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
            >
              <CheckCircle size={48} color="white" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
              Order Confirmed!
            </h2>
            <p className="text-base mb-2" style={{ color: 'var(--text-secondary)' }}>
              Thank you for your order!
            </p>
            <div
              className="inline-block px-4 py-2 rounded-xl mb-6"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Order ID
              </p>
              <p className="font-mono font-bold" style={{ color: '#0ea5e9' }}>
                #{orderId}
              </p>
            </div>
            <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
              A confirmation will be sent to {form.email}. Your order will arrive in 3-5 business days.
            </p>
            <div className="flex gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="px-6 py-3 rounded-xl font-semibold text-sm border"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--bg-card)' }}
              >
                Go Home
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/products')}
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                Shop More
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>
          Checkout
        </h1>

        <div className="flex items-center gap-3 mb-10">
          {STEPS.map((label, index) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                  style={{
                    background:
                      index <= step
                        ? 'linear-gradient(135deg, #0ea5e9, #8b5cf6)'
                        : 'var(--border-color)',
                    color: index <= step ? '#fff' : 'var(--text-muted)',
                  }}
                >
                  {index < step ? 'OK' : index + 1}
                </div>
                <span
                  className="text-sm font-medium hidden sm:block"
                  style={{ color: index === step ? 'var(--text-primary)' : 'var(--text-muted)' }}
                >
                  {label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className="flex-1 h-0.5 w-8 sm:w-16"
                  style={{ background: index < step ? '#0ea5e9' : 'var(--border-color)' }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-2 mb-6">
                      <Truck size={20} style={{ color: '#0ea5e9' }} />
                      <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        Shipping Address
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="First Name" name="firstName" placeholder="John" half />
                      <Field label="Last Name" name="lastName" placeholder="Doe" half />
                      <Field label="Email" name="email" type="email" placeholder="john@email.com" />
                      <Field label="Phone" name="phone" placeholder="+1 (555) 000-0000" half />
                      <Field label="Country" name="country" placeholder="US" half />
                      <Field label="Address" name="address" placeholder="123 Main Street" />
                      <Field label="City" name="city" placeholder="New York" half />
                      <Field label="State" name="state" placeholder="NY" half />
                      <Field label="ZIP Code" name="zip" placeholder="10001" half />
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-2 mb-6">
                      <CreditCard size={20} style={{ color: '#0ea5e9' }} />
                      <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        Payment Details
                      </h2>
                    </div>
                    <div className="flex items-center gap-2 mb-5 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
                      <Lock size={14} color="#10b981" />
                      <span className="text-xs font-medium" style={{ color: '#10b981' }}>
                        Your payment info is safe and encrypted
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Card Number" name="cardNumber" placeholder="1234 5678 9012 3456" />
                      <Field label="Cardholder Name" name="cardName" placeholder="John Doe" />
                      <Field label="Expiry Date" name="expiry" placeholder="MM/YY" half />
                      <Field label="CVV" name="cvv" placeholder="123" half />
                    </div>
                    <div className="flex gap-3 mt-4">
                      {['VISA', 'MC', 'AMEX', 'PayPal'].map((brand) => (
                        <div
                          key={brand}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold border"
                          style={{
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-muted)',
                            background: 'var(--bg-secondary)',
                          }}
                        >
                          {brand}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-2 mb-6">
                      <Package size={20} style={{ color: '#0ea5e9' }} />
                      <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        Review Order
                      </h2>
                    </div>
                    <div className="space-y-3 mb-6">
                      {cart.map((item) => (
                        <div
                          key={`${item.id}-${item.selectedSize}`}
                          className="flex items-center gap-3 p-3 rounded-xl"
                          style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                          <img src={item.thumbnail} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                              {item.name}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              Qty: {item.quantity} x {formatPrice(item.price)}
                            </p>
                          </div>
                          <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                      <p className="text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                        Shipping To
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.state} {form.zip}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-3 mt-8">
                {step > 0 && (
                  <button
                    onClick={() => setStep((current) => current - 1)}
                    className="px-6 py-3 rounded-xl text-sm font-semibold border transition-all"
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--bg-secondary)' }}
                  >
                    Back
                  </button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={step < 2 ? handleNext : handlePlaceOrder}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white text-sm"
                  style={{
                    background:
                      step === 2
                        ? 'linear-gradient(135deg, #10b981, #059669)'
                        : 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                  }}
                >
                  {step === 2 ? 'Place Order' : `Continue to ${STEPS[step + 1]}`}
                </motion.button>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-2xl p-5 sticky top-24" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Order Summary
              </h3>
              <div className="space-y-2 mb-4">
                {cart.slice(0, 3).map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                    <span className="line-clamp-1 flex-1 mr-2" style={{ color: 'var(--text-secondary)' }}>
                      {item.name} x{item.quantity}
                    </span>
                    <span style={{ color: 'var(--text-primary)' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                {cart.length > 3 && (
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    +{cart.length - 3} more items
                  </p>
                )}
              </div>
              <div className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span style={{ color: 'var(--text-primary)' }}>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                  <span style={{ color: shipping === 0 ? '#10b981' : 'var(--text-primary)' }}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Tax</span>
                  <span style={{ color: 'var(--text-primary)' }}>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                  <span style={{ color: 'var(--text-primary)' }}>Total</span>
                  <span style={{ color: '#0ea5e9' }}>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

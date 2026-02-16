'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Shield,
  CreditCard,
  Smartphone,
  MapPin,
  Calendar,
  Users,
  Star,
  ChevronDown,
  Loader2,
  Check,
} from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { getPropertyBySlug } from '@/data/properties';
import {
  formatCurrency,
  calculateNights,
  formatDate,
  generateBookingId,
  cn,
} from '@/lib/utils';
import type { PaymentMethod, MobileMoneyProvider, BookingDetails } from '@/types';

export default function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const propertySlug = searchParams.get('property') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guestsParam = parseInt(searchParams.get('guests') || '1', 10);

  const property = getPropertyBySlug(propertySlug);

  // Form state
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState<string | undefined>('+256');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile_money');
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState<MobileMoneyProvider>('mtn');
  const [mobileMoneyPhone, setMobileMoneyPhone] = useState<string | undefined>('+256');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Computed values
  const nights = useMemo(() => {
    if (checkIn && checkOut) return calculateNights(checkIn, checkOut);
    return 1;
  }, [checkIn, checkOut]);

  const subtotal = property ? property.pricePerNight * nights : 0;
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + serviceFee;

  // Redirect if missing data
  useEffect(() => {
    if (!property || !checkIn || !checkOut) {
      router.push('/properties');
    }
  }, [property, checkIn, checkOut, router]);

  if (!property) return null;

  // Card number formatting
  const handleCardNumberChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 16);
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  // Card expiry formatting
  const handleCardExpiryChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 3) {
      setCardExpiry(`${cleaned.slice(0, 2)}/${cleaned.slice(2)}`);
    } else {
      setCardExpiry(cleaned);
    }
  };

  // Validation
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!guestName.trim()) newErrors.guestName = 'Full name is required';
    if (!guestEmail.trim()) newErrors.guestEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(guestEmail)) newErrors.guestEmail = 'Invalid email address';
    if (!guestPhone || guestPhone.length < 10) newErrors.guestPhone = 'Phone number is required';

    if (paymentMethod === 'mobile_money') {
      if (!mobileMoneyPhone || mobileMoneyPhone.length < 10)
        newErrors.mobileMoneyPhone = 'Mobile money number is required';
    } else {
      if (cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Valid card number is required';
      if (cardExpiry.length < 5) newErrors.cardExpiry = 'Valid expiry is required';
      if (cardCvv.length < 3) newErrors.cardCvv = 'Valid CVV is required';
      if (!cardName.trim()) newErrors.cardName = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const booking: BookingDetails = {
      bookingId: generateBookingId(),
      propertyId: property.id,
      propertyTitle: property.title,
      propertySlug: property.slug,
      propertyImage: property.images[0],
      suburb: property.suburb,
      checkIn,
      checkOut,
      nights,
      guests: guestsParam,
      pricePerNight: property.pricePerNight,
      subtotal,
      serviceFee,
      total,
      paymentMethod,
      mobileMoneyProvider: paymentMethod === 'mobile_money' ? mobileMoneyProvider : undefined,
      phoneNumber: paymentMethod === 'mobile_money' ? mobileMoneyPhone : undefined,
      cardLast4: paymentMethod === 'card' ? cardNumber.replace(/\s/g, '').slice(-4) : undefined,
      guestName,
      guestEmail,
      guestPhone: guestPhone || '',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    // Store in sessionStorage for confirmation page
    sessionStorage.setItem('lastBooking', JSON.stringify(booking));
    router.push('/booking/confirmation');
  };

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back to property</span>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-3xl md:text-4xl font-bold text-text mb-8"
        >
          Complete Your Booking
        </motion.h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-8">
              {/* Guest Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-bg-card border border-border rounded-2xl p-6"
              >
                <h2 className="font-heading text-xl font-semibold text-text mb-6">Guest Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary block mb-1.5">
                      Full Name <span className="text-warning">*</span>
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Enter your full name"
                      className={cn(
                        'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none',
                        errors.guestName ? 'border-warning' : 'border-border'
                      )}
                    />
                    {errors.guestName && <p className="text-warning text-xs mt-1">{errors.guestName}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-text-secondary block mb-1.5">
                        Email Address <span className="text-warning">*</span>
                      </label>
                      <input
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={cn(
                          'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none',
                          errors.guestEmail ? 'border-warning' : 'border-border'
                        )}
                      />
                      {errors.guestEmail && <p className="text-warning text-xs mt-1">{errors.guestEmail}</p>}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-text-secondary block mb-1.5">
                        Phone Number <span className="text-warning">*</span>
                      </label>
                      <PhoneInput
                        international
                        defaultCountry="UG"
                        value={guestPhone}
                        onChange={setGuestPhone}
                        className={cn(
                          'phone-input-custom w-full px-4 py-3 rounded-xl border bg-bg-card text-text transition-all duration-200',
                          errors.guestPhone ? 'border-warning' : 'border-border'
                        )}
                      />
                      {errors.guestPhone && <p className="text-warning text-xs mt-1">{errors.guestPhone}</p>}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-bg-card border border-border rounded-2xl p-6"
              >
                <h2 className="font-heading text-xl font-semibold text-text mb-6">Payment Method</h2>

                {/* Method Tabs */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mobile_money')}
                    className={cn(
                      'flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                      paymentMethod === 'mobile_money'
                        ? 'border-primary bg-primary/5 shadow-sm'
                        : 'border-border hover:border-text-muted'
                    )}
                  >
                    <Smartphone size={20} className={paymentMethod === 'mobile_money' ? 'text-primary' : 'text-text-muted'} />
                    <span className={cn('font-medium', paymentMethod === 'mobile_money' ? 'text-primary' : 'text-text-secondary')}>
                      Mobile Money
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={cn(
                      'flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                      paymentMethod === 'card'
                        ? 'border-primary bg-primary/5 shadow-sm'
                        : 'border-border hover:border-text-muted'
                    )}
                  >
                    <CreditCard size={20} className={paymentMethod === 'card' ? 'text-primary' : 'text-text-muted'} />
                    <span className={cn('font-medium', paymentMethod === 'card' ? 'text-primary' : 'text-text-secondary')}>
                      Credit / Debit Card
                    </span>
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {paymentMethod === 'mobile_money' ? (
                    <motion.div
                      key="mobile_money"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Provider Selection */}
                      <div>
                        <label className="text-sm font-medium text-text-secondary block mb-2">Provider</label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setMobileMoneyProvider('mtn')}
                            className={cn(
                              'flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                              mobileMoneyProvider === 'mtn'
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover:border-text-muted'
                            )}
                          >
                            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                              <span className="text-black font-bold text-xs">MTN</span>
                            </div>
                            <div className="text-left">
                              <p className="font-medium text-text text-sm">MTN MoMo</p>
                              <p className="text-text-muted text-xs">Mobile Money</p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setMobileMoneyProvider('airtel')}
                            className={cn(
                              'flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                              mobileMoneyProvider === 'airtel'
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover:border-text-muted'
                            )}
                          >
                            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                              <span className="text-white font-bold text-xs">AT</span>
                            </div>
                            <div className="text-left">
                              <p className="font-medium text-text text-sm">Airtel Money</p>
                              <p className="text-text-muted text-xs">Mobile Money</p>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Mobile Money Phone */}
                      <div>
                        <label className="text-sm font-medium text-text-secondary block mb-1.5">
                          {mobileMoneyProvider === 'mtn' ? 'MTN MoMo' : 'Airtel Money'} Number <span className="text-warning">*</span>
                        </label>
                        <PhoneInput
                          international
                          defaultCountry="UG"
                          value={mobileMoneyPhone}
                          onChange={setMobileMoneyPhone}
                          className={cn(
                            'phone-input-custom w-full px-4 py-3 rounded-xl border bg-bg-card text-text transition-all duration-200',
                            errors.mobileMoneyPhone ? 'border-warning' : 'border-border'
                          )}
                        />
                        {errors.mobileMoneyPhone && (
                          <p className="text-warning text-xs mt-1">{errors.mobileMoneyPhone}</p>
                        )}
                        <p className="text-text-muted text-xs mt-2">
                          A payment prompt will be sent to this number. Approve on your phone to complete the payment.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-sm font-medium text-text-secondary block mb-1.5">
                          Card Number <span className="text-warning">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => handleCardNumberChange(e.target.value)}
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            className={cn(
                              'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none pr-12',
                              errors.cardNumber ? 'border-warning' : 'border-border'
                            )}
                          />
                          <CreditCard size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        </div>
                        {errors.cardNumber && <p className="text-warning text-xs mt-1">{errors.cardNumber}</p>}
                      </div>

                      <div>
                        <label className="text-sm font-medium text-text-secondary block mb-1.5">
                          Cardholder Name <span className="text-warning">*</span>
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Name on card"
                          className={cn(
                            'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none',
                            errors.cardName ? 'border-warning' : 'border-border'
                          )}
                        />
                        {errors.cardName && <p className="text-warning text-xs mt-1">{errors.cardName}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-text-secondary block mb-1.5">
                            Expiry Date <span className="text-warning">*</span>
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => handleCardExpiryChange(e.target.value)}
                            placeholder="MM/YY"
                            maxLength={5}
                            className={cn(
                              'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none',
                              errors.cardExpiry ? 'border-warning' : 'border-border'
                            )}
                          />
                          {errors.cardExpiry && <p className="text-warning text-xs mt-1">{errors.cardExpiry}</p>}
                        </div>

                        <div>
                          <label className="text-sm font-medium text-text-secondary block mb-1.5">
                            CVV <span className="text-warning">*</span>
                          </label>
                          <input
                            type="text"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="123"
                            maxLength={4}
                            className={cn(
                              'w-full px-4 py-3 rounded-xl border bg-bg-card text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none',
                              errors.cardCvv ? 'border-warning' : 'border-border'
                            )}
                          />
                          {errors.cardCvv && <p className="text-warning text-xs mt-1">{errors.cardCvv}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Security Note */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-success/10 border border-success/20"
              >
                <Shield size={20} className="text-success shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-text text-sm">Secure Payment</p>
                  <p className="text-text-secondary text-xs mt-0.5">
                    Your payment information is encrypted and secure. We never store your full card details.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-bg-card border border-border rounded-2xl p-6 lg:sticky lg:top-24"
              >
                <h2 className="font-heading text-xl font-semibold text-text mb-6">Booking Summary</h2>

                {/* Property Card */}
                <div className="flex gap-4 mb-6 pb-6 border-b border-border">
                  <div className="relative w-24 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-text text-sm leading-tight line-clamp-2">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-text-muted text-xs mt-1">
                      <MapPin size={12} />
                      <span>{property.suburb}, Kampala</span>
                    </div>
                    <div className="flex items-center gap-1 text-text-muted text-xs mt-0.5">
                      <Star size={12} className="text-warning fill-warning" />
                      <span>{property.hostRating} ({property.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Calendar size={14} />
                      <span>Check-in</span>
                    </div>
                    <span className="text-text font-medium">{formatDate(checkIn)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Calendar size={14} />
                      <span>Check-out</span>
                    </div>
                    <span className="text-text font-medium">{formatDate(checkOut)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Users size={14} />
                      <span>Guests</span>
                    </div>
                    <span className="text-text font-medium">{guestsParam} guest{guestsParam !== 1 ? 's' : ''}</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-text-secondary">
                    <span>{formatCurrency(property.pricePerNight)} x {nights} nights</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-text-secondary">
                    <span>Service fee</span>
                    <span>{formatCurrency(serviceFee)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-text pt-3 border-t border-border text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className={cn(
                    'w-full py-4 rounded-xl font-semibold text-text-inverse transition-all duration-300 cursor-pointer flex items-center justify-center gap-2',
                    isProcessing
                      ? 'bg-primary/60 cursor-not-allowed'
                      : 'bg-primary hover:bg-primary-light active:scale-[0.97]'
                  )}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <Shield size={18} />
                      <span>Confirm & Pay {formatCurrency(total)}</span>
                    </>
                  )}
                </button>

                <p className="text-text-muted text-xs text-center mt-3">
                  By confirming, you agree to our Terms of Service and Cancellation Policy.
                </p>
              </motion.div>
            </div>
          </div>
        </form>
      </div>

      {/* Processing Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-bg-card rounded-2xl p-8 max-w-sm mx-4 text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
              <h3 className="font-heading text-xl font-semibold text-text mb-2">
                Processing Payment
              </h3>
              <p className="text-text-secondary text-sm">
                {paymentMethod === 'mobile_money'
                  ? `Please check your phone and approve the ${mobileMoneyProvider === 'mtn' ? 'MTN MoMo' : 'Airtel Money'} prompt...`
                  : 'Verifying your card details...'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Download,
  Printer,
  MapPin,
  Calendar,
  Users,
  CreditCard,
  Smartphone,
  Home,
  ArrowRight,
  Copy,
  Check,
  Star,
} from 'lucide-react';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import type { BookingDetails } from '@/types';

export default function ConfirmationClient() {
  const router = useRouter();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [copied, setCopied] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('lastBooking');
    if (stored) {
      setBooking(JSON.parse(stored));
    } else {
      router.push('/properties');
    }
  }, [router]);

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleCopyBookingId = () => {
    navigator.clipboard.writeText(booking.bookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadReceipt = () => {
    // Generate a text-based receipt for download
    const receipt = `
═══════════════════════════════════════════
        KAMPALA ELITE STAYS - RECEIPT
═══════════════════════════════════════════

Booking ID: ${booking.bookingId}
Date: ${new Date(booking.createdAt).toLocaleString()}
Status: ${booking.status.toUpperCase()}

───────────────────────────────────────────
PROPERTY
───────────────────────────────────────────
${booking.propertyTitle}
Location: ${booking.suburb}, Kampala, Uganda

───────────────────────────────────────────
TRIP DETAILS
───────────────────────────────────────────
Check-in:  ${formatDate(booking.checkIn)}
Check-out: ${formatDate(booking.checkOut)}
Duration:  ${booking.nights} night${booking.nights !== 1 ? 's' : ''}
Guests:    ${booking.guests} guest${booking.guests !== 1 ? 's' : ''}

───────────────────────────────────────────
GUEST INFORMATION
───────────────────────────────────────────
Name:  ${booking.guestName}
Email: ${booking.guestEmail}
Phone: ${booking.guestPhone}

───────────────────────────────────────────
PAYMENT
───────────────────────────────────────────
Method: ${booking.paymentMethod === 'mobile_money' ? `Mobile Money (${booking.mobileMoneyProvider === 'mtn' ? 'MTN MoMo' : 'Airtel Money'})` : `Card ending in ${booking.cardLast4}`}

Accommodation: ${booking.nights} x ${formatCurrency(booking.pricePerNight)} = ${formatCurrency(booking.subtotal)}
Service Fee:   ${formatCurrency(booking.serviceFee)}
─────────────────────────
TOTAL:         ${formatCurrency(booking.total)}

═══════════════════════════════════════════
Thank you for choosing Kampala Elite Stays!
═══════════════════════════════════════════
    `.trim();

    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KampalaEliteStays-Receipt-${booking.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
            className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 20 }}
            >
              <CheckCircle size={40} className="text-success" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-3xl md:text-4xl font-bold text-text mb-3"
          >
            Booking Confirmed!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-text-secondary text-lg"
          >
            Your stay has been successfully booked. A confirmation email has been sent to{' '}
            <span className="font-medium text-text">{booking.guestEmail}</span>
          </motion.p>
        </motion.div>

        {/* Booking ID */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="bg-bg-card border border-border rounded-xl px-5 py-3 flex items-center gap-3">
            <span className="text-text-muted text-sm">Booking ID:</span>
            <span className="font-mono font-bold text-primary text-lg">{booking.bookingId}</span>
            <button
              onClick={handleCopyBookingId}
              className="p-1.5 rounded-lg hover:bg-bg-elevated transition-colors cursor-pointer"
              title="Copy booking ID"
            >
              {copied ? (
                <Check size={16} className="text-success" />
              ) : (
                <Copy size={16} className="text-text-muted" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Receipt Card */}
        <motion.div
          ref={receiptRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-card border border-border rounded-2xl overflow-hidden mb-8 print:shadow-none"
        >
          {/* Receipt Header */}
          <div className="bg-primary/5 border-b border-border px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-lg font-semibold text-text">Booking Receipt</h2>
              <p className="text-text-muted text-xs mt-0.5">
                {new Date(booking.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-success/15 text-success px-3 py-1.5 rounded-full">
              <CheckCircle size={14} />
              <span className="text-xs font-semibold uppercase">Confirmed</span>
            </div>
          </div>

          {/* Property Section */}
          <div className="p-6 border-b border-border">
            <div className="flex gap-4">
              <div className="relative w-28 h-20 rounded-xl overflow-hidden shrink-0">
                <Image
                  src={booking.propertyImage}
                  alt={booking.propertyTitle}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-text">{booking.propertyTitle}</h3>
                <div className="flex items-center gap-1.5 text-text-secondary text-sm mt-1">
                  <MapPin size={14} />
                  <span>{booking.suburb}, Kampala</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="p-6 border-b border-border">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Trip Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Check-in</p>
                  <p className="text-sm font-medium text-text">{formatDate(booking.checkIn)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Check-out</p>
                  <p className="text-sm font-medium text-text">{formatDate(booking.checkOut)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Users size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Guests</p>
                  <p className="text-sm font-medium text-text">
                    {booking.guests} guest{booking.guests !== 1 ? 's' : ''} &middot; {booking.nights} night{booking.nights !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guest Info */}
          <div className="p-6 border-b border-border">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Guest Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-text-muted text-xs">Name</p>
                <p className="font-medium text-text">{booking.guestName}</p>
              </div>
              <div>
                <p className="text-text-muted text-xs">Email</p>
                <p className="font-medium text-text">{booking.guestEmail}</p>
              </div>
              <div>
                <p className="text-text-muted text-xs">Phone</p>
                <p className="font-medium text-text">{booking.guestPhone}</p>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-6 border-b border-border">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Payment Method</h3>
            <div className="flex items-center gap-3">
              {booking.paymentMethod === 'mobile_money' ? (
                <>
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                    booking.mobileMoneyProvider === 'mtn' ? 'bg-yellow-400' : 'bg-red-600'
                  )}>
                    <span className={cn(
                      'font-bold text-xs',
                      booking.mobileMoneyProvider === 'mtn' ? 'text-black' : 'text-white'
                    )}>
                      {booking.mobileMoneyProvider === 'mtn' ? 'MTN' : 'AT'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-text text-sm">
                      {booking.mobileMoneyProvider === 'mtn' ? 'MTN Mobile Money' : 'Airtel Money'}
                    </p>
                    <p className="text-text-muted text-xs">{booking.phoneNumber}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <CreditCard size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-text text-sm">Credit/Debit Card</p>
                    <p className="text-text-muted text-xs">Ending in {booking.cardLast4}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="p-6">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Price Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-text-secondary">
                <span>Accommodation ({booking.nights} night{booking.nights !== 1 ? 's' : ''} x {formatCurrency(booking.pricePerNight)})</span>
                <span>{formatCurrency(booking.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-text-secondary">
                <span>Service fee</span>
                <span>{formatCurrency(booking.serviceFee)}</span>
              </div>
              <div className="flex justify-between font-bold text-text text-lg pt-3 border-t border-border">
                <span>Total Paid</span>
                <span className="text-primary">{formatCurrency(booking.total)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 print:hidden"
        >
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-text hover:bg-bg-elevated transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            <Download size={16} />
            <span className="font-medium text-sm">Download Receipt</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-text hover:bg-bg-elevated transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            <Printer size={16} />
            <span className="font-medium text-sm">Print Receipt</span>
          </button>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 print:hidden"
        >
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-bg-card border border-border text-text-secondary hover:text-text hover:border-primary/30 transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <Home size={16} />
            <span className="font-medium text-sm">Back to Home</span>
          </Link>
          <Link
            href="/properties"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-text-inverse hover:bg-primary-light transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <span className="font-medium text-sm">Browse More Properties</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

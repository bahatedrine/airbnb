'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, Minus, Plus } from 'lucide-react';
import { formatCurrency, calculateNights } from '@/lib/utils';
import { motion } from 'framer-motion';

interface BookingCardProps {
  propertySlug: string;
  pricePerNight: number;
  maxGuests: number;
  hostRating: number;
  reviewCount: number;
}

export default function BookingCard({ propertySlug, pricePerNight, maxGuests, hostRating, reviewCount }: BookingCardProps) {
  const router = useRouter();
  const [guests, setGuests] = useState(2);

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfterTomorrow = new Date(today);
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 4);

  const formatForInput = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatForInput(tomorrow));
  const [checkOut, setCheckOut] = useState(formatForInput(dayAfterTomorrow));

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);
  const subtotal = pricePerNight * nights;
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + serviceFee;

  const handleReserve = () => {
    const params = new URLSearchParams({
      property: propertySlug,
      checkIn,
      checkOut,
      guests: guests.toString(),
    });
    router.push(`/checkout?${params.toString()}`);
  };

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    // Auto-adjust checkout if before checkin
    if (val >= checkOut) {
      const d = new Date(val);
      d.setDate(d.getDate() + 1);
      setCheckOut(formatForInput(d));
    }
  };

  return (
    <>
      {/* Desktop Sticky Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden lg:block sticky top-24"
      >
        <div className="bg-bg-card border border-border rounded-2xl p-6 shadow-lg">
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <span className="font-heading text-2xl font-bold text-text">
                {formatCurrency(pricePerNight)}
              </span>
              <span className="text-text-muted"> / night</span>
            </div>
            <span className="text-sm text-text-secondary">
              {hostRating} ({reviewCount} reviews)
            </span>
          </div>

          {/* Date Inputs */}
          <div className="border border-border rounded-xl overflow-hidden mb-4">
            <div className="grid grid-cols-2">
              <div className="p-3 border-r border-border">
                <label className="text-xs font-medium text-text-muted block mb-1">CHECK-IN</label>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-text-muted shrink-0" />
                  <input
                    type="date"
                    value={checkIn}
                    min={formatForInput(today)}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="bg-transparent text-text text-sm outline-none w-full cursor-pointer"
                  />
                </div>
              </div>
              <div className="p-3">
                <label className="text-xs font-medium text-text-muted block mb-1">CHECK-OUT</label>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-text-muted shrink-0" />
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="bg-transparent text-text text-sm outline-none w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-border">
              <label className="text-xs font-medium text-text-muted block mb-1">GUESTS</label>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-text text-sm">
                  <Users size={14} className="text-text-muted" />
                  <span>{guests} guest{guests !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
                    aria-label="Decrease guests"
                  >
                    <Minus size={12} />
                  </button>
                  <button
                    onClick={() => setGuests(Math.min(maxGuests, guests + 1))}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
                    aria-label="Increase guests"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Nights display */}
          <div className="mb-4 text-center py-2 bg-bg-elevated rounded-xl">
            <span className="text-sm text-text-secondary">{nights} night{nights !== 1 ? 's' : ''} selected</span>
          </div>

          <button
            onClick={handleReserve}
            className="w-full py-3.5 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97] cursor-pointer mb-4"
          >
            Reserve Now
          </button>

          {/* Price Breakdown */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-text-secondary">
              <span>{formatCurrency(pricePerNight)} x {nights} nights</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Service fee</span>
              <span>{formatCurrency(serviceFee)}</span>
            </div>
            <div className="flex justify-between font-semibold text-text pt-3 border-t border-border">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-bg-card/95 backdrop-blur-xl border-t border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-heading text-lg font-bold text-text">
              {formatCurrency(pricePerNight)}
            </span>
            <span className="text-text-muted text-sm"> / night</span>
          </div>
          <button
            onClick={handleReserve}
            className="px-6 py-2.5 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97] cursor-pointer"
          >
            Reserve
          </button>
        </div>
      </div>
    </>
  );
}

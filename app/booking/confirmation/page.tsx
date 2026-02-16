import { Suspense } from 'react';
import ConfirmationClient from './ConfirmationClient';

export const metadata = {
  title: 'Booking Confirmed | Kampala Elite Stays',
  description: 'Your booking has been confirmed at Kampala Elite Stays.',
};

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ConfirmationClient />
    </Suspense>
  );
}

import { Suspense } from 'react';
import CheckoutClient from './CheckoutClient';

export const metadata = {
  title: 'Checkout | Kampala Elite Stays',
  description: 'Complete your booking at Kampala Elite Stays.',
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CheckoutClient />
    </Suspense>
  );
}

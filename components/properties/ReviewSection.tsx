'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';
import Rating from '@/components/ui/Rating';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Review } from '@/types';

const mockReviews: Review[] = [
  {
    id: '1',
    name: 'Sarah M.',
    avatar: 'https://i.pravatar.cc/100?img=1',
    rating: 5,
    text: 'Absolutely wonderful stay! The apartment was spotlessly clean, beautifully decorated, and had everything we needed. The host was incredibly responsive and helpful.',
    date: '2025-12-10',
  },
  {
    id: '2',
    name: 'James O.',
    avatar: 'https://i.pravatar.cc/100?img=3',
    rating: 5,
    text: 'One of the best Airbnb experiences I have ever had. The location was perfect, the views were stunning, and the amenities were top-notch. Will definitely return!',
    date: '2025-11-22',
  },
  {
    id: '3',
    name: 'Emily C.',
    avatar: 'https://i.pravatar.cc/100?img=5',
    rating: 4,
    text: 'Great value for money. Clean, comfortable, and well-located. Only minor issue was the water pressure but everything else was excellent.',
    date: '2025-10-15',
  },
  {
    id: '4',
    name: 'David N.',
    avatar: 'https://i.pravatar.cc/100?img=8',
    rating: 5,
    text: 'Perfect for a business trip. Fast WiFi, quiet neighborhood, and all the essentials. The kitchen was fully equipped and saved me a lot on dining out.',
    date: '2025-09-28',
  },
];

interface ReviewSectionProps {
  rating: number;
  reviewCount: number;
}

export default function ReviewSection({ rating, reviewCount }: ReviewSectionProps) {
  const ratingBreakdown = [
    { stars: 5, percentage: 78 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 5 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 },
  ];

  return (
    <ScrollReveal>
      <div>
        {/* Rating Overview */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="text-center md:text-left">
            <div className="font-heading text-5xl font-bold text-text mb-2">{rating}</div>
            <Rating rating={rating} showValue={false} size={20} />
            <p className="text-text-secondary text-sm mt-1">{reviewCount} reviews</p>
          </div>
          <div className="flex-1 space-y-2">
            {ratingBreakdown.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <span className="text-sm text-text-secondary w-8 flex items-center gap-1">
                  {item.stars} <Star size={12} className="fill-warning text-warning" />
                </span>
                <div className="flex-1 h-2 bg-bg-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warning rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-text-muted w-8">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Reviews */}
        <div className="space-y-6">
          {mockReviews.map((review) => (
            <div key={review.id} className="flex gap-4 pb-6 border-b border-border-light last:border-0">
              <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-text">{review.name}</span>
                  <span className="text-xs text-text-muted">
                    {new Date(review.date).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <Rating rating={review.rating} showValue={false} size={14} className="mb-2" />
                <p className="text-text-secondary text-sm leading-relaxed">{review.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

import { Star } from 'lucide-react';

interface RatingProps {
  rating: number;
  showValue?: boolean;
  size?: number;
  className?: string;
}

export default function Rating({ rating, showValue = true, size = 16, className = '' }: RatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.floor(rating)
              ? 'fill-warning text-warning'
              : star - 0.5 <= rating
              ? 'fill-warning/50 text-warning'
              : 'text-border fill-none'
          }
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm font-medium text-text-secondary">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}

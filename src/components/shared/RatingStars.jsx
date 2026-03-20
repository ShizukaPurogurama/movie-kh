import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export const RatingStars = ({ rating = 0, interactive = false, onRate, size = 'sm' }) => {
  const iconSize = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type={interactive ? 'button' : undefined}
          disabled={!interactive}
          onClick={() => onRate?.(value)}
          className={cn(
            interactive ? 'cursor-pointer hover:text-slate-200' : 'cursor-default',
            'transition-colors duration-150',
          )}
          aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
        >
          <Star
            className={cn(
              iconSize,
              value <= Math.round(rating)
                ? 'fill-gold text-gold'
                : 'fill-transparent text-slate-500',
            )}
          />
        </button>
      ))}
    </div>
  );
};

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Sparkles, Search, CheckCircle2, Inbox } from 'lucide-react';

export type EmptyStateType = 'no-todos' | 'no-results' | 'all-complete';

export interface EmptyStateProps {
  type: EmptyStateType;
  title: string;
  description: string;
  cta?: {
    text: string;
    action: () => void;
  };
  className?: string;
}

const EmptyState = ({
  type = 'no-todos',
  title,
  description,
  cta,
  className,
}: EmptyStateProps) => {
  const getIcon = () => {
    switch (type) {
      case 'all-complete':
        return <CheckCircle2 className="w-12 h-12 text-vibrant-green" />;
      case 'no-results':
        return <Search className="w-12 h-12 text-vibrant-blue" />;
      default:
        return <Inbox className="w-12 h-12 text-vibrant-purple" />;
    }
  };

  return (
    <div className={cn(
      'flex flex-col items-center justify-center py-16 px-4 text-center text-gradient-rainbow',
      className
    )}>
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-xl bg-theme-dark flex items-center justify-center border border-gradient pulse-vibrant">
          {getIcon()}
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-2 text-gradient-rainbow">{title}</h2>
      <p className="text-theme-gold/70 max-w-sm mb-6">
        {description}
      </p>

      {cta && (
        <Button
          variant="primary"
          size="lg"
          onClick={cta.action}
          className="rounded-lg h-10 text-base font-medium"
        >
          {cta.text}
        </Button>
      )}
    </div>
  );
};

export { EmptyState };

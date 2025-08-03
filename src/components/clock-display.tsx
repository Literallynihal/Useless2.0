import { cn } from '@/lib/utils';

type ClockDisplayProps = {
  time: string;
  className?: string;
};

export function ClockDisplay({ time, className }: ClockDisplayProps) {
  return (
    <div
      className={cn(
        'font-code text-6xl md:text-8xl font-bold tracking-widest text-center bg-foreground/5 p-4 rounded-lg text-primary',
        className
      )}
    >
      {time}
    </div>
  );
}

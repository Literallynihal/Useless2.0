'use client';

import * as React from 'react';
import { Button } from './ui/button';
import { ClockDisplay } from './clock-display';
import { X } from 'lucide-react';

export type WorldClock = {
  id: string;
  city: string;
  startTime: string; // ISO string
};

type SingleWorldClockProps = {
  clock: WorldClock;
  onRemove: (id: string) => void;
};

export function SingleWorldClock({ clock, onRemove }: SingleWorldClockProps) {
  const [time, setTime] = React.useState('--:--:--');
  const startTimeRef = React.useRef(new Date(clock.startTime));
  const startTimestampClient = React.useRef(Date.now());


  React.useEffect(() => {
    const update = () => {
      const elapsed = Date.now() - startTimestampClient.current;
      const newTime = new Date(startTimeRef.current.getTime() + elapsed);
      setTime(newTime.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }));
    };
    update();
    const intervalId = setInterval(update, 1000);
    return () => clearInterval(intervalId);
  }, [clock.startTime]);

  return (
    <div className="bg-card p-4 rounded-lg relative group border border-primary/20">
      <div className="text-center">
        <p className="text-xl font-bold text-primary truncate">{clock.city}</p>
      </div>
      <div className="mt-2">
        <ClockDisplay time={time} className="text-4xl md:text-5xl" />
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-1 right-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onRemove(clock.id)}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Remove clock</span>
      </Button>
    </div>
  );
}

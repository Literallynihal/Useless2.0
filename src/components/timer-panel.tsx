'use client';

import * as React from 'react';
import * as Tone from 'tone';
import {
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ClockDisplay } from './clock-display';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Play, Pause, RotateCcw, Info } from 'lucide-react';

export function TimerPanel() {
  const [minutes, setMinutes] = React.useState('1');
  const [seconds, setSeconds] = React.useState('0');
  const [initialTime, setInitialTime] = React.useState(60);
  const [timeLeft, setTimeLeft] = React.useState(60);
  const [isActive, setIsActive] = React.useState(false);
  const [speed, setSpeed] = React.useState(10); // Base speed is 10x faster
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
  const synth = React.useRef<Tone.Synth | null>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    synth.current = new Tone.Synth().toDestination();
  }, []);

  React.useEffect(() => {
    if (isActive && timeLeft > 0) {
      const tickRate = 1000 / speed; // Adjust interval based on speed
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => Math.max(0, prevTime - 1));
      }, tickRate);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (synth.current) {
        synth.current.triggerAttackRelease('G5', '0.5s');
      }
      toast({
        title: "⌛ Timer's Up!",
        description: 'Your temporally-distorted timer has finished.',
      });
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, timeLeft, toast, speed]);

  const handleStartPause = () => {
    if (!isActive) {
      const newInitialTime = parseInt(minutes, 10) * 60 + parseInt(seconds, 10);
      if (isNaN(newInitialTime) || newInitialTime <= 0) {
        toast({ title: 'Invalid time', description: 'Please enter a valid time.', variant: 'destructive'});
        return;
      }
      // If resuming, don't reset time or speed.
      if (timeLeft === 0 || timeLeft === initialTime) {
        const randomSpeed = Math.random() < 0.5 ? 0.1 : 100; // 0.1x or 100x speed
        setSpeed(randomSpeed);
        setInitialTime(newInitialTime);
        setTimeLeft(newInitialTime);
      }
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
  };
  
  const handleTimeChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    const num = Math.min(59, Math.max(0, parseInt(value, 10) || 0));
    setter(String(num));
    setIsActive(false);
    const newSeconds = setter === setSeconds ? num : parseInt(seconds, 10);
    const newMinutes = setter === setMinutes ? num : parseInt(minutes, 10);
    const newTotal = newMinutes * 60 + newSeconds;
    setTimeLeft(newTotal);
    setInitialTime(newTotal);
  };

  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = timeInSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isPristine = timeLeft === initialTime && !isActive;

  return (
    <div className="px-6">
      <Alert className="mb-6 bg-primary/10 border-primary/30">
        <Info className="h-4 w-4" />
        <AlertTitle>The Warped Timer</AlertTitle>
        <AlertDescription>
          Will it be agonizingly slow or impossibly fast? This timer runs at a random speed every time you start it. Good luck!
        </AlertDescription>
      </Alert>
      <CardContent className="p-0 space-y-4">
        <div className="grid grid-cols-2 gap-4">
            <div className='space-y-2'>
                <Label htmlFor="minutes">Minutes</Label>
                <Input id="minutes" type="number" value={minutes} onChange={e => handleTimeChange(setMinutes, e.target.value)} disabled={isActive} />
            </div>
            <div className='space-y-2'>
                <Label htmlFor="seconds">Seconds</Label>
                <Input id="seconds" type="number" value={seconds} onChange={e => handleTimeChange(setSeconds, e.target.value)} disabled={isActive} />
            </div>
        </div>
        <ClockDisplay time={formatTime(timeLeft)} />
      </CardContent>
      <CardFooter className="p-0 pt-6 grid grid-cols-2 gap-2">
        <Button onClick={handleStartPause} className="w-full">
            {isActive ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            {isActive ? 'Pause' : isPristine ? 'Start' : 'Resume'}
        </Button>
        <Button onClick={handleReset} variant="outline" className="w-full" disabled={isPristine}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </CardFooter>
    </div>
  );
}

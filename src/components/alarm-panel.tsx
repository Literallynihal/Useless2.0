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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BellRing, BellOff, Info } from 'lucide-react';

export function AlarmPanel() {
  const [alarmTime, setAlarmTime] = React.useState('07:00');
  const [isSet, setIsSet] = React.useState(false);
  const [isRinging, setIsRinging] = React.useState(false);
  const timeoutId = React.useRef<NodeJS.Timeout | null>(null);
  const synth = React.useRef<Tone.Synth | null>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    synth.current = new Tone.Synth().toDestination();
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, []);

  const ringAlarm = () => {
    if (synth.current) {
      synth.current.triggerAttackRelease('C5', '2s');
    }
    setIsRinging(true);
    setIsSet(false);
  };

  const handleSetAlarm = () => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
    }

    const now = new Date();
    const [hours, minutes] = alarmTime.split(':').map(Number);

    let triggerTime = new Date();
    triggerTime.setHours(hours, minutes, 0, 0);

    if (triggerTime < now) {
      triggerTime.setDate(triggerTime.getDate() + 1);
    }

    const randomMinutes = (Math.random() - 0.5) * 2 * 30; // +/- 30 minutes
    const finalTriggerTime = new Date(triggerTime.getTime() + randomMinutes * 60000);

    const delay = finalTriggerTime.getTime() - now.getTime();

    if (delay > 0) {
      timeoutId.current = setTimeout(ringAlarm, delay);
      setIsSet(true);
      toast({
        title: 'Alarm Set!',
        description: "We'll surprise you around your selected time. Maybe.",
      });
    } else {
      toast({
        title: 'Error',
        description: 'Could not set alarm in the past.',
        variant: 'destructive',
      });
    }
  };

  const handleCancelAlarm = () => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
      setIsSet(false);
      toast({
        title: 'Alarm Cancelled',
        description: 'Your alarm has been cancelled.',
      });
    }
  };
  
  const stopRinging = () => {
      setIsRinging(false);
  }

  if (isRinging) {
    return (
      <div className="fixed inset-0 bg-primary z-50 flex flex-col items-center justify-center text-primary-foreground">
        <h1 className="text-8xl font-bold animate-pulse">WAKE UP!</h1>
        <Button onClick={stopRinging} variant="secondary" size="lg" className="mt-8">
            I'm Up, I'm Up!
        </Button>
      </div>
    );
  }

  return (
    <div className="px-6">
      <Alert className="mb-6 bg-primary/10 border-primary/30">
        <Info className="h-4 w-4" />
        <AlertTitle>The Unreliable Alarm</AlertTitle>
        <AlertDescription>
          This alarm might go off a little early, or a little late. Up to 30 minutes of chaos! It's all part of the fun.
        </AlertDescription>
      </Alert>
      <CardContent className="p-0 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="alarm-time">Target Time</Label>
          <Input
            id="alarm-time"
            type="time"
            value={alarmTime}
            onChange={(e) => setAlarmTime(e.target.value)}
            disabled={isSet}
            className="text-lg"
          />
        </div>
        <p className="text-sm text-muted-foreground text-center">
            {isSet ? "Alarm is set! The actual ring time is a secret." : "Set an alarm for a surprise wake-up call."}
        </p>
      </CardContent>
      <CardFooter className="p-0 pt-6">
        {isSet ? (
          <Button onClick={handleCancelAlarm} variant="destructive" className="w-full">
            <BellOff className="mr-2 h-4 w-4" />
            Cancel Alarm
          </Button>
        ) : (
          <Button onClick={handleSetAlarm} className="w-full">
            <BellRing className="mr-2 h-4 w-4" />
            Set Alarm
          </Button>
        )}
      </CardFooter>
    </div>
  );
}

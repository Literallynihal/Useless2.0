'use client';

import * as React from 'react';
import {
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SingleWorldClock, type WorldClock } from './single-world-clock';
import { Plus, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const fictionalPlaces = [
  'Hogwarts',
  'Narnia',
  'Gotham City',
  'The Shire',
  'Atlantis',
  'Neverland',
  'Wonderland',
  'Oz'
];

export function WorldClockPanel() {
  const [clocks, setClocks] = React.useState<WorldClock[]>([]);
  const { toast } = useToast();

  const addClock = () => {
    const availablePlaces = fictionalPlaces.filter(p => !clocks.some(c => c.city === p));
    
    if (availablePlaces.length === 0) {
        toast({ title: 'All clocks added!', description: "You've explored all the fictional realms.", variant: 'destructive'});
        return;
    }
    
    const place = availablePlaces[Math.floor(Math.random() * availablePlaces.length)];

    const randomHour = Math.floor(Math.random() * 24);
    const randomMinute = Math.floor(Math.random() * 60);
    const randomSecond = Math.floor(Math.random() * 60);

    const startTime = new Date();
    startTime.setHours(randomHour, randomMinute, randomSecond);

    const newClock: WorldClock = {
      id: Date.now().toString(),
      city: place,
      startTime: startTime.toISOString(),
    };

    setClocks(prev => [...prev, newClock]);
  };

  const removeClock = (id: string) => {
    setClocks(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="px-6">
       <Alert className="mb-6 bg-primary/10 border-primary/30">
        <Info className="h-4 w-4" />
        <AlertTitle>The Fictional World Clock</AlertTitle>
        <AlertDescription>
          Forget real cities. Add a clock from a fictional place! The time it starts at is completely random, but it ticks correctly from there.
        </AlertDescription>
      </Alert>
      <CardContent className="p-0 space-y-4">
        <Button onClick={addClock} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Add a Fictional Clock
        </Button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clocks.map(clock => (
            <SingleWorldClock key={clock.id} clock={clock} onRemove={removeClock} />
          ))}
        </div>
        {clocks.length === 0 && (
            <div className="text-center text-muted-foreground py-10">
                Add a clock to get started.
            </div>
        )}
      </CardContent>
      <CardFooter className="p-0 pt-6">
          <p className='text-xs text-muted-foreground'>Because who needs to know the real time in Paris anyway?</p>
      </CardFooter>
    </div>
  );
}

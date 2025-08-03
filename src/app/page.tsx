import { AlarmPanel } from '@/components/alarm-panel';
import { TimerPanel } from '@/components/timer-panel';
import { WorldClockPanel } from '@/components/world-clock-panel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlarmClock, Globe, Timer, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 font-body">
      <div className="w-full max-w-2xl mx-auto">
        <header className="flex items-center justify-center gap-4 mb-8">
           <div className="p-2 bg-primary/20 rounded-full">
            <Clock className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-bold text-primary tracking-tighter">
            ClockBuster
          </h1>
        </header>

        <Card className="w-full shadow-2xl border-primary/20 bg-card/80 backdrop-blur-sm">
          <Tabs defaultValue="alarm" className="w-full p-2">
            <TabsList className="grid w-full grid-cols-3 bg-card/90 border-none p-2 rounded-lg gap-2">
              <TabsTrigger
                value="alarm"
                className="flex items-center gap-2 py-2.5"
              >
                <AlarmClock className="h-5 w-5" />
                <span>Alarm</span>
              </TabsTrigger>
              <TabsTrigger
                value="timer"
                className="flex items-center gap-2 py-2.5"
              >
                <Timer className="h-5 w-5" />
                <span>Timer</span>
              </TabsTrigger>
              <TabsTrigger
                value="world-clock"
                className="flex items-center gap-2 py-2.5"
              >
                <Globe className="h-5 w-5" />
                <span>World Clock</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="alarm" className="mt-6">
              <AlarmPanel />
            </TabsContent>
            <TabsContent value="timer" className="mt-6">
              <TimerPanel />
            </TabsContent>
            <TabsContent value="world-clock" className="mt-6">
              <WorldClockPanel />
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </main>
  );
}

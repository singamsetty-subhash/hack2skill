import CampusMap from '@/components/campus-map';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BrainCircuit, Compass, Route, Search } from 'lucide-react';
import RoutePlanner from '@/components/route-planner';
import OptimalRouteSuggester from '@/components/optimal-route-suggester';

export default function Home() {
  return (
    <div className="relative h-screen w-screen overflow-hidden antialiased">
      <CampusMap />
      <Card className="absolute top-4 left-4 z-10 w-[calc(100%-2rem)] max-w-md shadow-2xl rounded-lg bg-card/80 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Compass className="size-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">Campus Compass</h1>
          </div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search rooms, buildings..." className="pl-9" />
          </div>
          <Tabs defaultValue="planner" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="planner">
                <Route className="mr-2 h-4 w-4" /> Planner
              </TabsTrigger>
              <TabsTrigger value="suggester">
                <BrainCircuit className="mr-2 h-4 w-4" /> AI Suggester
              </TabsTrigger>
            </TabsList>
            <TabsContent value="planner" className="mt-4">
              <RoutePlanner />
            </TabsContent>
            <TabsContent value="suggester" className="mt-4">
              <OptimalRouteSuggester />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

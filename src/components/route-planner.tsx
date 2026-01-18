"use client";

import { MapPin, Route, PersonStanding } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";

export default function RoutePlanner() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="from-location">From</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="from-location" placeholder="Starting point" className="pl-9" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="to-location">To</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="to-location" placeholder="Destination" className="pl-9" />
        </div>
      </div>
      <Separator />
      <div className="flex items-center justify-between p-1">
        <Label htmlFor="accessible-route" className="flex items-center gap-2 cursor-pointer">
          <PersonStanding className="h-5 w-5" />
          <span>Accessible Route</span>
        </Label>
        <Switch id="accessible-route" />
      </div>
      <Button className="w-full">
        <Route className="mr-2 h-4 w-4" />
        Find Route
      </Button>
    </div>
  );
}

"use client";

import { APIProvider, Map } from "@vis.gl/react-google-maps";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function CampusMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  // Stanford University coordinates
  const position = { lat: 37.4275, lng: -122.1697 };

  if (!apiKey) {
    return (
      <div className="w-full h-full bg-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="flex flex-row items-center gap-2">
             <AlertTriangle className="text-destructive"/>
            <CardTitle>Configuration Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Google Maps API key is missing. Please create a `.env.local` file and add your API key as{" "}
              <code className="bg-muted-foreground/20 px-1 py-0.5 rounded text-foreground">
                NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
              </code>.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={position}
        defaultZoom={15}
        gestureHandling={"greedy"}
        disableDefaultUI={true}
        className="w-full h-full"
        styles={[
          {
            "featureType": "poi",
            "elementType": "labels.icon",
            "stylers": [
              { "visibility": "off" }
            ]
          }
        ]}
      />
    </APIProvider>
  );
}

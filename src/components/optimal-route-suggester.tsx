"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building, Cloud, Loader2, Lightbulb } from "lucide-react";

import { getOptimalRouteSuggestion } from "@/app/actions";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import type { SuggestOptimalRouteOutput } from "@/ai/flows/suggest-optimal-route";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  startLocation: z.string().min(2, "Please enter a starting location."),
  endLocation: z.string().min(2, "Please enter a destination."),
  currentWeather: z.enum(["sunny", "rainy", "cloudy"], {
    required_error: "Please select the current weather.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function OptimalRouteSuggester() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestOptimalRouteOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startLocation: "",
      endLocation: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setSuggestion(null);

    const currentTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    const result = await getOptimalRouteSuggestion({ ...values, currentTime });

    setIsLoading(false);

    if (result.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    } else {
      setSuggestion(result.data);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="startLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Starting Location</FormLabel>
                <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <FormControl>
                        <Input placeholder="e.g., Main Library" className="pl-9" {...field} />
                    </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="endLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Destination</FormLabel>
                 <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <FormControl>
                        <Input placeholder="e.g., Computer Science Building" className="pl-9" {...field} />
                    </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currentWeather"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Weather</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                        <div className="flex items-center gap-2">
                            <Cloud className="h-4 w-4 text-muted-foreground" />
                            <SelectValue placeholder="Select weather conditions" />
                        </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="sunny">Sunny</SelectItem>
                    <SelectItem value="rainy">Rainy</SelectItem>
                    <SelectItem value="cloudy">Cloudy</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Lightbulb className="mr-2 h-4 w-4" />
            )}
            Get Suggestion
          </Button>
        </form>
      </Form>
      {suggestion && (
        <Alert className="mt-6 bg-accent/50 border-accent text-accent-foreground">
          <Lightbulb className="h-4 w-4" />
          <AlertTitle className="font-semibold">AI Route Suggestion</AlertTitle>
          <AlertDescription>
            {suggestion.routeSuggestion}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

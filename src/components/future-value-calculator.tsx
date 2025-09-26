"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Calculator, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResultDisplay, type ResultData } from "./result-display";

const formSchema = z.object({
  principal: z.coerce.number().positive({ message: "Principal amount must be positive." }),
  interestRate: z.coerce.number().min(0, { message: "Interest rate cannot be negative." }).max(100, { message: "Interest rate cannot exceed 100%." }),
  years: z.coerce.number().int().positive({ message: "Period must be a positive number of years." }),
  compoundingFrequency: z.coerce.number().positive(),
});

type FormValues = z.infer<typeof formSchema>;

const compoundingFrequencies = [
  { label: "Annually", value: 1 },
  { label: "Semi-Annually", value: 2 },
  { label: "Quarterly", value: 4 },
  { label: "Monthly", value: 12 },
];

export function FutureValueCalculator() {
  const [result, setResult] = useState<ResultData | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 100000,
      interestRate: 6.5,
      years: 5,
      compoundingFrequency: 4,
    },
  });

  function onSubmit(data: FormValues) {
    const { principal, interestRate, years, compoundingFrequency } = data;
    const rate = interestRate / 100;
    const maturityValue = principal * Math.pow(1 + rate / compoundingFrequency, compoundingFrequency * years);
    const totalInterest = maturityValue - principal;

    setResult({
      principal,
      totalInterest,
      maturityValue,
    });
  }

  function handleReset() {
    form.reset();
    setResult(null);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="text-primary" />
            <span>Investment Details</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="principal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Principal Amount (₹)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 100000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interestRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Interest Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="e.g., 6.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="years"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Period (Years)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="compoundingFrequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Compounding Frequency</FormLabel>
                    <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {compoundingFrequencies.map((freq) => (
                          <SelectItem key={freq.value} value={String(freq.value)}>
                            {freq.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90" size="lg">
                  <Calculator className="mr-2 h-4 w-4" />
                  Calculate
                </Button>
                <Button type="button" onClick={handleReset} className="w-full" variant="outline" size="lg">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="flex items-center justify-center lg:h-full">
        {result ? (
          <ResultDisplay {...result} />
        ) : (
          <div className="text-center p-8 bg-card/50 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center h-full w-full min-h-[400px] lg:min-h-full">
            <h3 className="text-xl font-semibold text-foreground">Awaiting Calculation</h3>
            <p className="text-muted-foreground mt-2 max-w-xs">Enter your investment details and click 'Calculate' to see the future value projection.</p>
          </div>
        )}
      </div>
    </div>
  );
}

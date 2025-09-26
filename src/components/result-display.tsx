"use client";

import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

export interface ResultData {
  principal: number;
  totalInterest: number;
  maturityValue: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export function ResultDisplay({ principal, totalInterest, maturityValue }: ResultData) {
  const chartData = [
    { name: "Principal Amount", value: principal, fill: "var(--color-principal)" },
    { name: "Total Interest", value: totalInterest, fill: "var(--color-interest)" },
  ];

  const chartConfig = {
    principal: {
      label: "Principal Amount",
      color: "hsl(var(--chart-1))",
    },
    interest: {
      label: "Total Interest",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <Card className="w-full shadow-lg animate-in fade-in-50 zoom-in-95">
      <CardHeader>
        <CardTitle>Maturity Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <div className="p-4 bg-secondary rounded-lg">
            <h3 className="text-sm font-medium text-muted-foreground">Maturity Value</h3>
            <p className="text-2xl font-bold text-primary">{formatCurrency(maturityValue)}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <h3 className="text-sm font-medium text-muted-foreground">Total Interest Earned</h3>
            <p className="text-2xl font-bold" style={{color: 'hsl(var(--accent))'}}>{formatCurrency(totalInterest)}</p>
          </div>
        </div>

        <div className="flex flex-col items-center pt-4">
          <h3 className="text-lg font-semibold mb-4 text-center">Investment Breakdown</h3>
          <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
            <PieChart>
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel formatter={(value) => formatCurrency(value as number)} />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                labelLine={false}
                className="stroke-border"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Legend content={({ payload }) => {
                return (
                  <div className="flex items-center justify-center gap-4 mt-4 text-sm">
                    {payload?.map((entry, index) => (
                      <div key={`item-${index}`} className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-muted-foreground">{entry.value}</span>
                      </div>
                    ))}
                  </div>
                )
              }} />
            </PieChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

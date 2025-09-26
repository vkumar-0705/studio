import { FutureValueCalculator } from "@/components/future-value-calculator";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-5xl space-y-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">Future Value Forecaster</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Project the growth of your fixed deposit investments with precision.
          </p>
        </header>
        <FutureValueCalculator />
      </div>
    </main>
  );
}

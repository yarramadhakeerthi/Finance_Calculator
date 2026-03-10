'use client';

import React, { useState, useEffect } from 'react';
import { CalculatorForm } from '@/components/CalculatorForm';
import { ResultCards } from '@/components/ResultCards';
import { InvestmentChart } from '@/components/InvestmentChart';
import {
  calculateInvestmentResults,
  generateYearlyProjection,
  CalculationResults,
  YearlyData,
} from '@/utils/financialCalculations';
import { TrendingUp } from 'lucide-react';

const DEFAULT_VALUES = {
  goalName: 'education',
  currentCost: 1000000,
  years: 10,
  inflationRate: 6,
  returnRate: 12,
};

export default function Home() {
  const [goalName, setGoalName] = useState(DEFAULT_VALUES.goalName);
  const [currentCost, setCurrentCost] = useState(DEFAULT_VALUES.currentCost);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [inflationRate, setInflationRate] = useState(DEFAULT_VALUES.inflationRate);
  const [returnRate, setReturnRate] = useState(DEFAULT_VALUES.returnRate);

  const [results, setResults] = useState<CalculationResults>({
    futureGoalValue: 0,
    monthlySIP: 0,
    totalInvested: 0,
    estimatedReturns: 0,
  });

  const [chartData, setChartData] = useState<YearlyData[]>([]);

  useEffect(() => {
    const calculatedResults = calculateInvestmentResults({
      currentCost,
      years,
      inflationRate,
      returnRate,
    });

    setResults(calculatedResults);

    const projectionData = generateYearlyProjection(
      calculatedResults.monthlySIP,
      returnRate,
      years
    );

    setChartData(projectionData);
  }, [currentCost, years, inflationRate, returnRate]);

  const handleReset = () => {
    setGoalName(DEFAULT_VALUES.goalName);
    setCurrentCost(DEFAULT_VALUES.currentCost);
    setYears(DEFAULT_VALUES.years);
    setInflationRate(DEFAULT_VALUES.inflationRate);
    setReturnRate(DEFAULT_VALUES.returnRate);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-[#224c87] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8" />
            <div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Goal-Based Investment Calculator
              </h1>
              <p className="text-blue-100 text-sm mt-1">
                Plan your financial future with systematic investment planning
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <CalculatorForm
              goalName={goalName}
              currentCost={currentCost}
              years={years}
              inflationRate={inflationRate}
              returnRate={returnRate}
              onGoalNameChange={setGoalName}
              onCurrentCostChange={setCurrentCost}
              onYearsChange={setYears}
              onInflationRateChange={setInflationRate}
              onReturnRateChange={setReturnRate}
              onReset={handleReset}
            />
          </div>

          <div className="lg:col-span-2">
            <ResultCards
              futureGoalValue={results.futureGoalValue}
              monthlySIP={results.monthlySIP}
              totalInvested={results.totalInvested}
              estimatedReturns={results.estimatedReturns}
            />
          </div>
        </div>

        <div className="mb-6">
          <InvestmentChart data={chartData} />
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-800 leading-relaxed">
                <strong>Disclaimer:</strong> This tool has been designed for information
                purposes only. Actual results may vary depending on various factors
                involved in capital market. Investor should not consider above as a
                recommendation for any schemes of HDFC Mutual Fund. Past performance may
                or may not be sustained in future and is not a guarantee of any future
                returns.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            © {new Date().getFullYear()} Goal-Based Investment Calculator. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

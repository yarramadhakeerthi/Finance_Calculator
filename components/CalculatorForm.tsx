'use client';

import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { CircleHelp as HelpCircle } from 'lucide-react';

interface CalculatorFormProps {
  goalName: string;
  currentCost: number;
  years: number;
  inflationRate: number;
  returnRate: number;
  onGoalNameChange: (value: string) => void;
  onCurrentCostChange: (value: number) => void;
  onYearsChange: (value: number) => void;
  onInflationRateChange: (value: number) => void;
  onReturnRateChange: (value: number) => void;
  onReset: () => void;
}

const GOAL_OPTIONS = [
  { value: 'education', label: 'Education' },
  { value: 'house', label: 'House' },
  { value: 'car', label: 'Car' },
  { value: 'travel', label: 'Travel' },
  { value: 'custom', label: 'Custom Goal' },
];

export function CalculatorForm({
  goalName,
  currentCost,
  years,
  inflationRate,
  returnRate,
  onGoalNameChange,
  onCurrentCostChange,
  onYearsChange,
  onInflationRateChange,
  onReturnRateChange,
  onReset,
}: CalculatorFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-[#224c87]">
          Investment Parameters
        </h2>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium text-white bg-[#da3832] rounded-md hover:bg-[#c02f2a] transition-colors"
          aria-label="Reset all values"
        >
          Reset
        </button>
      </div>

      <div className="space-y-1">
        <Label htmlFor="goal-name" className="text-sm font-medium text-gray-700">
          Goal Name
        </Label>
        <Select value={goalName} onValueChange={onGoalNameChange}>
          <SelectTrigger id="goal-name" className="w-full">
            <SelectValue placeholder="Select a goal" />
          </SelectTrigger>
          <SelectContent>
            {GOAL_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Label htmlFor="current-cost" className="text-sm font-medium text-gray-700">
            Current Cost of Goal (₹)
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">
                  Enter the current cost of your financial goal in today&apos;s value
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="current-cost"
          type="number"
          value={currentCost}
          onChange={(e) => onCurrentCostChange(Number(e.target.value))}
          min="1000"
          max="100000000"
          step="1000"
          className="w-full"
        />
        <Slider
          value={[currentCost]}
          onValueChange={(value) => onCurrentCostChange(value[0])}
          min={1000}
          max={10000000}
          step={1000}
          className="mt-2"
          aria-label="Current Cost Slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>₹1,000</span>
          <span>₹1,00,00,000</span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Label htmlFor="years" className="text-sm font-medium text-gray-700">
            Years to Achieve Goal
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">
                  Number of years you have to achieve this financial goal
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div className="flex items-center gap-4">
          <Input
            id="years"
            type="number"
            value={years}
            onChange={(e) => onYearsChange(Number(e.target.value))}
            min="1"
            max="50"
            className="w-24"
          />
          <Slider
            value={[years]}
            onValueChange={(value) => onYearsChange(value[0])}
            min={1}
            max={50}
            step={1}
            className="flex-1"
            aria-label="Years Slider"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>1 year</span>
          <span>50 years</span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Label htmlFor="inflation" className="text-sm font-medium text-gray-700">
            Expected Annual Inflation Rate (%)
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">
                  Average annual increase in cost of your goal. Typically 5-7% in India
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div className="flex items-center gap-4">
          <Input
            id="inflation"
            type="number"
            value={inflationRate}
            onChange={(e) => onInflationRateChange(Number(e.target.value))}
            min="0"
            max="20"
            step="0.1"
            className="w-24"
          />
          <Slider
            value={[inflationRate]}
            onValueChange={(value) => onInflationRateChange(value[0])}
            min={0}
            max={20}
            step={0.1}
            className="flex-1"
            aria-label="Inflation Rate Slider"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>20%</span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Label htmlFor="return" className="text-sm font-medium text-gray-700">
            Expected Annual Investment Return (%)
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">
                  Expected annual returns from your SIP investments. Equity funds
                  typically provide 10-12% over long term
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div className="flex items-center gap-4">
          <Input
            id="return"
            type="number"
            value={returnRate}
            onChange={(e) => onReturnRateChange(Number(e.target.value))}
            min="1"
            max="30"
            step="0.1"
            className="w-24"
          />
          <Slider
            value={[returnRate]}
            onValueChange={(value) => onReturnRateChange(value[0])}
            min={1}
            max={30}
            step={0.1}
            className="flex-1"
            aria-label="Return Rate Slider"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>1%</span>
          <span>30%</span>
        </div>
      </div>
    </div>
  );
}

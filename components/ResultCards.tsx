'use client';

import React from 'react';
import { TrendingUp, Target, Wallet, DollarSign } from 'lucide-react';
import { formatCurrency } from '@/utils/financialCalculations';

interface ResultCardsProps {
  futureGoalValue: number;
  monthlySIP: number;
  totalInvested: number;
  estimatedReturns: number;
}

interface ResultCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  description?: string;
}

function ResultCard({ title, value, icon, color, description }: ResultCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p
            className={`text-2xl font-bold ${color} transition-all duration-500 ease-in-out`}
          >
            {value}
          </p>
          {description && (
            <p className="text-xs text-gray-500 mt-2">{description}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color.replace('text-', 'bg-').replace('[', '[').replace(']', ']')}/10`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export function ResultCards({
  futureGoalValue,
  monthlySIP,
  totalInvested,
  estimatedReturns,
}: ResultCardsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-[#224c87] mb-4">
        Investment Summary
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ResultCard
          title="Future Goal Value"
          value={formatCurrency(futureGoalValue)}
          icon={<Target className="h-6 w-6 text-[#224c87]" />}
          color="text-[#224c87]"
          description="Total amount needed to achieve your goal"
        />
        <ResultCard
          title="Monthly SIP Required"
          value={formatCurrency(monthlySIP)}
          icon={<Wallet className="h-6 w-6 text-[#da3832]" />}
          color="text-[#da3832]"
          description="Monthly investment needed to reach your goal"
        />
        <ResultCard
          title="Total Amount Invested"
          value={formatCurrency(totalInvested)}
          icon={<DollarSign className="h-6 w-6 text-[#919090]" />}
          color="text-[#919090]"
          description="Total principal amount you will invest"
        />
        <ResultCard
          title="Estimated Returns"
          value={formatCurrency(estimatedReturns)}
          icon={<TrendingUp className="h-6 w-6 text-green-600" />}
          color="text-green-600"
          description="Expected profit from your investments"
        />
      </div>
    </div>
  );
}

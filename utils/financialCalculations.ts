export interface CalculationInputs {
  currentCost: number;
  years: number;
  inflationRate: number;
  returnRate: number;
}

export interface CalculationResults {
  futureGoalValue: number;
  monthlySIP: number;
  totalInvested: number;
  estimatedReturns: number;
}

export interface YearlyData {
  year: number;
  invested: number;
  value: number;
}

export function calculateFutureGoalValue(
  currentCost: number,
  inflationRate: number,
  years: number
): number {
  return currentCost * Math.pow(1 + inflationRate / 100, years);
}

export function calculateMonthlySIP(
  futureValue: number,
  annualReturn: number,
  years: number
): number {
  const monthlyRate = annualReturn / 100 / 12;
  const totalMonths = years * 12;

  if (monthlyRate === 0) {
    return futureValue / totalMonths;
  }

  const numerator = futureValue * monthlyRate;
  const denominator = (Math.pow(1 + monthlyRate, totalMonths) - 1) * (1 + monthlyRate);

  return numerator / denominator;
}

export function calculateInvestmentResults(
  inputs: CalculationInputs
): CalculationResults {
  const { currentCost, years, inflationRate, returnRate } = inputs;

  const futureGoalValue = calculateFutureGoalValue(
    currentCost,
    inflationRate,
    years
  );

  const monthlySIP = calculateMonthlySIP(futureGoalValue, returnRate, years);

  const totalInvested = monthlySIP * years * 12;

  const estimatedReturns = futureGoalValue - totalInvested;

  return {
    futureGoalValue,
    monthlySIP,
    totalInvested,
    estimatedReturns,
  };
}

export function generateYearlyProjection(
  monthlySIP: number,
  annualReturn: number,
  years: number
): YearlyData[] {
  const monthlyRate = annualReturn / 100 / 12;
  const data: YearlyData[] = [];

  for (let year = 0; year <= years; year++) {
    const months = year * 12;
    const invested = monthlySIP * months;

    let value = 0;
    if (monthlyRate === 0) {
      value = invested;
    } else {
      value =
        monthlySIP *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate);
    }

    data.push({
      year,
      invested: Math.round(invested),
      value: Math.round(value),
    });
  }

  return data;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(num);
}

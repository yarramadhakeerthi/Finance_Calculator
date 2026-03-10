# Goal-Based Investment Calculator

A professional web application that helps users estimate the required monthly SIP (Systematic Investment Plan) to achieve their financial goals.

## Features

### Core Functionality
- **Dynamic Goal Selection**: Choose from Education, House, Car, Travel, or Custom Goal
- **Real-Time Calculations**: Instant updates as you adjust parameters
- **Interactive Sliders**: Easy-to-use sliders with number inputs for all parameters
- **Visual Projections**: Beautiful area chart showing investment growth over time

### Financial Calculations
- **Future Goal Value**: Calculates the future cost considering inflation
- **Monthly SIP Required**: Determines exact monthly investment needed
- **Total Investment**: Shows cumulative amount to be invested
- **Estimated Returns**: Projects expected profit from investments

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Tooltips**: Helpful information explaining financial terms
- **Input Validation**: Ensures all inputs are within valid ranges
- **Reset Functionality**: Quick reset to default values
- **Animated Transitions**: Smooth animations for better user experience

## Tech Stack

- **Frontend**: Next.js 13 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript

## Color Scheme

- Primary Blue: #224c87
- Accent Red: #da3832
- Grey: #919090

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
/app
  layout.tsx          # Root layout with Montserrat font
  page.tsx            # Main calculator page
  globals.css         # Global styles
/components
  CalculatorForm.tsx  # Input form with sliders
  ResultCards.tsx     # Display calculation results
  InvestmentChart.tsx # Investment growth visualization
/utils
  financialCalculations.ts  # Core calculation logic
```

## Financial Formulas

### Future Goal Value
```
Future Value = Present Cost × (1 + Inflation Rate)^Years
```

### Required Monthly SIP
```
Monthly Rate (r) = Annual Return / 12
Total Months (n) = Years × 12
Required SIP = FV × r ÷ [((1 + r)^n − 1) × (1 + r)]
```

## Accessibility

This application follows WCAG 2.1 AA guidelines:
- Semantic HTML structure
- Proper ARIA labels and roles
- Keyboard navigation support
- High contrast color ratios
- Screen reader friendly

## Disclaimer

This tool has been designed for information purposes only. Actual results may vary depending on various factors involved in capital market. Investor should not consider above as a recommendation for any schemes of HDFC Mutual Fund. Past performance may or may not be sustained in future and is not a guarantee of any future returns.

## License

All rights reserved.

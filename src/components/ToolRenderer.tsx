"use client";

import dynamic from "next/dynamic";

const Placeholder = ({ name }: { name: string }) => (
  <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center dark:border-gray-800 dark:bg-gray-900">
    <p className="text-lg text-gray-500 dark:text-gray-400">
      Tool coming soon: <strong>{name}</strong>
    </p>
  </div>
);

const registry: Record<string, React.ComponentType> = {
  // Finance
  "loan-payment-calculator": dynamic(() => import("./tools/LoanPaymentCalculator")),
  "mortgage-calculator": dynamic(() => import("./tools/MortgageCalculator")),
  "compound-interest-calculator": dynamic(() => import("./tools/CompoundInterestCalculator")),
  "salary-to-hourly": dynamic(() => import("./tools/SalaryToHourly")),
  "tip-calculator": dynamic(() => import("./tools/TipCalculator")),
  "split-bill-calculator": dynamic(() => import("./tools/SplitBillCalculator")),
  "currency-converter": dynamic(() => import("./tools/CurrencyConverter")),
  "savings-goal-calculator": dynamic(() => import("./tools/SavingsGoalCalculator")),
  "debt-payoff-calculator": dynamic(() => import("./tools/DebtPayoffCalculator")),
  "net-worth-calculator": dynamic(() => import("./tools/NetWorthCalculator")),
  "monthly-budget-calculator": dynamic(() => import("./tools/MonthlyBudgetCalculator")),
  "credit-card-payoff-calculator": dynamic(() => import("./tools/CreditCardPayoffCalculator")),
  "investment-return-calculator": dynamic(() => import("./tools/InvestmentReturnCalculator")),
  "inflation-calculator": dynamic(() => import("./tools/InflationCalculator")),
  "retirement-savings-calculator": dynamic(() => import("./tools/RetirementSavingsCalculator")),
  "hourly-to-annual-salary": dynamic(() => import("./tools/HourlyToAnnualSalary")),
  "overtime-pay-calculator": dynamic(() => import("./tools/OvertimePayCalculator")),
  "tax-bracket-calculator": dynamic(() => import("./tools/TaxBracketCalculator")),
  "profit-margin-calculator": dynamic(() => import("./tools/ProfitMarginCalculator")),
  "break-even-calculator": dynamic(() => import("./tools/BreakEvenCalculator")),
  // Health
  "bmi-calculator": dynamic(() => import("./tools/BmiCalculator")),
  "calorie-calculator": dynamic(() => import("./tools/CalorieCalculator")),
  "body-fat-calculator": dynamic(() => import("./tools/BodyFatCalculator")),
  "macro-calculator": dynamic(() => import("./tools/MacroCalculator")),
  "water-intake-calculator": dynamic(() => import("./tools/WaterIntakeCalculator")),
  "ideal-weight-calculator": dynamic(() => import("./tools/IdealWeightCalculator")),
  "due-date-calculator": dynamic(() => import("./tools/DueDateCalculator")),
  "sleep-cycle-calculator": dynamic(() => import("./tools/SleepCycleCalculator")),
  "running-pace-calculator": dynamic(() => import("./tools/RunningPaceCalculator")),
  "heart-rate-zone-calculator": dynamic(() => import("./tools/HeartRateZoneCalculator")),
  "one-rep-max-calculator": dynamic(() => import("./tools/OneRepMaxCalculator")),
  "calories-burned-calculator": dynamic(() => import("./tools/CaloriesBurnedCalculator")),
  "protein-intake-calculator": dynamic(() => import("./tools/ProteinIntakeCalculator")),
  "ovulation-calculator": dynamic(() => import("./tools/OvulationCalculator")),
  "steps-to-calories": dynamic(() => import("./tools/StepsToCalories")),
  // Everyday Life
  "age-calculator": dynamic(() => import("./tools/AgeCalculator")),
  "days-between-dates": dynamic(() => import("./tools/DaysBetweenDates")),
  "days-until-calculator": dynamic(() => import("./tools/DaysUntilCalculator")),
  "password-generator": dynamic(() => import("./tools/PasswordGenerator")),
  "random-number-generator": dynamic(() => import("./tools/RandomNumberGenerator")),
  "coin-flip": dynamic(() => import("./tools/CoinFlip")),
  "dice-roller": dynamic(() => import("./tools/DiceRoller")),
  "time-zone-converter": dynamic(() => import("./tools/TimeZoneConverter")),
  "date-calculator": dynamic(() => import("./tools/DateCalculator")),
  "word-counter": dynamic(() => import("./tools/WordCounter")),
  "character-counter": dynamic(() => import("./tools/CharacterCounter")),
  "reading-time-estimator": dynamic(() => import("./tools/ReadingTimeEstimator")),
  "random-name-generator": dynamic(() => import("./tools/RandomNameGenerator")),
  "qr-code-generator": dynamic(() => import("./tools/QrCodeGenerator")),
  "countdown-timer": dynamic(() => import("./tools/CountdownTimer")),
  // Unit Converters
  "length-converter": dynamic(() => import("./tools/LengthConverter")),
  "weight-converter": dynamic(() => import("./tools/WeightConverter")),
  "temperature-converter": dynamic(() => import("./tools/TemperatureConverter")),
  "speed-converter": dynamic(() => import("./tools/SpeedConverter")),
  "volume-converter": dynamic(() => import("./tools/VolumeConverter")),
  "area-converter": dynamic(() => import("./tools/AreaConverter")),
  "data-storage-converter": dynamic(() => import("./tools/DataStorageConverter")),
  "cooking-converter": dynamic(() => import("./tools/CookingConverter")),
  "shoe-size-converter": dynamic(() => import("./tools/ShoeSizeConverter")),
  "clothing-size-converter": dynamic(() => import("./tools/ClothingSizeConverter")),
  "time-converter": dynamic(() => import("./tools/TimeConverter")),
  "energy-converter": dynamic(() => import("./tools/EnergyConverter")),
  "fuel-efficiency-converter": dynamic(() => import("./tools/FuelEfficiencyConverter")),
  "pressure-converter": dynamic(() => import("./tools/PressureConverter")),
  "angle-converter": dynamic(() => import("./tools/AngleConverter")),
  // Business
  "freelance-rate-calculator": dynamic(() => import("./tools/FreelanceRateCalculator")),
  "project-quote-estimator": dynamic(() => import("./tools/ProjectQuoteEstimator")),
  "markup-calculator": dynamic(() => import("./tools/MarkupCalculator")),
  "discount-calculator": dynamic(() => import("./tools/DiscountCalculator")),
  "vat-calculator": dynamic(() => import("./tools/VatCalculator")),
  "roi-calculator": dynamic(() => import("./tools/RoiCalculator")),
  "employee-cost-calculator": dynamic(() => import("./tools/EmployeeCostCalculator")),
  "meeting-cost-calculator": dynamic(() => import("./tools/MeetingCostCalculator")),
  "business-name-generator": dynamic(() => import("./tools/BusinessNameGenerator")),
  "invoice-generator": dynamic(() => import("./tools/InvoiceGenerator")),
  "hashtag-generator": dynamic(() => import("./tools/HashtagGenerator")),
  "email-subject-line-tester": dynamic(() => import("./tools/EmailSubjectLineTester")),
  "readability-score": dynamic(() => import("./tools/ReadabilityScore")),
  "keyword-density-checker": dynamic(() => import("./tools/KeywordDensityChecker")),
  "social-media-counter": dynamic(() => import("./tools/SocialMediaCounter")),
  // Math & Science
  "percentage-calculator": dynamic(() => import("./tools/PercentageCalculator")),
  "fraction-calculator": dynamic(() => import("./tools/FractionCalculator")),
  "gpa-calculator": dynamic(() => import("./tools/GpaCalculator")),
  "grade-calculator": dynamic(() => import("./tools/GradeCalculator")),
  "quadratic-formula-solver": dynamic(() => import("./tools/QuadraticFormulaSolver")),
  "triangle-calculator": dynamic(() => import("./tools/TriangleCalculator")),
  "circle-calculator": dynamic(() => import("./tools/CircleCalculator")),
  "speed-distance-time": dynamic(() => import("./tools/SpeedDistanceTime")),
  "roman-numeral-converter": dynamic(() => import("./tools/RomanNumeralConverter")),
  "scientific-notation-converter": dynamic(() => import("./tools/ScientificNotationConverter")),
  // Fun & Random
  "birth-year-calculator": dynamic(() => import("./tools/BirthYearCalculator")),
  "chinese-zodiac-calculator": dynamic(() => import("./tools/ChineseZodiacCalculator")),
  "life-expectancy-calculator": dynamic(() => import("./tools/LifeExpectancyCalculator")),
  "lucky-number-generator": dynamic(() => import("./tools/LuckyNumberGenerator")),
  "decision-wheel": dynamic(() => import("./tools/DecisionWheel")),
  "love-calculator": dynamic(() => import("./tools/LoveCalculator")),
  "username-generator": dynamic(() => import("./tools/UsernameGenerator")),
  "color-converter": dynamic(() => import("./tools/ColorConverter")),
  "random-quote-generator": dynamic(() => import("./tools/RandomQuoteGenerator")),
  "would-you-rather": dynamic(() => import("./tools/WouldYouRather")),
};

export default function ToolRenderer({ slug, name }: { slug: string; name: string }) {
  const Component = registry[slug];
  if (!Component) return <Placeholder name={name} />;
  return <Component />;
}

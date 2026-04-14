export type Category =
  | "Finance"
  | "Health"
  | "Everyday Life"
  | "Unit Converters"
  | "Business"
  | "Math & Science"
  | "Fun & Random";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: Category;
}

export const categories: Category[] = [
  "Finance",
  "Health",
  "Everyday Life",
  "Unit Converters",
  "Business",
  "Math & Science",
  "Fun & Random",
];

export const categoryIcons: Record<Category, string> = {
  Finance: "💰",
  Health: "❤️",
  "Everyday Life": "🏠",
  "Unit Converters": "🔄",
  Business: "💼",
  "Math & Science": "📐",
  "Fun & Random": "🎲",
};

export const tools: Tool[] = [
  // FINANCE (20)
  { slug: "loan-payment-calculator", name: "Loan Payment Calculator", description: "Calculate your monthly loan payment from principal, interest rate, and term.", category: "Finance" },
  { slug: "mortgage-calculator", name: "Mortgage Calculator", description: "Estimate monthly mortgage payments with a full amortization schedule.", category: "Finance" },
  { slug: "compound-interest-calculator", name: "Compound Interest Calculator", description: "Calculate future value of an investment with compound interest.", category: "Finance" },
  { slug: "salary-to-hourly", name: "Salary to Hourly Converter", description: "Convert annual salary to hourly rate or hourly to annual.", category: "Finance" },
  { slug: "tip-calculator", name: "Tip Calculator", description: "Calculate tip amount and split the total between people.", category: "Finance" },
  { slug: "split-bill-calculator", name: "Split Bill Calculator", description: "Split any bill with tip evenly between multiple people.", category: "Finance" },
  { slug: "currency-converter", name: "Currency Converter", description: "Convert between 30 major world currencies with up-to-date rates.", category: "Finance" },
  { slug: "savings-goal-calculator", name: "Savings Goal Calculator", description: "Find out how long it takes to reach your savings target.", category: "Finance" },
  { slug: "debt-payoff-calculator", name: "Debt Payoff Calculator", description: "See how fast you can pay off debt with extra payments.", category: "Finance" },
  { slug: "net-worth-calculator", name: "Net Worth Calculator", description: "Calculate your net worth by listing assets and liabilities.", category: "Finance" },
  { slug: "monthly-budget-calculator", name: "Monthly Budget Calculator", description: "Track income vs expenses and see your monthly balance.", category: "Finance" },
  { slug: "credit-card-payoff-calculator", name: "Credit Card Payoff Calculator", description: "See how long it takes to pay off your credit card balance.", category: "Finance" },
  { slug: "investment-return-calculator", name: "Investment Return Calculator", description: "Calculate ROI and compound growth on your investments over time.", category: "Finance" },
  { slug: "inflation-calculator", name: "Inflation Calculator", description: "See what money from any year is worth in today's dollars.", category: "Finance" },
  { slug: "retirement-savings-calculator", name: "Retirement Savings Calculator", description: "Estimate how much you need to save for retirement.", category: "Finance" },
  { slug: "hourly-to-annual-salary", name: "Hourly to Annual Salary", description: "Convert hourly wage to annual, monthly, and weekly salary.", category: "Finance" },
  { slug: "overtime-pay-calculator", name: "Overtime Pay Calculator", description: "Calculate total pay including regular and overtime hours.", category: "Finance" },
  { slug: "tax-bracket-calculator", name: "Tax Bracket Calculator", description: "Estimate your US federal income tax by bracket.", category: "Finance" },
  { slug: "profit-margin-calculator", name: "Profit Margin Calculator", description: "Calculate gross and net profit margin from revenue and costs.", category: "Finance" },
  { slug: "break-even-calculator", name: "Break-Even Calculator", description: "Find the number of units you need to sell to break even.", category: "Finance" },

  // HEALTH (15)
  { slug: "bmi-calculator", name: "BMI Calculator", description: "Calculate your Body Mass Index and see your WHO weight category.", category: "Health" },
  { slug: "calorie-calculator", name: "Calorie Calculator", description: "Estimate your daily calorie needs (TDEE) based on your stats and activity.", category: "Health" },
  { slug: "body-fat-calculator", name: "Body Fat Calculator", description: "Estimate your body fat percentage using the US Navy method.", category: "Health" },
  { slug: "macro-calculator", name: "Macro Calculator", description: "Get daily protein, carb, and fat targets for your goals.", category: "Health" },
  { slug: "water-intake-calculator", name: "Water Intake Calculator", description: "Find out how much water you should drink daily based on your weight.", category: "Health" },
  { slug: "ideal-weight-calculator", name: "Ideal Weight Calculator", description: "See your ideal weight range using Hamwi, Devine, and other formulas.", category: "Health" },
  { slug: "due-date-calculator", name: "Due Date Calculator", description: "Calculate your pregnancy due date from your last menstrual period.", category: "Health" },
  { slug: "sleep-cycle-calculator", name: "Sleep Cycle Calculator", description: "Find the best times to wake up or go to sleep based on sleep cycles.", category: "Health" },
  { slug: "running-pace-calculator", name: "Running Pace Calculator", description: "Calculate your running pace, finish time, or distance.", category: "Health" },
  { slug: "heart-rate-zone-calculator", name: "Heart Rate Zone Calculator", description: "Find your training heart rate zones from your max heart rate.", category: "Health" },
  { slug: "one-rep-max-calculator", name: "One Rep Max Calculator", description: "Estimate your one-rep max from the weight and reps you lifted.", category: "Health" },
  { slug: "calories-burned-calculator", name: "Calories Burned Calculator", description: "Estimate calories burned by activity type, weight, and duration.", category: "Health" },
  { slug: "protein-intake-calculator", name: "Protein Intake Calculator", description: "Calculate your daily protein goal based on weight and fitness goal.", category: "Health" },
  { slug: "ovulation-calculator", name: "Ovulation Calculator", description: "Estimate your fertile window and ovulation date from cycle data.", category: "Health" },
  { slug: "steps-to-calories", name: "Steps to Calories Calculator", description: "Convert steps walked into an estimate of calories burned.", category: "Health" },

  // EVERYDAY LIFE (15)
  { slug: "age-calculator", name: "Age Calculator", description: "Calculate your exact age in years, months, and days from your birthdate.", category: "Everyday Life" },
  { slug: "days-between-dates", name: "Days Between Dates", description: "Find the exact number of days, weeks, and months between two dates.", category: "Everyday Life" },
  { slug: "days-until-calculator", name: "Days Until Calculator", description: "Count down the days until any future date you choose.", category: "Everyday Life" },
  { slug: "password-generator", name: "Password Generator", description: "Generate strong, secure passwords with custom length and character options.", category: "Everyday Life" },
  { slug: "random-number-generator", name: "Random Number Generator", description: "Generate a random number within any range you specify.", category: "Everyday Life" },
  { slug: "coin-flip", name: "Coin Flip", description: "Flip a virtual coin and get heads or tails instantly.", category: "Everyday Life" },
  { slug: "dice-roller", name: "Dice Roller", description: "Roll any number of dice with any number of sides.", category: "Everyday Life" },
  { slug: "time-zone-converter", name: "Time Zone Converter", description: "Convert times between 20 major time zones around the world.", category: "Everyday Life" },
  { slug: "date-calculator", name: "Date Calculator", description: "Add or subtract days, weeks, or months from any date.", category: "Everyday Life" },
  { slug: "word-counter", name: "Word Counter", description: "Count words, characters, sentences, paragraphs, and reading time.", category: "Everyday Life" },
  { slug: "character-counter", name: "Character Counter", description: "Count characters with limits for Twitter, Instagram, and SMS.", category: "Everyday Life" },
  { slug: "reading-time-estimator", name: "Reading Time Estimator", description: "Paste any text and get an estimated reading time instantly.", category: "Everyday Life" },
  { slug: "random-name-generator", name: "Random Name Generator", description: "Generate random first and last names by origin and gender.", category: "Everyday Life" },
  { slug: "qr-code-generator", name: "QR Code Generator", description: "Generate a QR code from any URL or text, ready to download.", category: "Everyday Life" },
  { slug: "countdown-timer", name: "Countdown Timer", description: "Set a visual countdown timer with an alarm when time is up.", category: "Everyday Life" },

  // UNIT CONVERTERS (15)
  { slug: "length-converter", name: "Length Converter", description: "Convert between millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles.", category: "Unit Converters" },
  { slug: "weight-converter", name: "Weight Converter", description: "Convert between milligrams, grams, kilograms, ounces, pounds, stone, and tonnes.", category: "Unit Converters" },
  { slug: "temperature-converter", name: "Temperature Converter", description: "Convert between Celsius, Fahrenheit, and Kelvin instantly.", category: "Unit Converters" },
  { slug: "speed-converter", name: "Speed Converter", description: "Convert between m/s, km/h, mph, knots, and Mach.", category: "Unit Converters" },
  { slug: "volume-converter", name: "Volume Converter", description: "Convert between ml, liters, teaspoons, tablespoons, cups, pints, quarts, and gallons.", category: "Unit Converters" },
  { slug: "area-converter", name: "Area Converter", description: "Convert between square meters, square feet, acres, hectares, and more.", category: "Unit Converters" },
  { slug: "data-storage-converter", name: "Data Storage Converter", description: "Convert between bits, bytes, KB, MB, GB, TB, and PB.", category: "Unit Converters" },
  { slug: "cooking-converter", name: "Cooking Converter", description: "Convert cups to grams for common ingredients like flour, sugar, and butter.", category: "Unit Converters" },
  { slug: "shoe-size-converter", name: "Shoe Size Converter", description: "Convert shoe sizes between US, UK, EU, and CM for men, women, and kids.", category: "Unit Converters" },
  { slug: "clothing-size-converter", name: "Clothing Size Converter", description: "Convert clothing sizes between XS-XXL and US, UK, EU numeric sizes.", category: "Unit Converters" },
  { slug: "time-converter", name: "Time Converter", description: "Convert between seconds, minutes, hours, days, weeks, months, and years.", category: "Unit Converters" },
  { slug: "energy-converter", name: "Energy Converter", description: "Convert between calories, joules, kilojoules, BTU, and kWh.", category: "Unit Converters" },
  { slug: "fuel-efficiency-converter", name: "Fuel Efficiency Converter", description: "Convert between MPG (US/UK), L/100km, and km/L.", category: "Unit Converters" },
  { slug: "pressure-converter", name: "Pressure Converter", description: "Convert between Pa, kPa, bar, psi, atm, and mmHg.", category: "Unit Converters" },
  { slug: "angle-converter", name: "Angle Converter", description: "Convert between degrees, radians, and gradians.", category: "Unit Converters" },

  // FREELANCE & BUSINESS (15)
  { slug: "freelance-rate-calculator", name: "Freelance Rate Calculator", description: "Calculate your ideal hourly rate from salary goals, expenses, and billable hours.", category: "Business" },
  { slug: "project-quote-estimator", name: "Project Quote Estimator", description: "Estimate a project cost from hours, hourly rate, and overhead.", category: "Business" },
  { slug: "markup-calculator", name: "Markup Calculator", description: "Calculate selling price from cost and markup percentage.", category: "Business" },
  { slug: "discount-calculator", name: "Discount Calculator", description: "Find the final price after a discount or the discount percentage.", category: "Business" },
  { slug: "vat-calculator", name: "VAT Calculator", description: "Add or remove VAT/GST from any amount at any rate.", category: "Business" },
  { slug: "roi-calculator", name: "ROI Calculator", description: "Calculate return on investment from cost and gain.", category: "Business" },
  { slug: "employee-cost-calculator", name: "Employee Cost Calculator", description: "Estimate the true cost of hiring an employee beyond salary.", category: "Business" },
  { slug: "meeting-cost-calculator", name: "Meeting Cost Calculator", description: "Calculate how much a meeting costs based on attendees and salaries.", category: "Business" },
  { slug: "business-name-generator", name: "Business Name Generator", description: "Generate creative business name ideas from your keywords.", category: "Business" },
  { slug: "invoice-generator", name: "Invoice Generator", description: "Create and download a simple professional invoice as PDF.", category: "Business" },
  { slug: "hashtag-generator", name: "Hashtag Generator", description: "Generate relevant social media hashtags from a keyword.", category: "Business" },
  { slug: "email-subject-line-tester", name: "Email Subject Line Tester", description: "Score your email subject line for open rate potential.", category: "Business" },
  { slug: "readability-score", name: "Readability Score", description: "Get the Flesch-Kincaid readability score of any text.", category: "Business" },
  { slug: "keyword-density-checker", name: "Keyword Density Checker", description: "Analyze word frequency and keyword density in any text.", category: "Business" },
  { slug: "social-media-counter", name: "Social Media Character Counter", description: "Check character limits for Twitter/X, Instagram, LinkedIn, and TikTok.", category: "Business" },

  // MATH & SCIENCE (10)
  { slug: "percentage-calculator", name: "Percentage Calculator", description: "Calculate percentages: what is X% of Y, percentage change, and more.", category: "Math & Science" },
  { slug: "fraction-calculator", name: "Fraction Calculator", description: "Add, subtract, multiply, and divide fractions with step-by-step results.", category: "Math & Science" },
  { slug: "gpa-calculator", name: "GPA Calculator", description: "Calculate your GPA from grades and credit hours on a 4.0 scale.", category: "Math & Science" },
  { slug: "grade-calculator", name: "Grade Calculator", description: "Find the grade you need on your final to hit your target average.", category: "Math & Science" },
  { slug: "quadratic-formula-solver", name: "Quadratic Formula Solver", description: "Solve any quadratic equation (ax\u00B2 + bx + c = 0) with steps shown.", category: "Math & Science" },
  { slug: "triangle-calculator", name: "Triangle Calculator", description: "Calculate area, perimeter, and angles of a triangle from its sides.", category: "Math & Science" },
  { slug: "circle-calculator", name: "Circle Calculator", description: "Calculate area, circumference, and diameter from the radius.", category: "Math & Science" },
  { slug: "speed-distance-time", name: "Speed Distance Time Calculator", description: "Solve for speed, distance, or time given the other two values.", category: "Math & Science" },
  { slug: "roman-numeral-converter", name: "Roman Numeral Converter", description: "Convert numbers to Roman numerals or Roman numerals to numbers.", category: "Math & Science" },
  { slug: "scientific-notation-converter", name: "Scientific Notation Converter", description: "Convert between standard numbers and scientific notation.", category: "Math & Science" },

  // FUN & RANDOM (10)
  { slug: "birth-year-calculator", name: "Birth Year Calculator", description: "Enter your age to find your birth year, or birth year to find your age.", category: "Fun & Random" },
  { slug: "chinese-zodiac-calculator", name: "Chinese Zodiac Calculator", description: "Find your Chinese zodiac animal sign from your birth year.", category: "Fun & Random" },
  { slug: "life-expectancy-calculator", name: "Life Expectancy Calculator", description: "Estimate your lifespan based on lifestyle and health factors.", category: "Fun & Random" },
  { slug: "lucky-number-generator", name: "Lucky Number Generator", description: "Generate lucky lottery-style numbers for fun.", category: "Fun & Random" },
  { slug: "decision-wheel", name: "Decision Wheel", description: "Add options and spin a wheel to make a random decision.", category: "Fun & Random" },
  { slug: "love-calculator", name: "Love Calculator", description: "Enter two names and get a fun compatibility score for entertainment.", category: "Fun & Random" },
  { slug: "username-generator", name: "Username Generator", description: "Generate creative and aesthetic username ideas from keywords.", category: "Fun & Random" },
  { slug: "color-converter", name: "Color Converter", description: "Convert colors between HEX, RGB, and HSL with a live preview.", category: "Fun & Random" },
  { slug: "random-quote-generator", name: "Random Quote Generator", description: "Get a random motivational, funny, or philosophical quote.", category: "Fun & Random" },
  { slug: "would-you-rather", name: "Would You Rather", description: "Answer random 'Would You Rather' questions and see how others voted.", category: "Fun & Random" },
];

export function getToolsByCategory(category: Category): Tool[] {
  return tools.filter((t) => t.category === category);
}

export function getRelatedTools(slug: string, count = 6): Tool[] {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) return [];
  const sameCat = tools.filter((t) => t.slug !== slug && t.category === tool.category);
  const result = sameCat.slice(0, count);
  if (result.length < count) {
    const others = tools.filter((t) => t.slug !== slug && t.category !== tool.category);
    result.push(...others.slice(0, count - result.length));
  }
  return result;
}

export const SITE_NAME = "CalcTools";
export const SITE_URL = "https://calctools.vercel.app";
export const SITE_DESCRIPTION = "100 free online calculators, converters, and generators. No signup required.";

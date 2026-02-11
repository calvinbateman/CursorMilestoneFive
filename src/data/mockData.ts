export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming',
].map((s) => ({ value: s, label: s }))

export interface UserProfile {
  fullName: string
  state: string
  monthlyIncome: number
  monthlyRent: number
  monthlyCarPayment: number
  groceriesPerWeek: number
  eatOutPerWeek: number
  preferPlans: boolean
  preferSpontaneous: boolean
}

export const defaultProfile: UserProfile = {
  fullName: 'Alex Morgan',
  state: 'Washington',
  monthlyIncome: 3200,
  monthlyRent: 1200,
  monthlyCarPayment: 280,
  groceriesPerWeek: 85,
  eatOutPerWeek: 2,
  preferPlans: true,
  preferSpontaneous: false,
}

export const dailyTip = {
  title: 'Daily budgeting tip',
  body: 'As soon as you get paid, automatically move a set amount (even 5–10%) into savings. Treat it like a non-negotiable bill. What\'s left is what you live on.',
  footnote: 'Every step counts—even small or uneven ones. We\'re here to help you build habits that work for your situation.',
}

/** Simulated monthly "savings vs goal" for the dashboard chart (connects tip to habits). */
export const savingsChartData = [
  { month: 'Aug', saved: 80, goal: 200 },
  { month: 'Sep', saved: 120, goal: 200 },
  { month: 'Oct', saved: 90, goal: 200 },
  { month: 'Nov', saved: 180, goal: 200 },
  { month: 'Dec', saved: 150, goal: 200 },
  { month: 'Jan', saved: 220, goal: 200 },
]

export const suggestedPrompts = [
  'What\'s a simple first step I can take to save more?',
  'How do I start an emergency fund when I\'m on a tight budget?',
  'What does "pay yourself first" mean in plain English?',
  'How much should I aim to save each month?',
  'Help me understand where my money is going.',
]

export const sampleChatMessages: { role: 'user' | 'assistant'; text: string }[] = []

export const reportSections = [
  { title: 'Spending overview', summary: 'Your spending is in line with your income. Small increases in savings are possible by trimming dining out.' },
  { title: 'Savings progress', summary: 'You\'re on track. Even irregular contributions add up—keep going.' },
  { title: 'Next steps', summary: 'Consider setting up one automatic transfer after payday.' },
]

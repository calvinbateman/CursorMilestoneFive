import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { defaultProfile } from '@/data/mockData'
import { US_STATES } from '@/data/mockData'
import { RefreshCw } from 'lucide-react'

export function UpdateFinancialSituationPage() {
  const [saved, setSaved] = useState(false)
  const [fullName, setFullName] = useState(defaultProfile.fullName)
  const [state, setState] = useState(defaultProfile.state)
  const [monthlyIncome, setMonthlyIncome] = useState(String(defaultProfile.monthlyIncome))
  const [monthlyRent, setMonthlyRent] = useState(String(defaultProfile.monthlyRent))
  const [monthlyCarPayment, setMonthlyCarPayment] = useState(String(defaultProfile.monthlyCarPayment))
  const [groceriesPerWeek, setGroceriesPerWeek] = useState(String(defaultProfile.groceriesPerWeek))
  const [eatOutPerWeek, setEatOutPerWeek] = useState(String(defaultProfile.eatOutPerWeek))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-heading">Update your financial situation</h1>
        <p className="page-subheading">
          Optional—update when things change. Rough numbers are fine, and you can come back anytime.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <RefreshCw className="w-5 h-5 text-primary-600" aria-hidden />
            Your details
          </CardTitle>
          <p className="text-sm text-neutral-600 mt-1">
            We use this only to tailor advice. No pressure to have everything exact—estimates are OK.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <Select
              label="State"
              options={US_STATES}
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
            <Input
              label="Monthly income"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 3200"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              helperText="Approximate is OK"
            />
            <Input
              label="Monthly rent"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 1200"
              value={monthlyRent}
              onChange={(e) => setMonthlyRent(e.target.value)}
            />
            <Input
              label="Monthly car payment"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 280"
              value={monthlyCarPayment}
              onChange={(e) => setMonthlyCarPayment(e.target.value)}
            />
            <Input
              label="Groceries per week (approx.)"
              type="text"
              inputMode="decimal"
              value={groceriesPerWeek}
              onChange={(e) => setGroceriesPerWeek(e.target.value)}
            />
            <Input
              label="Times you eat out per week"
              type="text"
              inputMode="numeric"
              value={eatOutPerWeek}
              onChange={(e) => setEatOutPerWeek(e.target.value)}
            />
            <Button type="submit" disabled={saved}>
              {saved ? 'Saved ✓' : 'Save changes'}
            </Button>
            {saved && (
              <p className="text-sm text-primary-600" role="status">
                Your updates have been saved. You can change these anytime.
              </p>
            )}
          </form>
        </CardContent>
      </Card>

      <p className="text-sm text-neutral-500">
        You can update this whenever your situation changes—new job, move, or just better numbers. We won’t nag you to keep it “perfect.”
      </p>
    </div>
  )
}

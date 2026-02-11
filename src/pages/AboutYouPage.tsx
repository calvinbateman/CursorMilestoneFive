import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { US_STATES } from '@/data/mockData'
import { useState } from 'react'

export function AboutYouPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [state, setState] = useState('')
  const [monthlyIncome, setMonthlyIncome] = useState('')
  const [monthlyRent, setMonthlyRent] = useState('')
  const [monthlyCarPayment, setMonthlyCarPayment] = useState('')
  const [groceriesPerWeek, setGroceriesPerWeek] = useState('')
  const [eatOutPerWeek, setEatOutPerWeek] = useState('')
  const [preferPlans, setPreferPlans] = useState(false)
  const [preferSpontaneous, setPreferSpontaneous] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/orientation')
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col py-8 px-4">
      <div className="container-tight max-w-lg">
        <Link
          to="/create-account"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Back
        </Link>
        <Logo size="sm" className="mb-6" />
        <h1 className="page-heading">About you</h1>
        <p className="page-subheading mb-2">
          To train your personal AI agent.
        </p>
        <p className="text-sm text-neutral-600 mb-6">
          Rough estimates are fine—we use this only to tailor advice to your situation. We&apos;re here to help, not to judge. You can update or skip details anytime later.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full name"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Select
            label="State"
            options={US_STATES}
            placeholder="Select state"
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
            label="About how much do you spend on groceries per week?"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 85"
            value={groceriesPerWeek}
            onChange={(e) => setGroceriesPerWeek(e.target.value)}
          />
          <Input
            label="How many times a week do you typically eat out?"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 2"
            value={eatOutPerWeek}
            onChange={(e) => setEatOutPerWeek(e.target.value)}
          />
          <div className="space-y-2 pt-2">
            <Checkbox
              label="I prefer to make plans"
              checked={preferPlans}
              onChange={(e) => setPreferPlans(e.target.checked)}
            />
            <Checkbox
              label="I prefer to be spontaneous"
              checked={preferSpontaneous}
              onChange={(e) => setPreferSpontaneous(e.target.checked)}
            />
          </div>
          <Button type="submit" fullWidth size="lg" className="mt-6">
            Submit
          </Button>
        </form>
      </div>
    </div>
  )
}

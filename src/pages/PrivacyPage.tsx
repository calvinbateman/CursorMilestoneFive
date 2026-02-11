import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Shield } from 'lucide-react'

export function PrivacyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-heading">Privacy & your data</h1>
        <p className="page-subheading">How we use and protect what you share.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="w-5 h-5 text-primary-600" aria-hidden />
            Your information is safe
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-neutral-700">
          <p>
            We use the details you provide (income, expenses, preferences) only to personalize your AI advice. We do not sell your data to third parties.
          </p>
          <p>
            We do not connect to your bank or move money unless you explicitly choose to link an account and authorize an action. You stay in control.
          </p>
          <p>
            You can update or delete your information anytime from Update your financial situation or by contacting support. We’ll communicate any changes to our practices clearly.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

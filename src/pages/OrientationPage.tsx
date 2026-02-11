import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { XCircle, Shield, MessageCircle, TrendingUp } from 'lucide-react'

export function OrientationPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col py-8 px-4">
      <div className="container-tight max-w-xl">
        <Link
          to="/about-you"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Back
        </Link>
        <Logo size="sm" className="mb-6" />
        <h1 className="page-heading">What 2Cents does for you</h1>
        <p className="page-subheading mb-8">
          A quick overview so you know what to expect—and why it&apos;s worth coming back.
        </p>

        <div className="space-y-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageCircle className="w-5 h-5 text-primary-600" />
                Chat with your AI advisor
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-neutral-600">
                Ask questions in plain English. Get advice that fits your situation—no jargon, no judgment. Small or uneven steps still count.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                Daily tips and habits
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-neutral-600">
                One tip at a time, tied to your habits when possible. You stay in control; we suggest, you decide.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="w-5 h-5 text-primary-600" />
                Your data stays private
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-neutral-600">
                We use what you share only to personalize advice. We don&apos;t connect to your bank unless you choose to. You can update or delete your info anytime.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-xl bg-neutral-100 border border-neutral-200 p-4 mb-8">
          <h2 className="font-semibold text-neutral-900 mb-2">What 2Cents won&apos;t do</h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" aria-hidden />
              <span>Replace a licensed financial advisor or tax professional for complex decisions.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" aria-hidden />
              <span>Access your accounts or move money without your explicit action.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" aria-hidden />
              <span>Judge you for where you are—we&apos;re here to help you move forward.</span>
            </li>
          </ul>
        </div>

        <Button
          fullWidth
          size="lg"
          onClick={() => navigate('/app/home')}
        >
          Get started
        </Button>
      </div>
    </div>
  )
}

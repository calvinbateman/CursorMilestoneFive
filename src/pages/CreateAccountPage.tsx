import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useState } from 'react'

export function CreateAccountPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)

  const emailError = emailTouched && !email.trim() ? 'Email is required' : undefined
  const passwordError = passwordTouched && !password ? 'Password is required' : undefined
  const canSubmit = email.trim() && password && !emailError && !passwordError

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    navigate('/about-you')
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-sm">
        <Link to="/" className="inline-block mb-8">
          <Logo size="md" />
        </Link>
        <h1 className="page-heading mt-2">Create account</h1>
        <p className="page-subheading mb-6">
          Quick sign-up—no long forms. Next we&apos;ll ask a few optional questions so your advice can be tailored to you. You can skip or update them anytime.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setEmailTouched(true)}
            error={emailError}
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setPasswordTouched(true)}
            error={passwordError}
            autoComplete="new-password"
          />
          <Button type="submit" fullWidth size="lg" disabled={!canSubmit}>
            Register
          </Button>
        </form>
        <p className="text-center text-sm text-neutral-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}

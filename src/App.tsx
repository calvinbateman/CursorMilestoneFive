import { Routes, Route, Navigate } from 'react-router-dom'
import { LayoutShell } from '@/components/layout/LayoutShell'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { CreateAccountPage } from '@/pages/CreateAccountPage'
import { AboutYouPage } from '@/pages/AboutYouPage'
import { OrientationPage } from '@/pages/OrientationPage'
import { HomeDashboardPage } from '@/pages/HomeDashboardPage'
import { ChatPage } from '@/pages/ChatPage'
import { FinanceReportPage } from '@/pages/FinanceReportPage'
import { UpdateFinancialSituationPage } from '@/pages/UpdateFinancialSituationPage'
import { PrivacyPage } from '@/pages/PrivacyPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/create-account" element={<CreateAccountPage />} />
      <Route path="/about-you" element={<AboutYouPage />} />
      <Route path="/orientation" element={<OrientationPage />} />
      <Route path="/app" element={<LayoutShell />}>
        <Route index element={<Navigate to="/app/home" replace />} />
        <Route path="home" element={<HomeDashboardPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="report" element={<FinanceReportPage />} />
        <Route path="update-finances" element={<UpdateFinancialSituationPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

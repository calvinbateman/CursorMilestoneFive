import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { dailyTip, savingsChartData } from '@/data/mockData'
import { MessageCircle } from 'lucide-react'
import { useMemo } from 'react'

export function HomeDashboardPage() {
  const maxVal = useMemo(
    () => Math.max(...savingsChartData.map((d) => Math.max(d.saved, d.goal))),
    []
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-heading">Home</h1>
        <p className="page-subheading">Your daily tip and progress at a glance.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{dailyTip.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-neutral-700 leading-relaxed">
            {dailyTip.body}
          </p>
          <p className="text-sm text-neutral-500 italic">
            {dailyTip.footnote}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">How this connects to you</CardTitle>
          <p className="text-sm text-neutral-600 mt-1">
            Below: how much you put toward savings each month vs a simple goal. Even small or uneven months add up.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full" role="img" aria-label="Line chart: monthly savings vs goal over 6 months">
            <svg viewBox="0 0 400 180" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              {savingsChartData.map((d, i) => {
                const x = (i / (savingsChartData.length - 1)) * 380 + 10
                const ySaved = 160 - (d.saved / maxVal) * 140
                const yGoal = 160 - (d.goal / maxVal) * 140
                const next = savingsChartData[i + 1]
                const nextX = next ? ( (i + 1) / (savingsChartData.length - 1)) * 380 + 10 : x
                const nextYSaved = next ? 160 - (next.saved / maxVal) * 140 : ySaved
                const nextYGoal = next ? 160 - (next.goal / maxVal) * 140 : yGoal
                return (
                  <g key={d.month}>
                    {next && (
                      <>
                        <line x1={x} y1={ySaved} x2={nextX} y2={nextYSaved} stroke="rgb(53, 153, 110)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <line x1={x} y1={yGoal} x2={nextX} y2={nextYGoal} stroke="rgb(203, 213, 225)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                      </>
                    )}
                    <circle cx={x} cy={ySaved} r="4" fill="rgb(53, 153, 110)" />
                  </g>
                )
              })}
            </svg>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2">
            {savingsChartData.map((d) => (
              <span key={d.month} className="text-xs text-neutral-500">{d.month}</span>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-primary-500 rounded" aria-hidden />
              Saved
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 border-t border-dashed border-neutral-400" aria-hidden />
              Goal
            </span>
          </div>
        </CardContent>
      </Card>

      <Link
        to="/app/chat"
        className="fixed bottom-6 right-6 flex items-center justify-center w-14 h-14 rounded-full bg-primary-600 text-white shadow-soft-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </Link>
    </div>
  )
}

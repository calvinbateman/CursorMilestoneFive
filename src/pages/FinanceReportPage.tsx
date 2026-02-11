import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { reportSections } from '@/data/mockData'
import { FileText } from 'lucide-react'

export function FinanceReportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-heading">Your financial report</h1>
        <p className="page-subheading">A snapshot of your situation and suggested next steps.</p>
      </div>

      <div className="space-y-4">
        {reportSections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="w-5 h-5 text-primary-600" aria-hidden />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-neutral-700 text-sm leading-relaxed">{section.summary}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-sm text-neutral-500">
        This report is based on the info you’ve shared. Update your financial situation anytime to keep advice relevant.
      </p>
    </div>
  )
}

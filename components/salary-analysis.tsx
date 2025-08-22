"use client"

import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Info } from "lucide-react"

interface SalaryPoint {
  date: string
  value: number
  is_estimate: boolean
  evidence: string
  label?: string
}

interface SalaryAnalysisProps {
  data: SalaryPoint[]
  analysis: string
}

export function SalaryAnalysis({ data, analysis }: SalaryAnalysisProps) {
  const [hoveredPoint, setHoveredPoint] = useState<SalaryPoint | null>(null)

  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split("-")
    return `${year}年${month}月`
  }

  // 确保薪资数据为纯数字
  const normalizeValue = (value: any): number => {
    if (typeof value === 'number') return value
    if (typeof value === 'string') {
      // 移除所有非数字字符，提取纯数字
      const numStr = value.replace(/[^\d.]/g, '')
      return parseFloat(numStr) || 0
    }
    return 0
  }

  // 处理数据，确保value为纯数字
  const normalizedData = data.map(item => ({
    ...item,
    value: normalizeValue(item.value)
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg max-w-xs">
          <p className="font-medium text-card-foreground mb-2">{formatDate(label)}</p>
          <p className="text-sm text-muted-foreground mb-2">
            年薪: <span className="font-medium text-primary">{data.value}k</span>
            {data.is_estimate && <span className="text-orange-500 ml-2">(估值)</span>}
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">{data.evidence}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">薪资估值分析</h2>
          <p className="text-sm text-muted-foreground">基于历史数据的薪资增长趋势</p>
        </div>
      </div>

      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={normalizedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tickFormatter={formatDate} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              radius={[4, 4, 0, 0]}
            >
              {normalizedData.map((entry, index) => (
                <Bar key={`cell-${index}`} fill={entry.is_estimate ? "#f97316" : "hsl(var(--primary))"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-card-foreground mb-2">分析洞察</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{analysis}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded"></div>
          <span>实际薪资</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded"></div>
          <span>估值薪资</span>
        </div>
      </div>
    </div>
  )
}

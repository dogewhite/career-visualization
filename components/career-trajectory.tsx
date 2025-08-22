"use client"

import { Route, Clock, TrendingUp, Users, Award } from "lucide-react"

import { TrajectoryMetrics } from "@/types/streamlit-data"

interface CareerTrajectoryProps {
  analysis: string
  metrics?: TrajectoryMetrics
}

export function CareerTrajectory({ analysis, metrics }: CareerTrajectoryProps) {
  // 默认指标值（如果未提供）
  const defaultMetrics: TrajectoryMetrics = {
    average_tenure_months: 45,
    growth_index: "中高",
    short_tenure_ratio: 0,
    development_type: "稳步上升"
  }
  
  const displayMetrics = metrics || defaultMetrics
  return (
    <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Route className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">生涯轨迹分析</h2>
          <p className="text-sm text-muted-foreground">深度解析职业发展路径与成长模式</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-4 border border-primary/10">
          <div className="prose prose-sm max-w-none text-card-foreground">
            <p className="leading-relaxed whitespace-pre-line">{analysis}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
            <div className="text-lg font-semibold text-card-foreground">{displayMetrics.average_tenure_months}个月</div>
            <div className="text-xs text-muted-foreground">平均任期</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <div className="text-lg font-semibold text-card-foreground">{displayMetrics.growth_index}</div>
            <div className="text-xs text-muted-foreground">成长指数</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="text-lg font-semibold text-card-foreground">{displayMetrics.short_tenure_ratio}%</div>
            <div className="text-xs text-muted-foreground">短任占比</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Award className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <div className="text-lg font-semibold text-card-foreground">{displayMetrics.development_type}</div>
            <div className="text-xs text-muted-foreground">发展类型</div>
          </div>
        </div>
      </div>
    </div>
  )
}

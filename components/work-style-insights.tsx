"use client"

import { Brain, Target, Users, Zap, Shield, Lightbulb } from "lucide-react"

import { WorkStyleMetrics } from "@/types/streamlit-data"

interface WorkStyleInsightsProps {
  analysis: string
  metrics?: WorkStyleMetrics
}

export function WorkStyleInsights({ analysis, metrics }: WorkStyleInsightsProps) {
  // 默认指标值（如果未提供）
  const defaultMetrics: WorkStyleMetrics = {
    professional_depth: "极高",
    system_analysis: "高", 
    communication: "中等",
    execution_speed: "高",
    compliance_awareness: "高",
    innovation_ability: "中高",
    recommended_roles: ["中台技术产品", "系统架构师", "技术平台负责人", "跨部门协作角色"]
  }
  
  const displayMetrics = metrics || defaultMetrics
  
  const styleMetrics = [
    { label: "专业深耕", value: displayMetrics.professional_depth, icon: Target, color: "text-green-500" },
    { label: "系统分析", value: displayMetrics.system_analysis, icon: Brain, color: "text-blue-500" },
    { label: "沟通外向", value: displayMetrics.communication, icon: Users, color: "text-orange-500" },
    { label: "执行速度", value: displayMetrics.execution_speed, icon: Zap, color: "text-purple-500" },
    { label: "合规意识", value: displayMetrics.compliance_awareness, icon: Shield, color: "text-cyan-500" },
    { label: "创新能力", value: displayMetrics.innovation_ability, icon: Lightbulb, color: "text-yellow-500" },
  ]

  return (
    <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">工作风格洞悉</h2>
          <p className="text-sm text-muted-foreground">基于履历分析的工作特质与适配建议</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {styleMetrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <div key={index} className="bg-muted/30 rounded-lg p-4 text-center">
              <IconComponent className={`w-6 h-6 mx-auto mb-2 ${metric.color}`} />
              <div className="font-medium text-card-foreground text-sm">{metric.label}</div>
              <div className={`text-xs font-semibold ${metric.color}`}>{metric.value}</div>
            </div>
          )
        })}
      </div>

      <div className="bg-gradient-to-r from-accent/5 to-primary/5 rounded-lg p-4 border border-accent/10">
        <div className="prose prose-sm max-w-none text-card-foreground">
          <p className="leading-relaxed whitespace-pre-line">{analysis}</p>
        </div>
      </div>

      <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
        <div className="text-sm font-medium text-primary mb-1">推荐岗位匹配</div>
        <div className="text-xs text-muted-foreground">
          {displayMetrics.recommended_roles.join(' • ')}
        </div>
      </div>
    </div>
  )
}

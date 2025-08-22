"use client"

import React, { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { StreamlitCareerData } from "@/types/streamlit-data"
import { CareerTimeline } from "@/components/career-timeline"
import { SalaryAnalysis } from "@/components/salary-analysis"
import { CareerTrajectory } from "@/components/career-trajectory"
import { WorkStyleInsights } from "@/components/work-style-insights"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function RenderPage() {
  const params = useParams()
  const renderId = params.id as string
  
  const [data, setData] = useState<StreamlitCareerData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRenderData = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`/api/render?id=${renderId}`)
        
        if (response.ok) {
          const result = await response.json()
          if (result.success && result.data) {
            setData(result.data)
          } else {
            setError(result.message || '未找到渲染数据')
          }
        } else if (response.status === 404) {
          setError('渲染页面不存在或已过期')
        } else {
          setError('获取数据失败')
        }
      } catch (err) {
        setError('网络错误')
        console.error('获取渲染数据失败:', err)
      } finally {
        setLoading(false)
      }
    }

    if (renderId) {
      fetchRenderData()
    }
  }, [renderId])

  // 使用默认主题色配置

  // 加载状态
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="w-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-lg text-muted-foreground">正在加载职业数据...</p>
              <p className="text-sm text-muted-foreground mt-2">渲染ID: {renderId}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // 错误状态
  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="w-full">
            <CardContent className="py-12">
              <Alert className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {error || '未找到渲染数据'}
                </AlertDescription>
              </Alert>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">渲染ID: {renderId}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  请检查渲染链接是否正确，或数据是否已过期（1小时有效期）
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // 正常渲染数据
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            职业生涯可视化报告
          </h1>
          <p className="text-lg text-muted-foreground">
            深度分析职业发展轨迹与成长路径
          </p>
        </div>

        <div className="space-y-8">
          {/* 职业时间线 */}
          <CareerTimeline data={data.career_experiences} />

          {/* 薪资分析 + 职业轨迹 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SalaryAnalysis 
              data={data.salary_history} 
              analysis={data.salary_analysis} 
            />
            <CareerTrajectory 
              analysis={data.trajectory_analysis}
              metrics={data.trajectory_metrics}
            />
          </div>

          {/* 工作风格洞察 */}
          <WorkStyleInsights 
            analysis={data.work_style_analysis}
            metrics={data.work_style_metrics}
          />
        </div>

        {/* 页面信息 */}
        <div className="mt-12 text-center">
          <Card className="inline-block">
            <CardContent className="p-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>渲染时间: {new Date().toLocaleString('zh-CN')}</span>
                <span>•</span>
                <span>数据来源: Streamlit</span>
                <span>•</span>
                <span className="font-mono text-xs">ID: {renderId}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

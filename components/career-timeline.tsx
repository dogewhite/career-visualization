"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Building2, Users, Award, MapPin, Briefcase } from "lucide-react"

interface CareerItem {
  start_date: string
  end_date: string | null
  company_name: string
  company_type: string
  company_size: string
  department: string
  job_title: string
  salary: string
  job_description: string
  reporting_to: string
  achievements: string[]
}

interface CareerTimelineProps {
  data: CareerItem[]
}

export function CareerTimeline({ data }: CareerTimelineProps) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "至今"
    const [year, month] = dateStr.split("-")
    return `${year}.${month}`
  }

  const sortedData = [...data].sort(
    (a, b) => new Date(a.start_date + "-01").getTime() - new Date(b.start_date + "-01").getTime(),
  )

  const getNodePosition = (index: number, total: number) => {
    const minSpacing = 15
    const maxSpacing = 85
    const totalSpacing = maxSpacing - minSpacing

    const progress = total === 1 ? 0.5 : index / (total - 1)
    const x = minSpacing + progress * totalSpacing

    let y = 50

    if (progress <= 0.5) {
      const t = progress * 2
      const p0 = { x: 5, y: 50 }
      const p1 = { x: 25, y: 35 }
      const p2 = { x: 50, y: 50 }
      y = Math.pow(1 - t, 2) * p0.y + 2 * (1 - t) * t * p1.y + Math.pow(t, 2) * p2.y
    } else {
      const t = (progress - 0.5) * 2
      const p0 = { x: 50, y: 50 }
      const p1 = { x: 75, y: 65 }
      const p2 = { x: 95, y: 50 }
      y = Math.pow(1 - t, 2) * p0.y + 2 * (1 - t) * t * p1.y + Math.pow(t, 2) * p2.y
    }

    const isAbove = index % 2 === 0

    return { x, y, isAbove }
  }

  return (
    <div className="relative w-full max-w-6xl mx-auto p-8">
      {/* 统计卡片 - 放在时间线上方 */}
      <div className="flex justify-end mb-4">
        <Card className="w-64 border-0 bg-gradient-to-br from-primary/5 via-card to-accent/5 backdrop-blur-sm shadow-lg">
          <CardContent className="p-3">
            <h3 className="text-base font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3 text-center">
              职业发展统计
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center group">
                <div className="w-10 h-10 mx-auto mb-1.5 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-bold text-primary-foreground">{sortedData.length}</span>
                </div>
                <div className="text-xs font-medium text-foreground">工作经历</div>
              </div>
              <div className="text-center group">
                <div className="w-10 h-10 mx-auto mb-1.5 rounded-xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-bold text-accent-foreground">
                    {Math.round(
                      sortedData.reduce((total, item) => {
                        const endDate = item.end_date ? new Date(item.end_date + "-01") : new Date()
                        const startDate = new Date(item.start_date + "-01")
                        
                        // 检查日期是否有效
                        if (isNaN(endDate.getTime()) || isNaN(startDate.getTime())) {
                          return total
                        }
                        
                        // 计算月份差异（更准确的方法）
                        const yearDiff = endDate.getFullYear() - startDate.getFullYear()
                        const monthDiff = endDate.getMonth() - startDate.getMonth()
                        const months = yearDiff * 12 + monthDiff
                        
                        return total + Math.max(0, months)
                      }, 0) || 0
                    )}
                  </span>
                </div>
                <div className="text-xs font-medium text-foreground">总月数</div>
              </div>
              <div className="text-center group">
                <div className="w-10 h-10 mx-auto mb-1.5 rounded-xl bg-gradient-to-br from-chart-3 to-chart-3/80 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-bold text-white">
                    {sortedData.reduce((total, item) => total + item.achievements.length, 0)}
                  </span>
                </div>
                <div className="text-xs font-medium text-foreground">成就数</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="relative h-96 mb-8">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 5 50 Q 25 35, 50 50 Q 75 65, 95 50"
            stroke="url(#curveGradient)"
            strokeWidth="0.3"
            fill="none"
            className="drop-shadow-sm"
          />

          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {sortedData.map((item, index) => {
          const position = getNodePosition(index, sortedData.length)
          const isHovered = hoveredItem === index

          return (
            <div
              key={index}
              className="absolute"
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div
                className={`w-4 h-4 rounded-full border-4 border-white shadow-lg transition-all duration-300 cursor-pointer ${
                  isHovered
                    ? "bg-primary scale-150 shadow-xl shadow-primary/30"
                    : "bg-gradient-to-br from-primary to-accent hover:scale-125"
                }`}
              />

              <div
                className={`absolute ${position.isAbove ? "bottom-8" : "top-8"} left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                  isHovered ? "opacity-0 scale-95" : "opacity-100 scale-100"
                }`}
              >
                <Card className="w-64 border-0 shadow-lg bg-card/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="text-center space-y-2">
                      <div className="text-xs text-muted-foreground font-medium">
                        {formatDate(item.start_date)} - {formatDate(item.end_date)}
                      </div>
                      <div className="font-semibold text-sm text-foreground">{item.job_title}</div>
                      <div className="text-xs text-muted-foreground">{item.company_name}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div
                className={`absolute ${position.isAbove ? "bottom-8" : "top-8"} left-1/2 transform -translate-x-1/2 transition-all duration-300 z-10 ${
                  isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <Card className="w-80 border-0 shadow-2xl bg-card/98 backdrop-blur-md">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-center border-b border-border/50 pb-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Building2 className="w-5 h-5 text-primary" />
                          <h3 className="font-bold text-lg text-foreground">{item.job_title}</h3>
                        </div>
                        <div className="flex items-center justify-center gap-2 mb-3">
                          <span className="font-semibold text-muted-foreground">{item.company_name}</span>
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            {item.company_type}
                          </Badge>
                        </div>
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                          {item.salary}
                        </Badge>
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">
                            {formatDate(item.start_date)} - {formatDate(item.end_date)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">{item.company_size}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">{item.department}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">{item.reporting_to}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-border/50">
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {item.job_description}
                        </p>
                      </div>

                      {item.achievements && item.achievements.length > 0 && (
                        <div className="pt-2 border-t border-border/50">
                          <div className="flex items-center gap-2 mb-2">
                            <Award className="w-4 h-4 text-accent" />
                            <span className="font-medium text-sm">主要成就</span>
                          </div>
                          <div className="space-y-1">
                            {item.achievements.slice(0, 2).map((achievement, achIndex) => (
                              <div key={achIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                                <span className="text-xs text-muted-foreground leading-relaxed">{achievement}</span>
                              </div>
                            ))}
                            {item.achievements.length > 2 && (
                              <div className="text-xs text-muted-foreground/70 pl-3.5">
                                +{item.achievements.length - 2} 更多成就...
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )
        })}
      </div>


    </div>
  )
}

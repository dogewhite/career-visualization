"use client"

import React, { useState } from "react"
import { StreamlitCareerData } from "@/types/streamlit-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Copy, ExternalLink, Send } from "lucide-react"

export default function TestRenderPage() {
  const [jsonData, setJsonData] = useState('')
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  // 示例数据
  const exampleData: StreamlitCareerData = {
    career_experiences: [
      {
        start_date: "2020-01",
        end_date: "2021-08",
        company_name: "阿里巴巴",
        company_type: "电商科技",
        company_size: "10000+人",
        department: "淘宝技术部",
        job_title: "高级前端工程师",
        salary: "25-35K/月",
        job_description: "负责淘宝主站核心页面开发和性能优化，参与双11大促技术保障。深度参与前端基础设施建设和技术方案制定。",
        reporting_to: "资深技术专家",
        achievements: [
          "双11页面零故障运行，承载千万级PV",
          "首屏加载时间优化至1.2s，提升60%",
          "设计并实现微前端架构方案",
          "获得年度技术创新奖"
        ]
      },
      {
        start_date: "2021-09",
        end_date: null,
        company_name: "字节跳动",
        company_type: "互联网科技",
        company_size: "15000+人",
        department: "抖音技术部",
        job_title: "前端架构师",
        salary: "50-70K/月",
        job_description: "负责抖音前端技术架构设计和团队技术方向规划。主导大型技术项目，推动前端工程化和自动化建设，培养高级技术人才。",
        reporting_to: "技术VP",
        achievements: [
          "设计新一代前端架构，支撑日活6亿用户",
          "建立前端监控体系，故障发现时间缩短90%",
          "培养15名高级工程师",
          "获得公司年度杰出贡献奖"
        ]
      }
    ],
    salary_history: [
      {
        date: "2020-01",
        value: 300,
        is_estimate: false,
        evidence: "阿里巴巴 高级前端工程师 月薪30k"
      },
      {
        date: "2021-09",
        value: 600,
        is_estimate: false,
        evidence: "字节跳动 前端架构师 月薪60k"
      },
      {
        date: "2025-01",
        value: 800,
        is_estimate: true,
        evidence: "基于当前技能水平和市场行情的模型估算值"
      }
    ],
    salary_analysis: "薪资增长趋势健康，年均增长率约40%。从传统大厂向新兴互联网公司转型成功，薪资水平处于行业前25%分位。预期未来3年内有望突破年薪百万。",
    trajectory_analysis: "该候选人展现出稳定的上升轨迹，从高级工程师成功转型为架构师。在阿里巴巴期间积累了大型项目经验和性能优化能力，在字节跳动进一步发展了架构设计和团队管理能力。职业发展路径清晰，技术深度和管理能力并重。",
    work_style_analysis: "典型的技术专家型人才，具备强烈的技术驱动特质。在大厂环境中表现出色，善于在复杂业务场景中设计可扩展的技术方案。注重技术创新和人才培养，具备良好的跨团队协作能力。",
    trajectory_metrics: {
      average_tenure_months: 20,
      growth_index: "高",
      short_tenure_ratio: 0,
      development_type: "快速上升"
    },
    work_style_metrics: {
      professional_depth: "极高",
      system_analysis: "高",
      communication: "中等",
      execution_speed: "高",
      compliance_awareness: "高",
      innovation_ability: "极高",
      recommended_roles: ["技术架构师", "前端技术专家", "团队技术负责人", "技术创新推动者"]
    }
  }

  const handleLoadExample = () => {
    setJsonData(JSON.stringify(exampleData, null, 2))
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      setResponse(null)

      const data = JSON.parse(jsonData)
      
      const res = await fetch('/api/render', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await res.json()
      setResponse(result)
    } catch (error) {
      setResponse({
        success: false,
        message: error instanceof Error ? error.message : '请求失败'
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">渲染服务测试</h1>
          <p className="text-muted-foreground">
            测试从Streamlit接收数据并生成渲染页面的功能
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 左侧：数据输入 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                数据输入
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button onClick={handleLoadExample} variant="outline">
                  加载示例数据
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={!jsonData || loading}
                  className="flex-1"
                >
                  {loading ? '发送中...' : '发送到渲染API'}
                </Button>
              </div>

              <Textarea
                value={jsonData}
                onChange={(e) => setJsonData(e.target.value)}
                placeholder="请粘贴或输入JSON数据..."
                className="min-h-[400px] font-mono text-sm"
              />
            </CardContent>
          </Card>

          {/* 右侧：响应结果 */}
          <Card>
            <CardHeader>
              <CardTitle>API响应</CardTitle>
            </CardHeader>
            <CardContent>
              {response ? (
                <div className="space-y-4">
                  <Alert className={response.success ? 'border-green-500' : 'border-red-500'}>
                    <AlertDescription className={response.success ? 'text-green-700' : 'text-red-700'}>
                      {response.message}
                    </AlertDescription>
                  </Alert>

                  {response.success && response.render_url && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">渲染页面URL:</label>
                        <div className="flex gap-2 mt-1">
                          <input
                            type="text"
                            value={response.render_url}
                            readOnly
                            className="flex-1 px-3 py-2 text-sm border rounded-md bg-muted"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(response.render_url)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => window.open(response.render_url, '_blank')}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">iframe嵌入代码:</label>
                        <Textarea
                          value={`<iframe src="${response.render_url}" width="100%" height="800" frameborder="0"></iframe>`}
                          readOnly
                          className="mt-1 text-sm font-mono"
                          rows={3}
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium">完整响应:</label>
                    <pre className="mt-1 p-3 bg-muted rounded-md text-sm overflow-auto">
                      {JSON.stringify(response, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  发送数据后，这里会显示API响应结果
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Python/Streamlit调用示例 */}
        <Card>
          <CardHeader>
            <CardTitle>Streamlit调用示例</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
{`import requests
import streamlit as st

# 准备数据
career_data = {
    "career_experiences": [...],
    "salary_history": [...],
    "salary_analysis": "薪资分析文本",
    "trajectory_analysis": "轨迹分析文本", 
    "work_style_analysis": "工作风格分析文本"
}

# 发送到Next.js渲染服务
# 生产环境使用您的域名，开发环境使用localhost
BASE_URL = "https://your-domain.vercel.app"  # 替换为您的实际域名
# BASE_URL = "http://localhost:3000"  # 开发环境

response = requests.post(
    f"{BASE_URL}/api/render",
    json=career_data,
    headers={"Content-Type": "application/json"}
)

if response.status_code == 200:
    result = response.json()
    if result["success"]:
        render_url = result["render_url"]
        
        # 在Streamlit中嵌入iframe
        st.components.v1.iframe(
            src=render_url,
            width=1200,
            height=800,
            scrolling=True
        )
    else:
        st.error(f"渲染失败: {result['message']}")
else:
    st.error(f"请求失败: {response.status_code}")`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

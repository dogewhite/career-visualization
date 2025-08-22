import { CareerTimeline } from "@/components/career-timeline"
import { SalaryAnalysis } from "@/components/salary-analysis"
import { CareerTrajectory } from "@/components/career-trajectory"
import { WorkStyleInsights } from "@/components/work-style-insights"

// 示例数据 - 原始静态版本，用于展示页面效果
const careerData = {
  career: [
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
        "获得年度技术创新奖",
      ],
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
        "获得公司年度杰出贡献奖",
      ],
    },
  ],
}

const salaryData = [
  {
    date: "2020-01",
    value: 300,
    is_estimate: false,
    evidence: "阿里巴巴 高级前端工程师 月薪30k",
  },
  {
    date: "2021-09",
    value: 600,
    is_estimate: false,
    evidence: "字节跳动 前端架构师 月薪60k",
  },
  {
    date: "2025-01",
    value: 800,
    is_estimate: true,
    evidence: "基于当前技能水平和市场行情的模型估算值",
  },
]

const trajectoryAnalysis = "该候选人展现出稳定的上升轨迹，从高级工程师成功转型为架构师。在阿里巴巴期间积累了大型项目经验和性能优化能力，在字节跳动进一步发展了架构设计和团队管理能力。职业发展路径清晰，技术深度和管理能力并重。"

const workStyleAnalysis = "典型的技术专家型人才，具备强烈的技术驱动特质。在大厂环境中表现出色，善于在复杂业务场景中设计可扩展的技术方案。注重技术创新和人才培养，具备良好的跨团队协作能力。"

const salaryAnalysisText = "薪资增长趋势健康，年均增长率约40%。从传统大厂向新兴互联网公司转型成功，薪资水平处于行业前25%分位。预期未来3年内有望突破年薪百万。"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            职业生涯可视化报告
          </h1>
          <p className="text-lg text-muted-foreground">深度分析职业发展轨迹与成长路径</p>
          <p className="text-sm text-muted-foreground mt-2">
            🚀 动态渲染服务请访问: <a href="/test-render" className="text-primary hover:underline">/test-render</a>
          </p>
        </div>

        <div className="space-y-8">
          <CareerTimeline data={careerData.career} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SalaryAnalysis data={salaryData} analysis={salaryAnalysisText} />
            <CareerTrajectory analysis={trajectoryAnalysis} />
          </div>

          <WorkStyleInsights analysis={workStyleAnalysis} />
        </div>
      </div>
    </div>
  )
}

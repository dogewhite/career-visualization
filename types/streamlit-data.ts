// 职业经历数据项
export interface CareerExperience {
  start_date: string              // 格式: "YYYY-MM"
  end_date: string | null         // 格式: "YYYY-MM" 或 null (当前工作)
  company_name: string            // 公司名称
  company_type: string            // 公司类型: "互联网科技", "传统制造业"
  company_size: string            // 公司规模: "500-1000人", "10000+人"
  department: string              // 部门: "技术部", "产品部"
  job_title: string               // 职位名称
  salary: string                  // 薪资范围: "25-35K/月"
  job_description: string         // 工作描述
  reporting_to: string            // 汇报对象: "技术总监", "产品经理"
  achievements: string[]          // 主要成就列表
}

// 薪资历史数据点
export interface SalaryDataPoint {
  date: string                    // 格式: "YYYY-MM"
  value: number                   // 薪资数值 (单位: 百元, 如300表示30k)
  is_estimate: boolean            // 是否为估算值
  evidence: string                // 数据来源证据
  label?: string                  // 可选标签，用于图表显示
}

// 职业轨迹分析数据
export interface TrajectoryMetrics {
  average_tenure_months: number   // 平均任期月数
  growth_index: string           // 成长指数: "中高", "高"
  short_tenure_ratio: number     // 短期任职比例 (0-100)
  development_type: string       // 发展类型: "稳步上升", "跳跃式发展"
}

// 工作风格量化指标
export interface WorkStyleMetrics {
  professional_depth: string     // 专业深耕: "极高", "高", "中等"
  system_analysis: string        // 系统分析: "高", "中等"
  communication: string          // 沟通外向: "高", "中等", "低"
  execution_speed: string        // 执行速度: "高", "中等"
  compliance_awareness: string   // 合规意识: "高", "中等"
  innovation_ability: string     // 创新能力: "中高", "高"
  recommended_roles: string[]    // 推荐岗位匹配
}

// 简化的Streamlit传输数据结构
export interface StreamlitCareerData {
  // === 职业时间线模块数据 ===
  career_experiences: CareerExperience[]  // 职业经历数组 (必需)
  
  // === 薪资分析模块数据 ===
  salary_history: SalaryDataPoint[]       // 薪资历史数组 (必需)
  salary_analysis: string                 // 薪资分析文本 (必需)
  
  // === 职业轨迹模块数据 ===
  trajectory_analysis: string             // 轨迹分析文本 (必需)
  trajectory_metrics?: TrajectoryMetrics  // 量化指标 (可选，如未提供将自动计算)
  
  // === 工作风格洞察模块数据 ===
  work_style_analysis: string             // 工作风格分析文本 (必需)
  work_style_metrics?: WorkStyleMetrics   // 风格量化指标 (可选，如未提供使用默认值)
}

// API响应格式
export interface RenderResponse {
  success: boolean
  message?: string
  render_url?: string
}

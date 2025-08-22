import { NextRequest, NextResponse } from 'next/server'
import { StreamlitCareerData, RenderResponse } from '@/types/streamlit-data'

// 使用全局存储，与render-data API共享
declare global {
  var globalRenderDataStore: Map<string, StreamlitCareerData>
}

if (!global.globalRenderDataStore) {
  global.globalRenderDataStore = new Map()
}

// 获取渲染数据的GET方法
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const renderId = searchParams.get('id')
    
    if (!renderId) {
      return NextResponse.json(
        { success: false, message: '缺少渲染ID参数' },
        { status: 400 }
      )
    }

    const data = global.globalRenderDataStore.get(renderId)
    
    if (!data) {
      return NextResponse.json(
        { success: false, message: '渲染数据不存在或已过期' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: data
    })

  } catch (error) {
    console.error('获取渲染数据失败:', error)
    return NextResponse.json(
      { success: false, message: '服务器错误' },
      { status: 500 }
    )
  }
}

// 接收Streamlit数据的POST方法
export async function POST(request: NextRequest) {
  try {
    // 解析Streamlit发送的数据
    const data: StreamlitCareerData = await request.json()
    
    // 验证必要字段
    if (!data.career_experiences || 
        !data.salary_history || 
        !data.salary_analysis ||
        !data.trajectory_analysis ||
        !data.work_style_analysis) {
      const response: RenderResponse = {
        success: false,
        message: '缺少必要的数据字段: career_experiences, salary_history, salary_analysis, trajectory_analysis, work_style_analysis'
      }
      return NextResponse.json(response, { status: 400 })
    }

    // 验证数组不为空
    if (data.career_experiences.length === 0 || data.salary_history.length === 0) {
      const response: RenderResponse = {
        success: false,
        message: 'career_experiences 和 salary_history 不能为空数组'
      }
      return NextResponse.json(response, { status: 400 })
    }

    // 生成唯一的渲染ID
    const renderId = `render_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // 存储数据到全局存储
    global.globalRenderDataStore.set(renderId, data)
    
    // 设置数据过期时间（1小时后自动清理）
    setTimeout(() => {
      global.globalRenderDataStore.delete(renderId)
    }, 60 * 60 * 1000)

    // 构建渲染页面URL
    const baseUrl = request.nextUrl.origin
    const renderUrl = `${baseUrl}/render/${renderId}`
    
    const response: RenderResponse = {
      success: true,
      message: '数据接收成功，渲染页面已生成',
      render_url: renderUrl
    }

    // 添加CORS头，允许Streamlit跨域访问
    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    })

  } catch (error) {
    console.error('处理渲染请求失败:', error)
    
    const response: RenderResponse = {
      success: false,
      message: '服务器处理错误'
    }
    
    return NextResponse.json(response, { status: 500 })
  }
}

// 处理OPTIONS请求（CORS预检）
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

// 获取存储的渲染数据（内部使用）
export function getRenderData(renderId: string): StreamlitCareerData | null {
  return global.globalRenderDataStore.get(renderId) || null
}

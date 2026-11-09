import type { ToolMeta } from '~/data/tools'
import { getTool } from '~/data/tools'

/**
 * 工具固定页入口：按 slug 查清单并注入工具页 SEO。
 * @param slug 工具 slug，与 pages/ 下的固定页一一对应
 * @returns 工具元数据；清单缺失时抛 404
 */
export function useToolPage(slug: string): ToolMeta {
  const tool = getTool(slug)
  if (!tool) {
    throw createError({ statusCode: 404, statusMessage: '页面不存在' })
  }

  const appConfig = useAppConfig()
  usePageSeo({
    title: `${tool.title} - ${appConfig.title}`,
    description: tool.description,
    path: `/${slug}`,
    type: 'WebApplication',
  })

  return tool
}

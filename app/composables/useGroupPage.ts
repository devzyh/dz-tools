import type { GroupMeta, ToolMeta } from '~/data/tools'
import { getGroup, getToolsByGroup } from '~/data/tools'

/**
 * 分组固定页入口：按 slug 查清单并注入分组页 SEO。
 * @param slug 分组 slug，与 pages/ 下的固定页一一对应
 * @returns 分组元数据与组内可见工具；清单缺失时抛 404
 */
export function useGroupPage(slug: string): { group: GroupMeta; tools: ToolMeta[] } {
  const group = getGroup(slug)
  if (!group) {
    throw createError({ statusCode: 404, statusMessage: '页面不存在' })
  }

  const appConfig = useAppConfig()
  usePageSeo({
    title: `${group.title} - ${appConfig.title}`,
    description: group.description || '',
    path: `/${slug}`,
  })

  return { group, tools: getToolsByGroup(slug) }
}

/**
 * 工具清单：全站唯一的工具/分组元数据源。
 *
 * 消费规则（唯一约定，调整消费方时同步更新此处）：
 * - 首页 getVisibleGroups()：排除 hidden 分组，组内排除 hidden 工具
 * - 全局搜索：tools 排除 hidden 工具（隐藏分组的工具仍可搜到）
 * - 分组页 getToolsByGroup()：组内排除 hidden 工具（隐藏分组页自身可达）
 * - 工具页 getTool()：不区分 hidden，保证隐藏工具可直达
 */

/** 工具分组元数据 */
export interface GroupMeta {
  slug: string
  title: string
  description?: string | null
  sort: number
  hidden?: boolean
}

/** 工具元数据 */
export interface ToolMeta {
  slug: string
  group: string
  title: string
  description: string
  sort: number
  icon?: string
  showHeader?: boolean
  hidden?: boolean
}

/** 分组及其组内可见工具（首页列表形态） */
export interface GroupWithTools extends GroupMeta {
  tools: ToolMeta[]
}

/** 工具分组 */
export const groups: GroupMeta[] = [
  { slug: 'web', title: 'Web', description: null, sort: 1 },
  { slug: 'developer', title: '开发工具', description: null, sort: 2 },
  // slug 不能与工具重名（如工具 crypto），否则首页分组跳转与工具页路由冲突
  { slug: 'cipher', title: '加解密', description: null, sort: 3 },
  { slug: 'text', title: '文本', description: null, sort: 4 },
  { slug: 'converter', title: '转换器', description: null, sort: 5 },
]

/** 工具清单 */
export const tools: ToolMeta[] = [
  // Web
  {
    slug: 'myip',
    group: 'web',
    title: 'IP查询',
    description: '查询当前设备的公网IP地址',
    sort: 0,
    icon: 'Position',
  },
  {
    slug: 'html',
    group: 'web',
    title: 'HTML实体',
    description: '转义或反转义HTML实体',
    sort: 1,
    icon: 'Document',
  },
  {
    slug: 'bandwidth',
    group: 'web',
    title: '带宽网速转换',
    description: '带宽与网速单位互转（Mbps、MB/s 等）',
    sort: 2,
    icon: 'Odometer',
    showHeader: true,
  },
  // 开发工具
  {
    slug: 'json',
    group: 'developer',
    title: 'JSON编辑器',
    description: 'JSON数据的编辑、格式化、压缩、转义等',
    sort: 1,
    icon: 'Document',
    showHeader: false,
  },
  {
    slug: 'xml',
    group: 'developer',
    title: 'XML编辑器',
    description: 'XML的美化、压缩、解码等',
    sort: 2,
    icon: 'Document',
    showHeader: false,
  },
  {
    slug: 'xslt',
    group: 'developer',
    title: 'XSLT测试器',
    description: 'XML数据样式表功能测试',
    sort: 3,
    icon: 'SetUp',
    showHeader: false,
  },
  {
    slug: 'cron',
    group: 'developer',
    title: 'Cron表达式',
    description: 'Quartz Cron表达式解析与执行时间计算（仅支持6位格式）',
    sort: 4,
    icon: 'Timer',
  },
  {
    slug: 'regex',
    group: 'developer',
    title: '正则测试',
    description: '正则表达式在线测试工具，支持匹配高亮、捕获组、位置展示',
    sort: 5,
    icon: 'Search',
    showHeader: false,
  },
  // 加解密
  {
    slug: 'crypt',
    group: 'cipher',
    title: '文本加解密',
    description: '常用加解密算法测试',
    sort: 1,
    icon: 'Lock',
  },
  {
    slug: 'hash',
    group: 'cipher',
    title: '哈希文本',
    description: '计算文本常用哈希算法结果',
    sort: 2,
    icon: 'Lock',
  },
  {
    slug: 'oms-crypt',
    group: 'cipher',
    title: 'OMS加解密',
    description: 'OMS文本加解密，AES/ECB模式，密钥通过SHA1PRNG派生',
    sort: 3,
    icon: 'Lock',
  },
  // 文本
  {
    slug: 'diff',
    group: 'text',
    title: '文本差异',
    description: '对比两个文本的内容，高亮显示差异并支持合并',
    sort: 1,
    icon: 'Document',
    showHeader: false,
  },
  {
    slug: 'password',
    group: 'text',
    title: '随机密码',
    description: '生成随机密码，支持自定义字符集、长度范围、批量生成',
    sort: 2,
    icon: 'Lock',
  },
  {
    slug: 'extract-text',
    group: 'text',
    title: '文本提取器',
    description: '按起止符号提取文本中的内容，支持去重和排序',
    sort: 3,
    icon: 'Tickets',
  },
  {
    slug: 'join-text',
    group: 'text',
    title: '文本连接器',
    description: '将多行文本按包围符号和连接符号拼接输出',
    sort: 4,
    icon: 'Connection',
  },
  {
    slug: 'count-text',
    group: 'text',
    title: '字数统计',
    description: '统计文本的字符、行数、段落等信息',
    sort: 5,
    icon: 'DataAnalysis',
  },
  {
    slug: 'sort-text',
    group: 'text',
    title: '文本排序',
    description: '按名称、数值、长度或自然序对多行文本升序降序排列，支持去重、去空行',
    sort: 6,
    icon: 'Sort',
  },
  {
    slug: 'markdown',
    group: 'text',
    title: 'Markdown 编辑器',
    description: '基于 Vditor 的 Markdown 编辑器，即时渲染，可打开并直接保存本地 Markdown 文件',
    sort: 7,
    icon: 'EditPen',
    showHeader: false,
  },
  // 转换器
  {
    slug: 'base64',
    group: 'converter',
    title: 'Base64文本',
    description: '对文本使用Base64进行编码和解码',
    sort: 1,
    icon: 'Lock',
  },
  {
    slug: 'convert',
    group: 'converter',
    title: '格式转换',
    description: 'JSON、XML、YAML 格式互转',
    sort: 2,
    icon: 'Sort',
  },
  {
    slug: 'timestamp',
    group: 'converter',
    title: '时间戳',
    description: 'Unix时间戳与日期时间互转',
    sort: 3,
    icon: 'Clock',
    showHeader: false,
  },
  {
    slug: 'unicode',
    group: 'converter',
    title: 'Unicode字符',
    description: '字符和Unicode编码互相转换',
    sort: 6,
    icon: 'Search',
  },
]

/**
 * 按 slug 查找分组
 * @param slug 分组 slug
 */
export function getGroup(slug: string): GroupMeta | undefined {
  return groups.find((g) => g.slug === slug)
}

/**
 * 按 slug 查找工具
 * @param slug 工具 slug
 */
export function getTool(slug: string): ToolMeta | undefined {
  return tools.find((t) => t.slug === slug)
}

/**
 * 获取分组内可见工具（排除 hidden 工具，按 sort 排列）
 * @param groupSlug 分组 slug
 */
export function getToolsByGroup(groupSlug: string): ToolMeta[] {
  return tools.filter((t) => t.group === groupSlug && !t.hidden).sort((a, b) => a.sort - b.sort)
}

/**
 * 获取可见分组及组内可见工具（排除 hidden 分组，按 sort 排列）
 */
export function getVisibleGroups(): GroupWithTools[] {
  return groups
    .filter((g) => !g.hidden)
    .sort((a, b) => a.sort - b.sort)
    .map((g) => ({ ...g, tools: getToolsByGroup(g.slug) }))
}

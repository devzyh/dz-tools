/** 友链条目 */
export interface LinkItem {
  title: string
  href: string
  description?: string | null
  icon?: string | null
}

/** 友链分组 */
export interface LinkGroup {
  title: string
  links: LinkItem[]
}

/** 友链数据（按展示顺序排列） */
export const linkGroups: LinkGroup[] = [
  {
    title: '人工智能',
    links: [
      {
        title: 'AgentScope',
        href: 'https://docs.agentscope.io/zh',
        description: '阿里开源的多智能体框架',
        icon: 'https://docs.agentscope.io/mintlify-assets/_mintlify/favicons/agentscope-ai-786677c7/1CzZcOuOvJAMkPRv/_generated/favicon/favicon.ico',
      },
      {
        title: 'Spring AI',
        href: 'https://spring.io/projects/spring-ai',
        description: 'Spring生态的AI框架',
        icon: 'https://spring.io/favicon.svg',
      },
      {
        title: 'LangChain4j',
        href: 'https://docs.langchain4j.dev/',
        description: 'Java 的 LLM 应用开发框架',
        icon: 'https://github.com/favicon.ico',
      },
      {
        title: 'Dify',
        href: 'https://dify.ai',
        description: '打造生产级Agentic工作流',
        icon: 'https://framerusercontent.com/images/5DjvEqzd8wAijK6D0yeFokYMteE.svg',
      },
      {
        title: 'MCPWorld',
        href: 'https://www.mcpworld.com/',
        description: '探索海量可用的 MCP Servers',
        icon: 'https://www.mcpworld.com/favicon.ico',
      },
      {
        title: 'skills.sh',
        href: 'https://www.skills.sh/',
        description: 'Agent Skills 目录',
        icon: 'https://www.skills.sh/favicon.ico',
      },
      {
        title: 'Ollama',
        href: 'https://ollama.com',
        description: '用开放模型聊天和构建',
        icon: 'https://ollama.com/public/icon-64x64.png',
      },
      {
        title: 'Hugging Face',
        href: 'https://huggingface.co',
        description: '人工智能社区构建未来',
        icon: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
      },
      {
        title: 'FDEChina',
        href: 'https://fdechina.ai/',
        description: '连接企业AI转型与真实落地',
        icon: 'https://fdechina.ai/favicon.svg',
      },
      {
        title: 'AI Agent Handbook',
        href: 'https://aliyun.github.io/ai-agent-handbook/',
        description: '开源 Agent 工程手册',
        icon: 'https://aliyun.github.io/ai-agent-handbook/handbook-ui/assets/mark.svg',
      },
      {
        title: 'Arena',
        href: 'https://arena.ai/leaderboard/',
        description: '大模型的测评机构',
        icon: 'https://arena.ai/images/favicon-rebrand.svg',
      },
      {
        title: 'AIHOT',
        href: 'https://aihot.news/',
        description: '每日精选 AI 热点与大模型资讯',
        icon: 'https://aihot.news/favicon.ico',
      },
      {
        title: 'Coding Plan 对比',
        href: 'https://codingplan.fyi',
        description: 'AI Coding Plan 平台评测与对比',
        icon: 'https://codingplan.fyi/favicon.ico',
      },
    ],
  },
  {
    title: '效率工具',
    links: [
      {
        title: 'Mermaid',
        href: 'https://mermaid.live/',
        description: '在线流程图、图表编辑器',
        icon: 'https://mermaid.live/favicon.ico',
      },
      {
        title: 'draw.io',
        href: 'https://app.diagrams.net',
        description: '图表软件和流程图制作工具',
        icon: 'https://app.diagrams.net/favicon.ico',
      },
      {
        title: 'Z-Library',
        href: 'https://zh.z-lib.by/',
        description: '世界上最大的电子图书馆（科学上网）',
        icon: 'https://zh.z-lib.by/favicon.ico',
      },
      {
        title: 'Smallpdf',
        href: 'https://smallpdf.com/cn',
        description: '我们使PDF触手可及',
        icon: 'https://smallpdf.com/favicon.ico',
      },
      {
        title: 'Git大全',
        href: 'https://gitee.com/all-about-git',
        description: 'Git资源索引以及常用命令教程',
        icon: 'https://gitee.com/favicon.ico',
      },
      {
        title: '正则表达式',
        href: 'https://regex101.com',
        description: '编程语言正则表达式测试器',
        icon: 'https://regex101.com/favicon.ico',
      },
      {
        title: 'LinuxMirrors',
        href: 'https://linuxmirrors.cn',
        description: '一键脚本使换源更简单',
        icon: 'https://linuxmirrors.cn/assets/favicon.ico',
      },
      {
        title: 'SQLPub',
        href: 'https://sqlpub.com',
        description: '提供最新版本MySQL 服务器测试服务',
        icon: 'https://sqlpub.com/favicon.ico',
      },
      {
        title: 'SSL状态检测',
        href: 'https://www.racent.com/ssl-check',
        description: '锐成信息提供的SSL状态检测工具',
        icon: 'https://www.racent.com/static/favicon.ico',
      },
      {
        title: '高性价比人生指南',
        href: 'https://eternity4719.github.io/HowToLiveBetter/',
        description: '用最少的钱、时间和精力换回寿命、金钱和人身自由',
        icon: 'https://github.githubassets.com/favicons/favicon.png',
      },
    ],
  },
  {
    title: '文档链接',
    links: [
      {
        title: 'Java规范',
        href: 'https://docs.oracle.com/javase/specs/index.html',
        description: 'Java语言和虚拟机规范',
        icon: 'https://docs.oracle.com/favicon.ico',
      },
      {
        title: 'Spring文档',
        href: 'https://spring.io/projects',
        description: 'Spring项目官方文档',
        icon: 'https://spring.io/favicon.svg',
      },
      {
        title: 'Mybatis文档',
        href: 'https://mybatis.org/mybatis-3/zh_CN/index.html',
        description: 'Mybatis官方中文文档',
        icon: '/logo.svg',
      },
      {
        title: 'Redis命令参考',
        href: 'http://doc.redisfans.com',
        description: 'Redis文档的中文翻译版',
        icon: '/logo.svg',
      },
      {
        title: 'Java开发手册',
        href: 'https://github.com/alibaba/p3c',
        description: '阿里巴巴Java开发手册',
        icon: 'https://github.com/favicon.ico',
      },
      {
        title: 'Arthas文档',
        href: 'https://arthas.aliyun.com/doc/quick-start.html',
        description: 'Alibaba开源的Java诊断工具',
        icon: 'https://arthas.aliyun.com/images/favicon.ico',
      },
      {
        title: 'TypeScript教程',
        href: 'https://ts.xcatliu.com',
        description: '循序渐进的理解TypeScript',
        icon: 'https://ts.xcatliu.com/favicon.png',
      },
      {
        title: 'Web开发技术',
        href: 'https://developer.mozilla.org/zh-CN/docs/Web',
        description: '面向Web开发者的文档',
        icon: 'https://developer.mozilla.org/favicon.ico',
      },
    ],
  },
  {
    title: '技术博客',
    links: [
      {
        title: '菜鸟教程',
        href: 'https://www.runoob.com',
        description: '各种编程语言的基础知识',
        icon: 'https://www.runoob.com/favicon.ico',
      },
      {
        title: 'Java面试指南',
        href: 'https://javaguide.cn',
        description: 'Java程序员所需要掌握的核心知识',
        icon: 'https://javaguide.cn/favicon.ico',
      },
      {
        title: 'RuoYi-Plus',
        href: 'https://plus-doc.dromara.org',
        description: '真正面向企业级的应用框架',
        icon: 'https://plus-doc.dromara.org/static/image/favicon.ico',
      },
      {
        title: '阿里云藏经阁',
        href: 'https://developer.aliyun.com/ebook',
        description: '汇聚阿里巴巴技术实践精华',
        icon: 'https://developer.aliyun.com/favicon.ico',
      },
      {
        title: '凤凰架构',
        href: 'https://icyfenix.cn',
        description: '构建可靠的大型分布式系统',
        icon: 'https://icyfenix.cn/favicon.ico',
      },
      {
        title: '美团技术团队',
        href: 'https://tech.meituan.com',
        description: '涵盖了前端、后台等技术领域',
        icon: 'https://awps-assets.meituan.net/mit/blog/v20190629/asset/icon/favicon.ico',
      },
    ],
  },
  {
    title: '友情链接',
    links: [
      {
        title: 'HMISTER',
        href: 'https://hmister.net',
        description: '关于何吉的笔记铺子',
        icon: 'https://thirdqq.qlogo.cn/g?b=qq&nk=1196192447&s=100',
      },
    ],
  },
]

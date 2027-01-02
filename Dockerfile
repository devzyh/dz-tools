# syntax=docker/dockerfile:1

# ---- builder ----
FROM node:26-alpine AS builder

# Node 25+ 不再内置 corepack，直接安装与 package.json packageManager 一致的 pnpm 12
RUN npm install -g pnpm@12.31.0

WORKDIR /app

# 先复制依赖描述,最大化层缓存(源码变动不触发依赖重装)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

# 复制源码并构建
COPY . .

RUN pnpm build

# ---- runner ----
# 生产用 Bun 运行时启动 Nitro 产物(兼容 node-server 输出),干净镜像不含源码与 node_modules
FROM oven/bun:1-alpine AS runner

WORKDIR /app

COPY --from=builder /app/.output .output

# Nitro 读取 HOST/PORT,确保容器外可访问
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NODE_ENV=production

EXPOSE 3000

CMD ["bun", ".output/server/index.mjs"]

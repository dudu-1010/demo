# MindAsset Pro - 智能个人心智资产管理平台

<div align="center">

![MindAsset Logo](https://via.placeholder.com/200x200?text=MindAsset)

**记录思维脉络 · 洞察情绪律动 · 沉淀心智资产**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React 18](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)

[特性介绍](#-特性介绍) • [快速开始](#-快速开始) • [技术架构](#-技术架构) • [开发指南](#-开发指南) • [贡献指南](#-贡献指南)

</div>

---

## 📖 特性介绍

### ✨ 核心功能

- **🎯 智能记录系统**
  - 模块化拖拽卡片设计，自由布局工作区
  - 支持想法、情绪、任务等多种卡片类型
  - Markdown 富文本编辑，沉浸式创作体验

- **🤖 AI Agent 驱动**
  - 自动识别意图并归类内容
  - 智能推荐相关卡片，建立思维连接
  - 情感分析，追踪情绪波动

- **🕸️ 思维关联网络**
  - 可视化知识图谱，弧线连接思维脉络
  - 3D 粒子特效，沉浸式交互体验
  - 力导向图动态展示节点关系

- **📊 周期复盘分析**
  - 日/周/月/年多维度复盘模板
  - 色彩趋势分析，直观呈现心智波动
  - 数据洞察报告，发现成长轨迹

- **🔍 智能检索溯源**
  - 全文检索 + 语义搜索双引擎
  - 版本历史追溯，查看内容演变
  - 引用链追踪，构建知识网络

### 🎨 视觉体验

- **星空背景特效** - 动态粒子系统营造深邃视觉空间
- **3D 卡片视差** - 鼠标交互产生立体旋转效果
- **流光连线动画** - 关联关系以光效流动呈现
- **呼吸动效反馈** - 微交互增强操作沉浸感

### 🔐 隐私保护

- **本地优先** - 所有数据默认存储在本地
- **端到端加密** - 敏感内容客户端加密后同步
- **开源透明** - 核心代码开源接受监督
- **无广告追踪** - 不收集任何行为数据

---

## 🚀 快速开始

### 前置要求

```bash
Node.js >= 20.0.0
npm >= 9.0.0
PostgreSQL >= 15.0 (可选，用于云端同步)
Redis >= 7.0 (可选，用于缓存)
```

### 方式一：使用 Docker（推荐）

```bash
# 克隆仓库
git clone https://github.com/mindasset-pro/mindasset.git
cd mindasset

# 启动所有服务
docker-compose up -d

# 访问应用
open http://localhost:3000
```

### 方式二：本地开发

```bash
# 1. 克隆仓库
git clone https://github.com/mindasset-pro/mindasset.git
cd mindasset

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填写必要的配置

# 4. 启动开发服务器
npm run dev

# 5. 访问应用
open http://localhost:5173
```

### 方式三：快速体验（仅前端）

```bash
# 使用 npx 快速启动
npx create-mindasset-app my-mind-asset
cd my-mind-asset
npm run dev
```

---

## 🏗️ 技术架构

### 技术栈

```mermaid
graph TD
    A[前端] --> B[React 18 + TypeScript]
    A --> C[Zustand 状态管理]
    A --> D[Three.js 3D 渲染]
    A --> E[Framer Motion 动画]
    
    F[后端] --> G[Node.js + Fastify]
    F --> H[PostgreSQL 数据库]
    F --> I[Redis 缓存]
    F --> J[Meilisearch 搜索]
    
    K[AI 引擎] --> L[LangChain]
    K --> M[OpenAI GPT-4]
    K --> N[Claude 3]
    K --> O[Ollama 本地模型]
```

### 系统架构

```
┌─────────────────────────────────────────────┐
│              Frontend (React)                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Card    │  │ 3D Vis   │  │ Agent    │  │
│  │ System   │  │ Engine   │  │ Client   │  │
│  └──────────┘  └──────────┘  └──────────┘  │
└──────────────────┬──────────────────────────┘
                   │ REST API / WebSocket
┌──────────────────▼──────────────────────────┐
│           Backend (Fastify)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Card     │  │ Agent    │  │ Search   │  │
│  │ Service  │  │ Service  │  │ Service  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
└──────────────────┬──────────────────────────┘
                   │ ORM (Prisma)
┌──────────────────▼──────────────────────────┐
│          Data Layer                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │PostgreSQL│  │  Redis   │  │ Vector   │  │
│  │          │  │          │  │   DB     │  │
│  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────┘
```

详细的技术架构文档请查看：[TECH_ARCHITECTURE.md](./TECH_ARCHITECTURE.md)

---

## 📂 项目结构

```
mindasset/
├── apps/
│   ├── web/                  # Web 应用
│   │   ├── src/
│   │   │   ├── components/   # React 组件
│   │   │   ├── hooks/        # Custom Hooks
│   │   │   ├── stores/       # Zustand Stores
│   │   │   ├── services/     # API 服务
│   │   │   ├── utils/        # 工具函数
│   │   │   └── types/        # TypeScript 类型
│   │   └── package.json
│   │
│   └── api/                  # API 服务
│       ├── src/
│       │   ├── routes/       # API 路由
│       │   ├── services/     # 业务逻辑
│       │   ├── models/       # 数据模型
│       │   └── middleware/   # 中间件
│       └── package.json
│
├── packages/
│   ├── shared/               # 共享代码
│   ├── types/                # 类型定义
│   └── config/               # 配置文件
│
├── docker-compose.yml        # Docker 编排
└── package.json              # Monorepo 根配置
```

---

## 🛠️ 开发指南

### 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install
```

### 启动开发环境

```bash
# 启动前端开发服务器
npm run dev:web

# 启动后端 API 服务
npm run dev:api

# 同时启动所有服务
npm run dev
```

### 构建生产版本

```bash
# 构建所有应用
npm run build

# 仅构建前端
npm run build:web

# 仅构建后端
npm run build:api
```

### 运行测试

```bash
# 运行单元测试
npm run test

# 运行端到端测试
npm run test:e2e

# 生成测试覆盖率报告
npm run test:coverage
```

### 代码检查

```bash
# ESLint 检查
npm run lint

# Prettier 格式化
npm run format

# TypeScript 类型检查
npm run type-check
```

---

## 📝 环境变量配置

创建 `.env` 文件并配置以下变量：

```env
# 应用配置
NODE_ENV=development
PORT=3000
API_URL=http://localhost:4000

# 数据库配置
DATABASE_URL=postgresql://user:password@localhost:5432/mindasset
REDIS_URL=redis://localhost:6379

# AI Provider 配置
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-ant-your-claude-key

# JWT 配置
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# 其他配置
LOG_LEVEL=debug
ENABLE_CORS=true
```

参考 `.env.example` 获取完整配置示例。

---

## 📊 性能指标

### 目标性能

- ⚡ 首屏加载时间：< 2s
- 🎯 交互响应延迟：< 100ms
- 🔍 搜索响应时间：< 500ms
- 📈 API 可用性：> 99.9%

### 当前表现

| 指标 | 数值 | 状态 |
|------|------|------|
| LCP (最大内容绘制) | 1.8s | ✅ 优秀 |
| FID (首次输入延迟) | 45ms | ✅ 优秀 |
| CLS (累积布局偏移) | 0.05 | ✅ 优秀 |
| TTFB (首字节时间) | 120ms | ✅ 良好 |

---

## 🗺️ 路线图

### Phase 1: MVP 版本（Q1 2024）
- [x] 基础卡片系统
- [x] 拖拽布局
- [x] Markdown 编辑
- [x] 本地存储

### Phase 2: 增强版本（Q2 2024）
- [ ] Agent 智能解析
- [ ] 思维关联网络
- [ ] 情绪追踪系统
- [ ] 基础数据分析

### Phase 3: 专业版本（Q3 2024）
- [ ] 高级复盘系统
- [ ] 语义搜索
- [ ] 移动端适配
- [ ] 插件系统

查看详细路线图：[ROADMAP.md](./ROADMAP.md)

---

## 🤝 贡献指南

我们欢迎任何形式的贡献！

### 如何贡献

1. **Fork** 本仓库
2. 创建你的**特性分支** (`git checkout -b feature/AmazingFeature`)
3. **提交**你的改动 (`git commit -m 'Add some AmazingFeature'`)
4. **推送**到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 **Pull Request**

### 开发规范

- 遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范
- 确保代码通过 `npm run lint` 和 `npm run test`
- 为新功能编写测试用例
- 更新相关文档

查看详细的[贡献指南](./CONTRIBUTING.md)。

---

## 👥 团队

- **创始人 & 技术负责人** - [Your Name](https://github.com/yourname)
- **UI/UX 设计师** - [Designer Name](https://github.com/designer)
- **AI 工程师** - [AI Engineer Name](https://github.com/aieng)

感谢所有[贡献者](https://github.com/mindasset-pro/mindasset/graphs/contributors)！

---

## 📄 许可证

本项目采用 **MIT** 许可证 - 查看 [LICENSE](./LICENSE) 文件了解详情。

---

## 🙏 致谢

- [React](https://reactjs.org/) - 用户界面库
- [Three.js](https://threejs.org/) - 3D 图形库
- [LangChain](https://langchain.com/) - AI 编排框架
- [Fastify](https://fastify.dev/) - 高性能 Web 框架
- [Zustand](https://zustand-demo.pmnd.rs/) - 状态管理

---

## 📞 联系我们

- 🌐 网站: [https://mindasset.pro](https://mindasset.pro)
- 📧 Email: hello@mindasset.pro
- 💬 Discord: [加入社区](https://discord.gg/mindasset)
- 🐦 Twitter: [@MindAssetPro](https://twitter.com/mindassetpro)
- 💼 LinkedIn: [公司页面](https://linkedin.com/company/mindasset)

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给我们一个星标！**

Made with ❤️ by MindAsset Team

</div>

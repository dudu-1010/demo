# 🚀 MindAsset Pro - 快速开始指南

本指南将帮助你在 **5 分钟**内快速启动 MindAsset Pro 项目。

---

## 📋 前置准备

### 必需环境
- ✅ Node.js 20+ ([下载链接](https://nodejs.org/))
- ✅ npm 9+ (随 Node.js 自动安装)

### 可选环境（用于完整功能）
- PostgreSQL 15+ (数据库)
- Redis 7+ (缓存)
- Docker & Docker Compose (容器化部署)

---

## 🎯 方式一：最快速的开始（仅前端体验）

适合想快速体验 UI 和交互的用户，无需后端服务。

```bash
# 1. 克隆或创建项目
npx create-mindasset-app my-mind-asset
cd my-mind-asset

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 访问应用
# 浏览器打开: http://localhost:5173
```

**完成！** 🎉 你现在可以体验基础的卡片拖拽和记录功能。

---

## 🎯 方式二：使用 Docker（推荐 - 完整功能）

适合想要体验完整功能的用户，包括 AI Agent、数据库等。

```bash
# 1. 克隆仓库
git clone https://github.com/mindasset-pro/mindasset.git
cd mindasset

# 2. 一键启动所有服务（前端 + 后端 + 数据库）
docker-compose up -d

# 3. 等待服务启动（约 1-2 分钟）
docker-compose ps  # 查看服务状态

# 4. 访问应用
# 浏览器打开: http://localhost:3000
```

### 常用 Docker 命令

```bash
# 停止所有服务
docker-compose down

# 查看日志
docker-compose logs -f web    # 前端日志
docker-compose logs -f api    # 后端日志
docker-compose logs -f db     # 数据库日志

# 重启某个服务
docker-compose restart api

# 清理数据重新开始
docker-compose down -v
```

---

## 🎯 方式三：本地开发模式（开发者推荐）

适合想要二次开发或贡献代码的开发者。

### Step 1: 获取代码

```bash
git clone https://github.com/mindasset-pro/mindasset.git
cd mindasset
```

### Step 2: 配置环境变量

```bash
# 复制示例配置
cp .env.example .env

# 编辑 .env 文件（可选）
# 初期可以使用默认配置，AI 功能可以暂时留空
```

**.env 最小配置示例：**
```env
NODE_ENV=development
VITE_API_URL=http://localhost:4000

# AI Provider（可选，后期再配置）
# VITE_OPENAI_API_KEY=sk-xxx
```

### Step 3: 安装依赖

```bash
# 推荐使用 pnpm（更快）
pnpm install

# 或使用 npm
npm install
```

### Step 4: 启动服务

#### 选项 A：分别启动

```bash
# 终端 1 - 启动前端
npm run dev:web

# 终端 2 - 启动后端
npm run dev:api
```

#### 选项 B：一键启动（推荐）

```bash
# 同时启动前后端
npm run dev
```

### Step 5: 验证安装

访问以下地址：
- 🌐 前端应用: http://localhost:5173
- 🔌 后端 API: http://localhost:4000/health
- 📊 API 文档: http://localhost:4000/docs

---

## 🎯 方式四：从零搭建完整环境

如果你想完全手动搭建每个组件，按以下步骤操作。

### 1️⃣ 安装并启动 PostgreSQL

```bash
# macOS (使用 Homebrew)
brew install postgresql@15
brew services start postgresql@15

# 创建数据库
createdb mindasset

# 或使用 Docker
docker run -d \
  --name mindasset-db \
  -e POSTGRES_USER=mindasset \
  -e POSTGRES_PASSWORD=mindasset \
  -e POSTGRES_DB=mindasset \
  -p 5432:5432 \
  postgres:15-alpine
```

### 2️⃣ 安装并启动 Redis

```bash
# macOS (使用 Homebrew)
brew install redis
brew services start redis

# 或使用 Docker
docker run -d \
  --name mindasset-redis \
  -p 6379:6379 \
  redis:7-alpine
```

### 3️⃣ 配置数据库连接

编辑 `.env` 文件：

```env
DATABASE_URL=postgresql://mindasset:mindasset@localhost:5432/mindasset
REDIS_URL=redis://localhost:6379
```

### 4️⃣ 运行数据库迁移

```bash
# 创建数据库表
npm run db:migrate

# 填充示例数据（可选）
npm run db:seed
```

### 5️⃣ 配置 AI Provider（可选）

如果想使用 AI Agent 功能，需要配置至少一个 AI Provider：

```env
# OpenAI（推荐）
VITE_OPENAI_API_KEY=sk-your-openai-key

# 或 Anthropic Claude
VITE_ANTHROPIC_API_KEY=sk-ant-your-claude-key

# 或使用本地 Ollama（免费）
VITE_OLLAMA_BASE_URL=http://localhost:11434
```

**获取 OpenAI API Key：**
1. 访问 https://platform.openai.com/api-keys
2. 登录或注册账号
3. 创建新的 API Key
4. 复制到 `.env` 文件

### 6️⃣ 启动应用

```bash
npm run dev
```

---

## ✅ 验证安装成功

### 基础检查清单

- [ ] 能够访问 http://localhost:5173
- [ ] 页面正常显示，无控制台错误
- [ ] 可以创建新卡片
- [ ] 可以拖拽移动卡片
- [ ] 可以编辑卡片内容

### 高级功能检查（如果启用了后端）

- [ ] API 健康检查返回正常: http://localhost:4000/health
- [ ] 可以保存卡片到数据库
- [ ] 搜索功能正常工作
- [ ] AI Agent 可以解析内容（如果配置了 API Key）

---

## 🐛 常见问题与解决

### ❌ 问题 1：端口被占用

**错误信息：** `EADDRINUSE: address already in use`

**解决方案：**
```bash
# 查找占用端口的进程
lsof -i :5173    # 前端端口
lsof -i :4000    # 后端端口
lsof -i :5432    # PostgreSQL 端口

# 杀死进程
kill -9 <PID>

# 或在 .env 中修改端口
PORT=5174
```

---

### ❌ 问题 2：Node.js 版本过低

**错误信息：** `Error: Requires Node.js >= 20`

**解决方案：**
```bash
# 检查当前版本
node --version

# 使用 nvm 升级（推荐）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
```

---

### ❌ 问题 3：依赖安装失败

**错误信息：** `npm ERR! ERESOLVE unable to resolve dependency tree`

**解决方案：**
```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules 和 lock 文件
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 或使用 --legacy-peer-deps
npm install --legacy-peer-deps
```

---

### ❌ 问题 4：数据库连接失败

**错误信息：** `Connection refused` 或 `database does not exist`

**解决方案：**
```bash
# 检查 PostgreSQL 是否运行
docker ps | grep postgres

# 或
brew services list | grep postgresql

# 创建数据库
psql -U postgres -c "CREATE DATABASE mindasset;"

# 检查连接字符串是否正确
echo $DATABASE_URL
```

---

### ❌ 问题 5：Docker 容器无法启动

**解决方案：**
```bash
# 查看日志
docker-compose logs

# 重建容器
docker-compose up -d --build

# 检查资源是否充足
docker stats

# 完全清理后重试
docker-compose down -v
docker system prune -a
docker-compose up -d
```

---

## 🎓 下一步学习

安装完成后，你可以：

1. **阅读入门教程** - [docs/getting-started.md](./docs/getting-started.md)
2. **了解核心概念** - [docs/core-concepts.md](./docs/core-concepts.md)
3. **探索高级功能** - [docs/advanced-features.md](./docs/advanced-features.md)
4. **查看 API 文档** - [docs/api-reference.md](./docs/api-reference.md)
5. **学习架构设计** - [TECH_ARCHITECTURE.md](./TECH_ARCHITECTURE.md)

---

## 💡 快速上手技巧

### 创建第一个心智卡片

```
1. 点击页面右上角的 "+ 新建卡片"
2. 选择卡片类型（想法/任务/情绪）
3. 输入内容，支持 Markdown 格式
4. 添加标签（可选）
5. 点击"保存"
```

### 拖拽布局

```
• 鼠标悬停在卡片上，出现拖拽手柄
• 按住手柄拖动到新位置
• 松手即可放置卡片
• 双击卡片进入编辑模式
```

### 建立关联

```
1. 右键点击卡片
2. 选择"创建关联"
3. 点击目标卡片
4. 选择关联类型（因果/相似/引用等）
```

### 使用快捷键

```
⌘/Ctrl + K    - 打开命令面板
⌘/Ctrl + N    - 新建卡片
⌘/Ctrl + F    - 搜索卡片
Esc           - 关闭弹窗
⌘/Ctrl + Enter - 保存卡片
```

---

## 🆘 获取帮助

如果遇到问题无法解决：

- 📖 查看完整文档: [docs/README.md](./docs/README.md)
- 💬 加入 Discord 社区: [discord.gg/mindasset](https://discord.gg/mindasset)
- 🐛 提交 GitHub Issue: [Issues](https://github.com/mindasset-pro/mindasset/issues)
- 📧 发送邮件: support@mindasset.pro

---

<div align="center">

**祝你使用愉快！🎉**

Made with ❤️ by MindAsset Team

</div>

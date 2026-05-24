# 技术架构图 - MindAsset Pro

## 系统整体架构

```
┌─────────────────────────────────────────────────────────────────┐
│                        用户交互层 (Presentation)                  │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │ Web 应用 │  │ 移动端   │  │ 桌面端   │  │ 浏览器插件│       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                        应用服务层 (Application)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Gateway (Fastify)                  │  │
│  │  • 路由管理  • 中间件  • 限流  • 认证授权                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓ ↑                               │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐               │
│  │ 卡片服务   │  │ Agent 服务 │  │ 分析服务   │               │
│  │ Card SVC   │  │ Agent SVC  │  │ Analytics  │               │
│  └────────────┘  └────────────┘  └────────────┘               │
│          ↓                ↓                ↓                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐               │
│  │ 关联服务   │  │ 搜索服务   │  │ 复盘服务   │               │
│  │ Relation   │  │ Search SVC │  │ Review SVC │               │
│  └────────────┘  └────────────┘  └────────────┘               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                        智能引擎层 (Intelligence)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 LangChain 流程编排                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│         ↓                    ↓                    ↓             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│  │ NLP 引擎    │    │ 分类模型    │    │ 向量检索    │        │
│  │ • 分词      │    │ • 主题分类  │    │ • 语义搜索  │        │
│  │ • 实体抽取  │    │ • 情感分析  │    │ • 相似度    │        │
│  │ • 意图识别  │    │ • 优先级    │    │ • 推荐      │        │
│  └─────────────┘    └─────────────┘    └─────────────┘        │
│         ↓                    ↓                    ↓             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              AI Provider 抽象层                           │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐               │  │
│  │  │ OpenAI   │  │ Claude   │  │ Ollama   │               │  │
│  │  │ GPT-4    │  │ Claude 3 │  │ (本地)   │               │  │
│  │  └──────────┘  └──────────┘  └──────────┘               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                        数据存储层 (Data)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ PostgreSQL   │  │    Redis     │  │ Vector DB    │          │
│  │ • 用户数据   │  │ • 会话缓存   │  │ • 向量嵌入   │          │
│  │ • 卡片内容   │  │ • 实时数据   │  │ • 语义索引   │          │
│  │ • 关系网络   │  │ • 队列任务   │  │ • 相似检索   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│         ↓                    ↓                    ↓             │
│  ┌──────────────┐  ┌──────────────┐                             │
│  │ Meilisearch  │  │   File System│                             │
│  │ • 全文检索   │  │ • 图片存储   │                             │
│  │ • 模糊匹配   │  │ • 备份文件   │                             │
│  └──────────────┘  └──────────────┘                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 前端组件架构

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx          # 主布局容器
│   │   ├── Sidebar.tsx            # 侧边导航栏
│   │   ├── Header.tsx             # 顶部工具栏
│   │   └── Canvas.tsx             # 画布容器
│   │
│   ├── cards/
│   │   ├── CardContainer.tsx      # 卡片容器（可拖拽）
│   │   ├── ThoughtCard.tsx        # 想法卡片
│   │   ├── MoodCard.tsx           # 情绪卡片
│   │   ├── TaskCard.tsx           # 任务卡片
│   │   ├── TimelineCard.tsx       # 时间轴卡片
│   │   ├── RelationshipCard.tsx   # 关联图谱卡片
│   │   └── AnalyticsCard.tsx      # 数据分析卡片
│   │
│   ├── visualization/
│   │   ├── StarField.tsx          # 星空背景（3D）
│   │   ├── ParticleNetwork.tsx    # 粒子网络（3D）
│   │   ├── MindMap.tsx            # 思维导图
│   │   ├── EmotionCalendar.tsx    # 情绪日历
│   │   ├── TrendChart.tsx         # 趋势图表
│   │   └── RelationshipGraph.tsx  # 关系图
│   │
│   ├── editor/
│   │   ├── RichTextEditor.tsx     # 富文本编辑器
│   │   ├── MarkdownEditor.tsx     # Markdown 编辑器
│   │   └── TagInput.tsx           # 标签输入组件
│   │
│   └── common/
│       ├── Button.tsx             # 按钮组件
│       ├── Modal.tsx              # 模态框
│       ├── Dropdown.tsx           # 下拉菜单
│       ├── Tooltip.tsx            # 提示框
│       └── Loading.tsx            # 加载动画
│
├── hooks/
│   ├── useDrag.ts                 # 拖拽 Hook
│   ├── useCards.ts                # 卡片管理 Hook
│   ├── useAgent.ts                # Agent 调用 Hook
│   ├── useSearch.ts               # 搜索 Hook
│   └── useAnalytics.ts            # 分析 Hook
│
├── stores/
│   ├── cardStore.ts               # 卡片状态管理
│   ├── agentStore.ts              # Agent 状态
│   ├── uiStore.ts                 # UI 状态
│   └── userStore.ts               # 用户状态
│
├── services/
│   ├── api.ts                     # API 客户端
│   ├── cardService.ts             # 卡片服务
│   ├── agentService.ts            # Agent 服务
│   ├── searchService.ts           # 搜索服务
│   └── analyticsService.ts        # 分析服务
│
├── utils/
│   ├── parser.ts                  # 内容解析器
│   ├── classifier.ts              # 分类器
│   ├── colorMapper.ts             # 色彩映射
│   └── formatter.ts               # 格式化工具
│
└── types/
    ├── card.ts                    # 卡片类型定义
    ├── relationship.ts            # 关联类型定义
    ├── emotion.ts                 # 情绪类型定义
    └── api.ts                     # API 类型定义
```

---

## 数据流转图

```
用户输入（文本/语音）
        ↓
┌──────────────────┐
│  预处理模块       │  去噪、分词、标准化
└──────────────────┘
        ↓
┌──────────────────┐
│  Agent 解析引擎   │  意图识别 + 实体抽取 + 情感分析
└──────────────────┘
        ↓
┌──────────────────┐
│  自动分类器       │  主题 + 类型 + 优先级
└──────────────────┘
        ↓
┌──────────────────┐
│  卡片生成器       │  创建结构化卡片
└──────────────────┘
        ↓
┌──────────────────┐
│  关联推荐引擎     │  查找相关卡片并建立连接
└──────────────────┘
        ↓
┌──────────────────┐
│  持久化存储       │  保存到数据库
└──────────────────┘
        ↓
┌──────────────────┐
│  可视化渲染       │  更新 UI 展示
└──────────────────┘
        ↓
┌──────────────────┐
│  周期性分析       │  生成洞察报告
└──────────────────┘
```

---

## Agent 工作流程

```
┌─────────────────────────────────────────────────────────┐
│                    Agent Orchestrator                    │
└─────────────────────────────────────────────────────────┘
        |
        |--- 1. 接收用户输入
        |
        v
┌─────────────────────────────────────────────────────────┐
│              Input Processing Pipeline                   │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────┐ │
│  │ Text Cleaner │ -> │ Tokenizer    │ -> │ Normalizer│ │
│  └──────────────┘    └──────────────┘    └───────────┘ │
└─────────────────────────────────────────────────────────┘
        |
        v
┌─────────────────────────────────────────────────────────┐
│              Intent Recognition Chain                    │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────┐ │
│  │ Prompt Build │ -> │ LLM Call     │ -> │ Parse     │ │
│  └──────────────┘    └──────────────┘    └───────────┘ │
└─────────────────────────────────────────────────────────┘
        |
        v
┌─────────────────────────────────────────────────────────┐
│              Classification Pipeline                     │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────┐ │
│  │ Feature Ext. │ -> │ Model Infer  │ -> │ Tag Assign│ │
│  └──────────────┘    └──────────────┘    └───────────┘ │
└─────────────────────────────────────────────────────────┘
        |
        v
┌─────────────────────────────────────────────────────────┐
│              Relationship Discovery                      │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────┐ │
│  │ Vector Search│ -> │ Similarity   │ -> │ Link Build│ │
│  └──────────────┘    └──────────────┘    └───────────┘ │
└─────────────────────────────────────────────────────────┘
        |
        v
┌─────────────────────────────────────────────────────────┐
│              Response Generation                         │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────┐ │
│  │ Template     │ -> │ Content Fill │ -> │ Validate  │ │
│  └──────────────┘    └──────────────┘    └───────────┘ │
└─────────────────────────────────────────────────────────┘
        |
        v
   输出结构化结果
```

---

## 部署架构

```
                    ┌─────────────────┐
                    │   Cloudflare    │
                    │      CDN        │
                    └────────┬────────┘
                             |
                    ┌────────▼────────┐
                    │   Load Balancer │
                    │   (Nginx)       │
                    └────────┬────────┘
                             |
              ┌──────────────┴──────────────┐
              |                             |
     ┌────────▼────────┐         ┌─────────▼────────┐
     │  App Server 1   │         │  App Server 2    │
     │  (Docker)       │         │  (Docker)        │
     └────────┬────────┘         └─────────┬────────┘
              |                             |
              └──────────────┬──────────────┘
                             |
              ┌──────────────┴──────────────┐
              |              |               |
     ┌────────▼───────┐ ┌───▼────────┐ ┌───▼────────┐
     │  PostgreSQL    │ │   Redis    │ │ Vector DB  │
     │  (Primary)     │ │  (Cluster) │ │  (Qdrant)  │
     └────────────────┘ └────────────┘ └────────────┘
```

---

## 安全架构

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Layer 1: Network Security                              │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • TLS 1.3 加密传输                               │  │
│  │ • DDoS 防护                                      │  │
│  │ • WAF (Web Application Firewall)                │  │
│  └──────────────────────────────────────────────────┘  │
│                          ↓                             │
│  Layer 2: Application Security                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • JWT Token 认证                                 │  │
│  │ • RBAC 权限控制                                  │  │
│  │ • Rate Limiting (限流)                           │  │
│  │ • Input Validation (输入验证)                    │  │
│  └──────────────────────────────────────────────────┘  │
│                          ↓                             │
│  Layer 3: Data Security                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • AES-256 存储加密                               │  │
│  │ • End-to-End Encryption (端到端)                 │  │
│  │ • Data Masking (数据脱敏)                        │  │
│  │ • Regular Backup (定期备份)                      │  │
│  └──────────────────────────────────────────────────┘  │
│                          ↓                             │
│  Layer 4: Privacy Protection                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • GDPR Compliance                                │  │
│  │ • Right to be Forgotten                          │  │
│  │ • Data Portability                               │  │
│  │ • Consent Management                             │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 性能优化策略

### 前端优化
```typescript
// 1. 代码分割 (Code Splitting)
const LazyCard = lazy(() => import('./cards/ThoughtCard'));

// 2. 虚拟滚动 (Virtual Scrolling)
import { FixedSizeList } from 'react-window';

// 3. 记忆化 (Memoization)
const MemoizedCard = React.memo(CardComponent, (prev, next) => {
  return prev.id === next.id;
});

// 4. 防抖节流 (Debounce/Throttle)
const debouncedSearch = debounce(searchQuery, 300);

// 5. 图片懒加载
<img loading="lazy" src={imageUrl} alt={title} />
```

### 后端优化
```typescript
// 1. 数据库索引优化
CREATE INDEX idx_cards_user_created ON cards(user_id, created_at DESC);

// 2. Redis 缓存热点数据
redis.setex(`card:${id}`, 3600, JSON.stringify(card));

// 3. 查询优化 - 避免 N+1
const cards = await db.cards.findMany({
  where: { userId },
  include: { tags: true, relationships: true }
});

// 4. 批量写入
await db.cards.createMany({ data: newCards });

// 5. 连接池
const pool = new Pool({ max: 20, idleTimeoutMillis: 30000 });
```

### Agent 优化
```typescript
// 1. Prompt 缓存
const cachedPrompt = await cache.get(promptHash);

// 2. 流式响应
const stream = await openai.chat.completions.create({
  stream: true,
  // ...
});

// 3. 降级策略
try {
  result = await callGPT4(prompt);
} catch (error) {
  result = await fallbackToGPT35(prompt);
}

// 4. 批量处理
const batches = chunk(items, BATCH_SIZE);
for (const batch of batches) {
  await processBatch(batch);
}
```

---

## 监控与告警

### 关键指标监控
```yaml
metrics:
  # 应用性能
  - http_request_duration_seconds
  - http_request_total
  - active_connections
  
  # 业务指标
  - cards_created_total
  - agent_calls_total
  - search_queries_total
  - avg_response_time
  
  # 系统资源
  - cpu_usage_percent
  - memory_usage_bytes
  - disk_io_ops
  
  # Agent 指标
  - llm_api_latency
  - classification_accuracy
  - recommendation_ctr

alerts:
  - name: HighErrorRate
    condition: error_rate > 5% for 5m
    action: notify_slack
    
  - name: SlowResponse
    condition: p95_latency > 1s for 10m
    action: notify_pagerduty
    
  - name: AgentFailure
    condition: agent_error_rate > 10% for 15m
    action: fallback_to_local_model
```

---

这份技术架构文档提供了完整的技术实现细节，可作为开发团队的技术参考指南。

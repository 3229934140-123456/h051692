## 1. 架构设计

```mermaid
graph TB
    subgraph "前端展示层"
        A["React 18 + Vite"]
        A1["React Router 路由管理"]
        A2["TailwindCSS 3 样式系统"]
        A3["Recharts 数据可视化"]
        A4["React Context 状态管理"]
    end
    
    subgraph "业务逻辑层"
        B["服务层 (Services)"]
        B1["作品服务"]
        B2["收益服务"]
        B3["授权服务"]
        B4["用户服务"]
    end
    
    subgraph "数据存储层"
        C["数据模拟层 (Mock Data)"]
        C1["作品数据"]
        C2["收益数据"]
        C3["授权数据"]
        C4["用户数据"]
        C5["LocalStorage 持久化"]
    end
    
    subgraph "外部服务接口"
        D["流媒体平台API（模拟）"]
        D1["Spotify API"]
        D2["网易云音乐API"]
        D3["QQ音乐API"]
        D4["Apple Music API"]
        E["区块链存证（模拟哈希生成）"]
    end
    
    A --> A1 & A2 & A3 & A4
    A4 --> B
    B --> B1 & B2 & B3 & B4
    B1 & B2 & B3 & B4 --> C
    C --> C1 & C2 & C3 & C4 & C5
    B2 --> D
    B1 --> E
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript + Vite@5
- **样式方案**：TailwindCSS@3 + PostCSS + 自定义CSS变量主题系统
- **路由管理**：React Router DOM@6
- **图表库**：Recharts@2（折线图、柱状图、饼图、环形图）
- **状态管理**：React Context + useReducer 轻量方案
- **图标库**：Lucide React（线性图标，支持发光效果）
- **数据持久化**：LocalStorage（存储用户偏好、缓存数据）
- **后端服务**：无独立后端，使用前端 Mock 数据 + Service 层模拟 API
- **构建工具**：Vite@5 快速构建与热更新

## 3. 路由定义

| 路由 | 页面组件 | 功能说明 |
|------|---------|---------|
| /dashboard | DashboardPage | 仪表盘：收益概览、作品统计、授权提醒、最近活动 |
| /works | WorksPage | 作品列表：展示所有已登记作品，支持筛选搜索 |
| /works/upload | WorksUploadPage | 作品上传：音频上传、元数据填写、分成设置 |
| /works/:id | WorkDetailPage | 作品详情：版权证书、收益明细、创作者信息 |
| /revenue | RevenuePage | 收益总览：收益趋势、平台对比、钱包余额 |
| /revenue/platforms | RevenuePlatformsPage | 平台明细：各流媒体平台结算记录 |
| /revenue/splits | RevenueSplitsPage | 分账记录：每笔分账流水详情 |
| /licenses | LicensesPage | 授权列表：所有授权记录、到期预警 |
| /licenses/new | LicenseNewPage | 新建授权：授权表单、条款设置 |
| /profile | ProfilePage | 创作者中心：个人资料、收款账户设置 |

## 4. 类型定义

```typescript
// 创作者信息
interface Creator {
  id: string;
  name: string;
  role: 'lyricist' | 'composer' | 'arranger' | 'producer' | 'singer' | 'other';
  roleName: string;
  splitRatio: number; // 0-100
  avatar?: string;
  walletAddress?: string;
}

// 音乐作品
interface Work {
  id: string;
  title: string;
  coverUrl: string;
  audioUrl?: string;
  album?: string;
  genre: string;
  releaseDate: string;
  isrc?: string;
  duration: number;
  status: 'pending' | 'registered' | 'rejected';
  creators: Creator[];
  copyrightHash: string;
  certificateNo: string;
  registeredAt: string;
  totalPlays: number;
  totalRevenue: number;
}

// 流媒体平台
interface StreamingPlatform {
  id: string;
  name: string;
  logo: string;
  color: string;
}

// 平台结算记录
interface PlatformSettlement {
  id: string;
  platformId: string;
  workId: string;
  period: string;
  playCount: number;
  revenue: number;
  settledAt: string;
}

// 分账记录
interface SplitRecord {
  id: string;
  workId: string;
  workTitle: string;
  creatorId: string;
  creatorName: string;
  splitRatio: number;
  amount: number;
  settledAt: string;
  txHash?: string;
}

// 钱包
interface Wallet {
  balance: number;
  frozen: number;
  totalEarned: number;
  withdrawRecords: WithdrawRecord[];
}

interface WithdrawRecord {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
}

// 授权记录
interface License {
  id: string;
  workId: string;
  workTitle: string;
  licenseeName: string;
  licenseeCompany?: string;
  type: 'commercial' | 'film' | 'advertisement' | 'game' | 'other';
  typeName: string;
  fee: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'expiring' | 'expired' | 'pending';
  contractUrl?: string;
  createdAt: string;
}

// 活动记录
interface Activity {
  id: string;
  type: 'certificate' | 'revenue' | 'license' | 'upload';
  title: string;
  description: string;
  amount?: number;
  createdAt: string;
}
```

## 5. 数据模型

### 5.1 ER图

```mermaid
erDiagram
    WORK ||--o{ CREATOR : "has"
    WORK ||--o{ PLATFORM_SETTLEMENT : "generates"
    WORK ||--o{ LICENSE : "has"
    WORK ||--o{ SPLIT_RECORD : "produces"
    CREATOR ||--o{ SPLIT_RECORD : "receives"
    CREATOR ||--|| WALLET : "owns"
    WALLET ||--o{ WITHDRAW_RECORD : "has"
    PLATFORM ||--o{ PLATFORM_SETTLEMENT : "provides"
    
    WORK {
        string id PK
        string title
        string coverUrl
        string genre
        string status
        string copyrightHash
        string certificateNo
        datetime registeredAt
        int totalPlays
        float totalRevenue
    }
    
    CREATOR {
        string id PK
        string name
        string role
        float splitRatio
    }
    
    PLATFORM_SETTLEMENT {
        string id PK
        string platformId FK
        string workId FK
        string period
        int playCount
        float revenue
        datetime settledAt
    }
    
    LICENSE {
        string id PK
        string workId FK
        string licenseeName
        string type
        float fee
        date startDate
        date endDate
        string status
    }
    
    SPLIT_RECORD {
        string id PK
        string workId FK
        string creatorId FK
        float splitRatio
        float amount
        datetime settledAt
    }
    
    WALLET {
        float balance
        float frozen
        float totalEarned
    }
```

### 5.2 初始化数据

- **作品数据**：5-8首示例作品，包含完整的创作者分成信息
- **收益数据**：过去12个月的收益趋势数据、4个主要平台的结算记录
- **分账记录**：每个作品对应多笔分账流水
- **授权数据**：5-6条授权记录，包含即将到期（7天内）、已过期、正常生效三种状态
- **活动数据**：最近20条活动动态时间线

## 6. 目录结构

```
src/
├── assets/              # 静态资源
│   ├── fonts/           # 字体文件
│   └── images/          # 图片资源
├── components/          # 通用组件
│   ├── layout/          # 布局组件（Sidebar、Header、PageContainer）
│   ├── ui/              # 基础UI（Button、Card、Input、Modal、Badge等）
│   └── charts/          # 图表组件
├── context/             # React Context
│   ├── AppContext.tsx   # 全局状态
│   └── ThemeContext.tsx # 主题状态
├── data/                # Mock数据
│   ├── works.ts
│   ├── revenue.ts
│   ├── licenses.ts
│   └── user.ts
├── pages/               # 页面组件
│   ├── Dashboard/
│   ├── Works/
│   ├── Revenue/
│   ├── Licenses/
│   └── Profile/
├── services/            # 业务服务层
│   ├── workService.ts
│   ├── revenueService.ts
│   ├── licenseService.ts
│   └── userService.ts
├── types/               # TypeScript类型定义
│   └── index.ts
├── utils/               # 工具函数
│   ├── hash.ts          # 哈希生成（模拟区块链）
│   ├── format.ts        # 格式化（金额、日期、百分比）
│   └── mock.ts          # 数据生成工具
├── App.tsx
├── main.tsx
└── index.css
```

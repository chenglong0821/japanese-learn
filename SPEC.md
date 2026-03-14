# 日语学习软件 - 规格文档

## 1. 项目概述

**项目名称**: JapaneseLearn - 日语N2学习助手

**项目类型**: Web应用 (SPA - 单页应用)

**核心功能**: 一年内从零基础学到N2水平的日语学习系统，包含学习计划、单词记忆、语法学习、听力训练和口语练习

**目标用户**: 计划赴日工作，需要系统学习日语的成年人

---

## 2. 学习路径规划

### N2目标分解（约需800-1000小时学习）
- **初级上（1-25课）**: 150小时 → 目标：JLPT N4
- **初级下（26-48课）**: 200小时 → 目标：JLPT N3
- **中级（N3-N2）**: 350小时 → 目标：JLPT N2

### 每日学习时间建议（边工作边学习）
- 工作日：2-3小时
- 休息日：4-6小时

### 课程同步
- B站【圆圆的日语教室】新标日语初级课程
- 教材：新标日语初级上下册

---

## 3. UI/UX 规格

### 3.1 布局结构

**整体布局**
- 左侧固定侧边栏（240px宽）
- 主内容区域（自适应）
- 顶部导航栏（64px高）

**页面结构**
1. 仪表盘（Dashboard）- 首页
2. 学习计划（Plan）
3. 背单词（Words）
4. 语法学习（Grammar）
5. 听力训练（Listening）
6. 口语练习（Speaking）
7. 设置（Settings）

### 3.2 视觉设计

**色彩方案**
- 主色（Primary）: #E74C3C (珊瑚红 - 代表日本)
- 次色（Secondary）: #2C3E50 (深蓝灰)
- 强调色（Accent）: #F39C12 (金色)
- 背景色: #F8F9FA (浅灰白)
- 卡片背景: #FFFFFF
- 文字主色: #2C3E50
- 文字次色: #7F8C8D
- 成功色: #27AE60
- 警告色: #E67E22
- 错误色: #E74C3C

**字体**
- 标题: "Noto Sans JP", "Source Han Sans", sans-serif
- 正文: "Noto Sans JP", system-ui, sans-serif
- 日语文字: "Noto Sans JP", "MS Gothic", sans-serif
- 字号:
  - H1: 32px / font-weight: 700
  - H2: 24px / font-weight: 600
  - H3: 20px / font-weight: 600
  - Body: 16px / font-weight: 400
  - Small: 14px / font-weight: 400

**间距系统**
- 基础单位: 8px
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- XXL: 48px

**圆角**
- 小: 4px (按钮、输入框)
- 中: 8px (卡片)
- 大: 16px (模态框)

**阴影**
- Card Shadow: 0 2px 8px rgba(0,0,0,0.08)
- Hover Shadow: 0 4px 16px rgba(0,0,0,0.12)
- Modal Shadow: 0 8px 32px rgba(0,0,0,0.16)

### 3.3 组件规格

**按钮**
- Primary: 背景 #E74C3C, 文字 #FFFFFF, hover 背景 #C0392B
- Secondary: 背景 transparent, 边框 #E74C3C, 文字 #E74C3C
- Disabled: 背景 #BDC3C7, 文字 #95A5A6
- 尺寸: height 40px, padding 16px 24px, border-radius 4px

**输入框**
- 高度: 44px
- 边框: 1px solid #BDC3C7
- Focus: 边框 #E74C3C, 阴影 0 0 0 3px rgba(231,76,60,0.1)
- 圆角: 4px

**卡片**
- 背景: #FFFFFF
- 圆角: 8px
- 阴影: 0 2px 8px rgba(0,0,0,0.08)
- Padding: 24px

**进度条**
- 高度: 8px
- 背景轨道: #E8E8E8
- 填充: 渐变 #E74C3C → #F39C12
- 圆角: 4px

**标签/Tag**
- Padding: 4px 12px
- 圆角: 12px (pill形状)
- 字体: 14px

### 3.4 响应式断点
- Mobile: < 768px (侧边栏变为底部导航)
- Tablet: 768px - 1024px
- Desktop: > 1024px

### 3.5 动画效果
- 过渡时间: 0.2s ease
- 页面切换: fade + slide, 0.3s
- 按钮hover: scale(1.02)
- 卡片hover: translateY(-2px)

---

## 4. 功能规格

### 4.1 仪表盘 (Dashboard)

**功能**
- 显示总体学习进度（N2目标百分比）
- 今日学习任务概览
- 连续学习天数
- 本周学习统计（时间、单词数、语法点）
- 快捷入口到各功能模块

**数据展示**
- 环形进度图：N2目标完成度
- 统计卡片：今日任务、本周学习时长、掌握单词数
- 学习日历：显示每日学习情况

### 4.2 学习计划 (Plan)

**功能**
- 自动生成学习计划（基于目标日期和每日学习时间）
- 课程同步：记录B站课程进度
- 教材进度追踪（新标日语初级上/下册）
- 每日/每周任务分配
- 进度调整和弹性计划

**计划逻辑**
- 输入：目标日期（默认1年）、每日可学习时间
- 输出：每日学习任务（课程+单词+语法+听力）
- 支持自定义调整

### 4.3 背单词 (Words)

**功能**
- 单词本管理（新标日语初级词汇、N2词汇）
- Anki式间隔重复算法（SM-2算法）
- 单词学习模式：看中文说日文、看日文说中文
- 复习提醒
- 单词本分类（词性、场景、课文）
- 生词本/收藏夹

**单词数据**
- 新标日语初级：约1800个单词
- N2核心词汇：约1500个单词
- 每个单词包含：假名、汉字、词性、中文释义、例句、音频

**复习算法**
- 初始间隔：1天
- 正确：间隔 × 2.5
- 错误：间隔重置为1天
- 难词：间隔 × 1.2

### 4.4 语法学习 (Grammar)

**功能**
- 语法点列表（新标日语初级48课+N2语法）
- 语法讲解（接续、含义、例句）
- 练习题（选择题、填空题、造句）
- 语法笔记
- 收藏和标记

**语法数据**
- 初级语法：约200个
- N2语法：约150个

### 4.5 听力训练 (Listening)

**功能**
- 听力材料库（课文音频、N2听力真题）
- 听写模式（Dictation）
- 听力练习（选择题）
- 播放控制（速度、暂停、循环）
- 听力记录和错题本

**听力材料**
- 课文同步音频
- N3/N2历年真题听力
- 日常对话场景

### 4.6 口语练习 (Speaking)

**功能**
- 跟读练习（shadowing）
- 录音对比
- 常用口语场景
- AI对话模拟（需要接入AI API）
- 口语评测反馈

**练习模式**
- 跟读模式：播放日语，录音跟读，对比发音
- 场景对话：日常场景对话练习
- 自由对话：AI辅助日语对话（可选功能）

### 4.7 设置 (Settings)

**功能**
- 学习目标设置（目标日期、每日学习时间）
- 学习提醒设置
- 主题设置（Light/Dark）
- 数据同步（本地存储/云端）
- 导入/导出数据

---

## 5. 技术架构

**前端框架**: React + TypeScript + Vite

**状态管理**: React Context + useReducer

**样式方案**: CSS Modules 或 Tailwind CSS

**本地存储**: localStorage + IndexedDB

**路由**: React Router v6

**音频播放**: HTML5 Audio API

**可选AI功能**: Claude API (口语对话)

---

## 6. 数据结构

### 用户设置
```typescript
interface UserSettings {
  goalDate: Date;           // 目标日期
  dailyStudyTime: number;   // 每日学习时间（分钟）
  theme: 'light' | 'dark';
  notifications: boolean;
  dailyWordGoal: number;    // 每日新单词目标
  dailyGrammarGoal: number; // 每日语法点目标
}
```

### 学习记录
```typescript
interface StudyRecord {
  date: string;             // YYYY-MM-DD
  totalTime: number;        // 分钟
  wordsStudied: number;
  wordsReviewed: number;
  grammarLearned: number;
  listeningTime: number;
  speakingTime: number;
}
```

### 单词记录
```typescript
interface WordRecord {
  wordId: string;
  nextReview: Date;
  interval: number;         // 天数
  easeFactor: number;       // 难易度
  reviewCount: number;
  status: 'new' | 'learning' | 'mastered';
}
```

---

## 7. 验收标准

### 功能验收
- [ ] 用户可以设置学习目标和每日学习时间
- [ ] 系统自动生成学习计划
- [ ] 可以同步记录课程学习进度
- [ ] 背单词功能正常工作，复习算法生效
- [ ] 语法学习包含讲解和练习
- [ ] 听力材料可以播放和控制
- [ ] 口语跟读可以录音和播放
- [ ] 所有数据本地保存不丢失
- [ ] 进度统计准确显示

### UI验收
- [ ] 色彩方案符合规格
- [ ] 响应式布局在不同屏幕尺寸正常显示
- [ ] 动画过渡流畅
- [ ] 日语文字正确显示
- [ ] 交互反馈明确

### 性能验收
- [ ] 页面加载时间 < 3秒
- [ ] 交互响应时间 < 200ms
- [ ] 音频播放流畅

---

## 8. 开发阶段

### Phase 1: 基础框架
- 项目搭建（React + TypeScript + Vite）
- 路由配置
- 布局和导航
- 样式系统

### Phase 2: 核心功能
- 仪表盘
- 学习计划
- 背单词（基础版）

### Phase 3: 扩展功能
- 语法学习
- 听力训练
- 口语练习

### Phase 4: 完善优化
- 数据持久化
- 复习算法优化
- UI/UX 优化
- 测试和调试

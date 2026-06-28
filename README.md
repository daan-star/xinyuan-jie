# 心猿劫 · Wukong Cards

一款以东方妖劫为题材、可直接在浏览器运行的单人卡牌 Roguelike。项目由我独立完成产品设定、战斗系统、关卡内容、视觉整合与迭代验证，并使用 AI 辅助完成从想法到可玩 Demo 的落地。

[在线试玩](https://daan-star.github.io/xinyuan-jie/) · [GitHub 仓库](https://github.com/daan-star/xinyuan-jie)

![心猿劫战斗画面](docs/screenshots/battle.png)

## 项目亮点

- 5 章完整流程：黑风山、白虎岭、平顶山、狮驼岭、虚境。
- 牌组构筑：攻击、法术、升级、删牌、奖励与牌堆查看。
- 多分支地图：战斗、机缘、调息、商店、章节首领。
- 可读的敌人意图：伤害、格挡、增益与状态效果统一结算。
- 纯前端单页实现：无需登录、无需后端、无需构建即可试玩。
- 自定义视听包装：章节背景、角色动作帧、卡面、音效与 BGM。

## 快速运行

要求：Node.js 18+。

```bash
npm start
```

浏览器打开 `http://127.0.0.1:4173`。也可以直接打开 `index.html`，但本地静态服务器对音频和资源预加载更稳定。

提交前校验：

```bash
npm run check
```

校验脚本会检查内联 JavaScript 语法、静态资源引用和敏感信息特征。

## 架构说明

```text
index.html
├─ UI / CSS：标题页、战斗场、地图、商店、事件与结算页
├─ 内容数据：CARDS、ENEMIES_CH1~5、MAP_NODES_CH1~5、CHAPTERS
├─ 状态机：抽牌 → 出牌 → 伤害/状态结算 → 敌方回合 → 奖励
├─ 表现层：动作帧、转场、音效、BGM 与预加载
└─ 持久化：仅在 localStorage 保存音频开关

assets/                 游戏运行素材
scripts/serve.mjs       零依赖静态服务器
scripts/verify.mjs      仓库与资源校验
.github/workflows/      GitHub Pages 自动部署
docs/                   架构、AI 工作流与部署说明
```

我保留单文件结构是有意识的产品决策：Demo 阶段优先降低部署和协作门槛，让玩法数据、状态结算与界面反馈可以快速联调。若进入多人协作，会按 `data / engine / ui / audio` 拆分 ES Modules；详细边界见 [架构说明](docs/ARCHITECTURE.md)。

## 关键 Prompt 与 Vibe 思路

AI 不是“替我做完”，而是被放进一个可验证的开发闭环：

1. 先给体验目标和硬约束，例如“敌人意图必须与实际伤害共用同一计算源”。
2. 让 AI 先定位状态、数据和渲染入口，再提出最小改动。
3. 要求输出可观察结果：画面、具体数值或可复现的交互路径。
4. 用浏览器实测与脚本校验回收反馈，再迭代视觉和手感。

代表性 Prompt（经整理，不是逐字聊天记录）：

> 你正在维护一个单文件卡牌 Roguelike。先定位敌人攻击伤害的真实结算函数与意图 UI 的显示函数。不要复制公式；提取一个共享计算入口，让显示值和结算值来自同一来源。保持现有数值与动画节奏，完成后给出可验证路径。

> 为章节地图做一轮视觉改造。保持节点类型、连线关系和可达性不变；只调整背景、层级、对比度和悬停反馈。目标是暗色东方奇幻，不使用大面积金色光晕。先列出会修改的选择器，再实施并截图验证。

更多 Prompt 模式和取舍见 [AI 工作流](docs/AI_WORKFLOW.md)。

## AI 调用逻辑

当前线上游戏运行时**不调用任何生成式 AI API**。这是刻意的边界：战斗规则要求确定性和低延迟，静态部署也不能安全保存服务端密钥；玩家状态不会被上传。

本项目中的 AI 位于开发环，而非玩家请求链路：

```text
体验目标 → 结构化 Prompt → 代码/素材候选 → 本地运行 → 浏览器验证 → 反馈迭代
```

因此这里没有伪装成“AI 功能”的前端 Key，也没有为了展示而增加不可复现的随机调用。若后续加入 AI 战斗复盘，会通过服务端函数完成：客户端只提交结构化战斗摘要，服务端校验 schema、调用模型并以 SSE 流式返回；密钥仅存服务端环境变量。玩法结算仍由本地确定性引擎负责。

## 部署

仓库已包含 GitHub Pages Actions。推送到 GitHub 后：

1. 打开仓库 `Settings → Pages`。
2. 在 `Build and deployment` 中选择 `GitHub Actions`。
3. 推送到 `main`，工作流会自动发布并启用 HTTPS。

自定义域名、DNS 与本地检查详见 [部署说明](docs/DEPLOYMENT.md)。

## 技术栈

HTML5、CSS3、原生 JavaScript、Web Audio / HTML Audio、localStorage、GitHub Actions、GitHub Pages。

## 版权与致谢

源代码采用 MIT License。项目美术与音频素材除特别注明外不随 MIT 授权；未经许可请勿二次商用。部分图标来自 game-icons.net，作者 Lorc / Delapouite，按 CC BY 3.0 使用。详见 [第三方声明](THIRD_PARTY_NOTICES.md)。

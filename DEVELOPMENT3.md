# Braindance Portfolio 开发日志 - 第三次会话（步骤2完成）

## 会话日期
2026-04-15

## 会话概述
基于第二次会话完成的基础框架，本次会话完成了场景2-6的全部开发，实现了完整的6场景记忆系统。每个场景都有独立的图片布局、状态管理、控制机制和视觉设计。

---

## 项目当前状态

### 版本信息
- 当前版本：v0.8
- 基于：第二次会话的 v0.6
- 开发日期：2026-04-15
- 状态：步骤2完成（6个场景全部实现）

### 功能完成度
- [x] 场景1：5张记忆图片 + 连线系统
- [x] 场景2：4张记忆图片 + 连线系统
- [x] 场景3：3张记忆图片 + 连线系统
- [x] 场景4：2张记忆图片 + 连线系统
- [x] 场景5：2张记忆图片 + 连线系统
- [x] 场景6：纯文本展示（博尔赫斯名言）
- [x] 多语言支持（中文/英文）
- [x] 进度条导航
- [x] 独立状态管理（场景间互不影响）

---

## 文件结构

```
braindance-portfolio/
├── step1-intro.html          # 主HTML文件（包含所有阶段和场景）
├── DEVELOPMENT_LOG.md        # 第一次会话日志
├── DEVELOPMENT2.md           # 第二次会话日志
├── DEVELOPMENT3.md           # 本日志
├── 引导页/
│   ├── 1.png                # 阶段一肖像图片
│   └── 2.png                # 阶段一背景图片
├── 场景页/
│   ├── 1/                   # 场景1图片
│   │   ├── 1.png
│   │   ├── 2.jpg
│   │   ├── 3.jpg
│   │   ├── 4.jpg
│   │   └── 5.png
│   ├── 2/                   # 场景2图片
│   │   ├── 1.jpg
│   │   ├── 2.jpg
│   │   ├── 3.jpg
│   │   └── 4.jpg
│   ├── 3/                   # 场景3图片
│   │   ├── 1.jpg
│   │   ├── 2.jpg
│   │   └── 3.jpg
│   ├── 4/                   # 场景4图片
│   │   ├── 1.jpg
│   │   └── 2.JPG
│   ├── 5/                   # 场景5图片
│   │   ├── 1.jpg
│   │   └── 2.jpg
│   └── 替换背景页/
│       └── 1.png            # 阶段三背景图片
```

---

## HTML结构详情

### 场景容器结构
```html
#braindance-main
├── .stage3-bg                    // 固定背景（所有场景共享）
├── .esc-exit                     // ESC退出按钮
├── .progress-container           // 进度条容器
│   ├── .progress-track
│   │   ├── .progress-fill       // 进度填充
│   │   └── .progress-dots       // 6个进度点
│   │       ├── dot-1: "记忆之前"
│   │       ├── dot-2: "志怪" / "2023-2024"
│   │       ├── dot-3: "亲水性" / "2024-2025"
│   │       ├── dot-4: "行走" / "2024-2025"
│   │       ├── dot-5: "观看" / "2025"
│   │       └── dot-6: "记忆之后"
├── .control-hint                // 控制提示（场景6隐藏）
└── .scene-container
    └── .scene-viewport
        ├── .scene[data-scene="1"] // 场景1: 5张图片
        ├── .scene[data-scene="2"] // 场景2: 4张图片
        ├── .scene[data-scene="3"] // 场景3: 3张图片
        ├── .scene[data-scene="4"] // 场景4: 2张图片
        ├── .scene[data-scene="5"] // 场景5: 2张图片
        └── .scene[data-scene="6"] // 场景6: 纯文本
```

### 各场景HTML模板

#### 场景1（5张图片）
```html
<div class="scene active" data-scene="1">
    <div class="scene-memories" id="scene1-memories">
        <svg class="lines-svg" id="lines-svg"></svg>
        <div class="memory-item" data-memory="1" style="left: 10%; top: 15%;">
            <img src="场景页/1/1.png" alt="Memory 1" class="memory-image">
            <span class="memory-number">1</span>
        </div>
        <!-- 记忆2-5类似... -->
    </div>
</div>
```

#### 场景2（4张图片）
```html
<div class="scene" data-scene="2">
    <div class="scene-memories" id="scene2-memories">
        <svg class="lines-svg" id="lines-svg-2"></svg>
        <div class="memory-item scene2-memory" data-memory="1" data-scene="2" style="left: 12%; top: 18%;">
            <img src="场景页/2/1.jpg" alt="场景二-记忆1" class="memory-image">
            <span class="memory-number">1</span>
        </div>
        <!-- 记忆2-4类似... -->
    </div>
</div>
```

#### 场景3（3张图片 - 三角形布局）
```html
<div class="scene" data-scene="3">
    <div class="scene-memories" id="scene3-memories">
        <svg class="lines-svg" id="lines-svg-3"></svg>
        <div class="memory-item scene3-memory" data-memory="1" data-scene="3" style="left: 42%; top: 10%;">
            <img src="场景页/3/1.jpg" alt="场景三-记忆1" class="memory-image">
            <span class="memory-number">1</span>
        </div>
        <!-- 记忆2: left: 22%, top: 55% -->
        <!-- 记忆3: left: 66%, top: 55% -->
    </div>
</div>
```

#### 场景4（2张图片 - 一字排开）
```html
<div class="scene" data-scene="4">
    <div class="scene-memories" id="scene4-memories">
        <svg class="lines-svg" id="lines-svg-4"></svg>
        <div class="memory-item scene4-memory" data-memory="1" data-scene="4" style="left: 25%; top: 35%;">
            <img src="场景页/4/1.jpg" alt="场景四-记忆1" class="memory-image">
            <span class="memory-number">1</span>
        </div>
        <!-- 记忆2: left: 60%, top: 35% -->
    </div>
</div>
```

#### 场景5（2张图片 - 一字排开）
```html
<div class="scene" data-scene="5">
    <div class="scene-memories" id="scene5-memories">
        <svg class="lines-svg" id="lines-svg-5"></svg>
        <div class="memory-item scene5-memory" data-memory="1" data-scene="5" style="left: 25%; top: 35%;">
            <img src="场景页/5/1.jpg" alt="场景五-记忆1" class="memory-image">
            <span class="memory-number">1</span>
        </div>
        <!-- 记忆2: left: 60%, top: 35% -->
    </div>
</div>
```

#### 场景6（纯文本）
```html
<div class="scene scene-6" data-scene="6">
    <div class="scene-text-container">
        <p class="scene-quote" id="scene6-quote">
            我们就是我们的记忆，是一座由不断变换的形状构成的虚幻博物馆，一堆破碎的镜子。
        </p>
        <p class="scene-author" id="scene6-author">
            —— 豪尔赫·路易斯·博尔赫斯
        </p>
    </div>
</div>
```

---

## JavaScript架构

### 状态管理

#### 场景状态定义
```javascript
const STATE = { PROFILE: 1, PROTOCOL: 2, MAIN: 3 };
let currentState = STATE.PROFILE;
let isTransitioning = false;
let currentScene = 1;
```

#### 各场景独立状态
```javascript
// 场景1: 5张记忆
const scene1State = {
    activeMemory: null,
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        2: { x: 0, y: 0, zoom: 1, locked: false },
        3: { x: 0, y: 0, zoom: 1, locked: false },
        4: { x: 0, y: 0, zoom: 1, locked: false },
        5: { x: 0, y: 0, zoom: 1, locked: false }
    }
};
const scene1LineConnections = [[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[3,4],[3,5],[4,5]];

// 场景2: 4张记忆
const scene2State = {
    activeMemory: null,
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        2: { x: 0, y: 0, zoom: 1, locked: false },
        3: { x: 0, y: 0, zoom: 1, locked: false },
        4: { x: 0, y: 0, zoom: 1, locked: false }
    }
};
const scene2LineConnections = [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];

// 场景3: 3张记忆（三角形）
const scene3State = {
    activeMemory: null,
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        2: { x: 0, y: 0, zoom: 1, locked: false },
        3: { x: 0, y: 0, zoom: 1, locked: false }
    }
};
const scene3LineConnections = [[1,2],[1,3],[2,3]];

// 场景4: 2张记忆（一字排开）
const scene4State = {
    activeMemory: null,
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        2: { x: 0, y: 0, zoom: 1, locked: false }
    }
};
const scene4LineConnections = [[1,2]];

// 场景5: 2张记忆（一字排开）
const scene5State = {
    activeMemory: null,
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        2: { x: 0, y: 0, zoom: 1, locked: false }
    }
};
const scene5LineConnections = [[1,2]];

// 场景6: 无记忆系统（纯文本）
```

### 核心函数列表

#### 场景切换函数
```javascript
function switchScene(sceneNum)           // 切换场景（带淡入淡出）
function updateProgressBar(sceneNum)     // 更新进度条
function updateControlHint(sceneNum)     // 更新控制提示（场景6隐藏）
```

#### 连线函数（每个场景独立）
```javascript
// 场景1
function createLinesForScene1()
function updateLinesForScene1()

// 场景2
function createLinesForScene2()
function updateLinesForScene2()

// 场景3
function createLinesForScene3()
function updateLinesForScene3()

// 场景4
function createLinesForScene4()
function updateLinesForScene4()

// 场景5
function createLinesForScene5()
function updateLinesForScene5()
```

#### 记忆控制函数（每个场景独立）
```javascript
// 场景1
function selectMemoryScene1(memoryId)
function deselectAllMemoriesScene1()
function lockMemoryScene1()
function resetViewportScene1()

// 场景2-5类似...

// 场景6无记忆控制函数
```

#### 动画循环
```javascript
function gameLoop() {
    // 场景1移动
    if (currentScene === 1 && scene1State.activeMemory) { ... }
    
    // 场景2移动
    if (currentScene === 2 && scene2State.activeMemory) { ... }
    
    // 场景3移动
    if (currentScene === 3 && scene3State.activeMemory) { ... }
    
    // 场景4移动
    if (currentScene === 4 && scene4State.activeMemory) { ... }
    
    // 场景5移动
    if (currentScene === 5 && scene5State.activeMemory) { ... }
    
    // 场景6无移动
    
    requestAnimationFrame(gameLoop);
}
```

### 键盘控制映射

| 场景 | F1 | F2 | F3 | F4 | F5 | WASD | 滚轮 | Enter |
|------|----|----|----|----|----|------|------|-------|
| 场景1 | 记忆1 | 记忆2 | 记忆3 | 记忆4 | 记忆5 | 移动选中 | 缩放选中 | 固定位置 |
| 场景2 | 记忆1 | 记忆2 | 记忆3 | 记忆4 | - | 移动选中 | 缩放选中 | 固定位置 |
| 场景3 | 记忆1 | 记忆2 | 记忆3 | - | - | 移动选中 | 缩放选中 | 固定位置 |
| 场景4 | 记忆1 | 记忆2 | - | - | - | 移动选中 | 缩放选中 | 固定位置 |
| 场景5 | 记忆1 | 记忆2 | - | - | - | 移动选中 | 缩放选中 | 固定位置 |
| 场景6 | - | - | - | - | - | - | - | - |

### 缩放参数
- 缩放速度：0.025
- 最小缩放：0.1
- 最大缩放：5
- WASD移动速度：1.25

---

## 多语言支持

### 翻译结构
```javascript
const TRANSLATIONS = {
    zh: {
        // 进度条标签
        dotLabels: ['记忆之前', '2', '3', '4', '5', '6'],
        
        // 场景标题
        scene2Title: '志怪',
        scene3Title: '亲水性',
        scene4Title: '行走',
        scene5Title: '观看',
        scene6Title: '记忆之后',
        
        // 场景6文本
        scene6Quote: '我们就是我们的记忆，是一座由不断变换的形状构成的虚幻博物馆，一堆破碎的镜子。',
        scene6Author: '—— 豪尔赫·路易斯·博尔赫斯',
        
        // 控制提示
        controlHintScene1: 'F1-F5 选择记忆 | WASD 移动 | 滚轮 缩放 | Enter 固定位置',
        controlHintScene2: 'F1-F4 选择记忆 | WASD 移动 | 滚轮 缩放 | Enter 固定位置',
        controlHintScene3: 'F1-F3 选择记忆 | WASD 移动 | 滚轮 缩放 | Enter 固定位置',
        controlHintScene4: 'F1-F2 选择记忆 | WASD 移动 | 滚轮 缩放 | Enter 固定位置',
        controlHintScene5: 'F1-F2 选择记忆 | WASD 移动 | 滚轮 缩放 | Enter 固定位置'
    },
    en: {
        dotLabels: ['Before Memory', '2', '3', '4', '5', '6'],
        scene2Title: 'Relishing the Anomalous',
        scene3Title: 'Hydrophilicity',
        scene4Title: 'Peripatetic',
        scene5Title: 'Beholding',
        scene6Title: 'After Memory',
        scene6Quote: 'We are our memory, we are that chimerical museum of shifting shapes, that pile of broken mirrors.',
        scene6Author: '— Jorge Luis Borges',
        controlHintScene1: 'F1-F5 Select Memory | WASD Move | Scroll Zoom | Enter Lock',
        controlHintScene2: 'F1-F4 Select Memory | WASD Move | Scroll Zoom | Enter Lock',
        controlHintScene3: 'F1-F3 Select Memory | WASD Move | Scroll Zoom | Enter Lock',
        controlHintScene4: 'F1-F2 Select Memory | WASD Move | Scroll Zoom | Enter Lock',
        controlHintScene5: 'F1-F2 Select Memory | WASD Move | Scroll Zoom | Enter Lock'
    }
};
```

---

## CSS样式详情

### 场景6文本样式
```css
.scene-text-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    padding: 0 15%;
    text-align: center;
}

.scene-quote {
    font-family: var(--font-cn);
    font-size: 18px;
    line-height: 2;
    color: #ffffff;           /* 纯白色 */
    margin-bottom: 30px;
    max-width: 700px;
}

.scene-author {
    font-family: var(--font-cn);
    font-size: 14px;
    color: #ffffff;           /* 纯白色 */
    letter-spacing: 2px;
}
```

### 进度条标签样式
```css
.dot-label {
    position: absolute;
    top: 25px;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-cn);
    font-size: 11px;
    color: rgba(255, 255, 255, 0.6);
    white-space: nowrap;
    letter-spacing: 1px;
    opacity: 0;
    transition: opacity 0.3s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
}

.dot-label .dot-main {
    font-family: var(--font-cn);
}

.dot-label .dot-sub {
    font-family: var(--font-en);
    font-size: 10px;
}
```

---

## 开发命令备忘

```bash
# 进入项目目录
cd /mnt/d/twin/personal-profit/braindance-portfolio

# 启动开发服务器
npx vite --host --port 3027

# 浏览器访问
http://localhost:3027/step1-intro.html
```

---

## 下一步工作（步骤3）

### 待完成任务

**内容优化**
- [ ] 为每个场景添加更详细的作品描述
- [ ] 添加点击记忆图片后的详情展示
- [ ] 考虑添加场景过渡音效
- [ ] 优化移动端适配（如果需要）

**视觉优化**
- [ ] 添加背景白噪音效果（可选）
- [ ] 自定义光标样式（可选）
- [ ] 添加更多视觉反馈效果

**退出与收尾**
- [ ] 制作退出超梦动画
- [ ] 全局细节优化

---

## 技术亮点

1. **完全独立的状态管理**：6个场景各自拥有独立的状态对象，互不干扰
2. **模块化函数设计**：每个场景都有对应的 create/update/select/lock/reset 函数
3. **统一的多语言支持**：所有文本内容都支持中英文切换
4. **流畅的动画过渡**：requestAnimationFrame 实现平滑移动，CSS transition 实现淡入淡出
5. **清晰的代码结构**：HTML、CSS、JavaScript 分离，易于维护

---

## 注意事项

1. **图片路径**：所有图片使用相对路径 `场景页/X/Y.jpg`
2. **大小写敏感**：场景4的第二张图片是 `.JPG` 大写
3. **状态保持**：场景切换时当前场景的状态会自动保留
4. **ESC重置**：返回阶段一时所有场景状态重置
5. **场景6特殊**：无记忆系统，无控制提示，纯文本展示

---

*Last Updated: 2026-04-15*
*Next Session: 步骤3 - 内容优化与收尾*


## 1. Architecture Design
本项目是纯前端魔塔游戏，使用原生HTML5 + CSS3 + JavaScript实现，无需后端服务。

```mermaid
graph LR
    A[HTML文件] --&gt; B[入口文件]
    B --&gt; C[游戏引擎]
    C --&gt; D[数据层]
    C --&gt; E[渲染层]
    C --&gt; F[控制层]
    D --&gt; G[地图数据]
    D --&gt; H[角色数据]
    D --&gt; I[物品数据]
    E --&gt; J[Canvas渲染]
    E --&gt; K[DOM界面]
    F --&gt; L[键盘输入]
    F --&gt; M[触摸输入]
```

## 2. Technology Description
- 前端: 原生 HTML5 + CSS3 + JavaScript (ES6+)
- 渲染: HTML5 Canvas 2D
- 存储: localStorage (本地存储)
- 无需构建工具，直接在浏览器运行

## 3. File Structure
```
/魔塔/
├── index.html          # 主入口文件
├── style.css           # 样式文件
└── game.js             # 游戏逻辑文件
```

## 4. Core Modules

### 4.1 Game Engine (游戏引擎)
- 状态管理
- 事件循环
- 场景切换

### 4.2 Data Layer (数据层)
- 地图数据: 5层魔塔地图布局
- 角色数据: 玩家和怪物属性
- 物品数据: 各类道具和装备属性
- 存档管理: 保存和读取游戏进度

### 4.3 Render Layer (渲染层)
- Canvas地图渲染
- UI界面渲染
- 战斗场景渲染

### 4.4 Control Layer (控制层)
- 键盘事件处理
- 触摸事件处理
- 游戏逻辑处理

## 5. Data Structures

### 5.1 Player (玩家数据)
```javascript
{
  x: number,          // 玩家X坐标
  y: number,          // 玩家Y坐标
  floor: number,      // 当前层数
  hp: number,         // 生命值
  maxHp: number,      // 最大生命值
  attack: number,     // 攻击力
  defense: number,    // 防御力
  gold: number,       // 金币
  exp: number,        // 经验值
  level: number,      // 等级
  keys: {             // 钥匙
    yellow: number,
    blue: number,
    red: number
  },
  equipment: {        // 装备
    weapon: object | null,
    shield: object | null
  },
  inventory: array    // 背包
}
```

### 5.2 Map Tile (地图瓦片)
```javascript
{
  type: 'floor' | 'wall' | 'door_yellow' | 'door_blue' | 'door_red' | 
        'stair_up' | 'stair_down' | 'item' | 'monster' | 'npc',
  data: object | null  // 附加数据（怪物、道具等）
}
```

### 5.3 Monster (怪物数据)
```javascript
{
  id: string,
  name: string,
  hp: number,
  attack: number,
  defense: number,
  exp: number,
  gold: number,
  emoji: string
}
```

### 5.4 Item (道具数据)
```javascript
{
  id: string,
  type: 'potion' | 'key' | 'equipment' | 'gem',
  name: string,
  effect: object,
  emoji: string
}
```

## 6. Core Logic

### 6.1 Battle System (战斗系统)
- 回合制战斗
- 伤害公式: max(1, attacker.attack - defender.defense)
- 战斗过程显示

### 6.2 Level Up (升级系统)
- 经验值达到阈值自动升级
- 升级提升属性

### 6.3 Save/Load (存档系统)
- 使用 localStorage 存储游戏状态
- JSON 序列化存储
- 支持多个存档位

## 7. Game Content

### 7.1 Floors (楼层)
5层魔塔，每层难度递增

### 7.2 Monsters (怪物)
多种怪物类型，属性各不相同

### 7.3 Items (道具)
血瓶、钥匙、宝石、装备等

## 8. Controls

### 8.1 Keyboard (键盘)
- ↑ ↓ ← → / WASD: 移动
- 空格/回车: 确认/交互
- S: 保存游戏
- L: 读取游戏
- M: 打开菜单

### 8.2 Touch (触摸)
- 虚拟方向键
- 虚拟功能按钮

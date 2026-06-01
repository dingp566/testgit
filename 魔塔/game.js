// ==================== 游戏数据定义 ====================

const MONSTERS = {
    slime: { id: 'slime', name: '史莱姆', hp: 50, attack: 10, defense: 2, exp: 10, gold: 5, emoji: '🟢' },
    bat: { id: 'bat', name: '蝙蝠', hp: 40, attack: 15, defense: 3, exp: 15, gold: 8, emoji: '🦇' },
    skeleton: { id: 'skeleton', name: '骷髅', hp: 80, attack: 20, defense: 5, exp: 25, gold: 15, emoji: '💀' },
    zombie: { id: 'zombie', name: '僵尸', hp: 120, attack: 25, defense: 8, exp: 35, gold: 20, emoji: '🧟' },
    goblin: { id: 'goblin', name: '哥布林', hp: 100, attack: 30, defense: 10, exp: 40, gold: 25, emoji: '👺' },
    orc: { id: 'orc', name: '兽人', hp: 150, attack: 35, defense: 15, exp: 55, gold: 35, emoji: '👹' },
    ghost: { id: 'ghost', name: '幽灵', hp: 130, attack: 40, defense: 12, exp: 60, gold: 40, emoji: '👻' },
    demon: { id: 'demon', name: '恶魔', hp: 200, attack: 45, defense: 20, exp: 80, gold: 50, emoji: '😈' },
    dragon: { id: 'dragon', name: '巨龙', hp: 300, attack: 55, defense: 25, exp: 120, gold: 80, emoji: '🐉' },
    boss: { id: 'boss', name: '魔王', hp: 500, attack: 70, defense: 35, exp: 200, gold: 150, emoji: '👿' }
};

const ITEMS = {
    potion_small: { id: 'potion_small', type: 'potion', name: '小血瓶', effect: { hp: 100 }, emoji: '🧪' },
    potion_medium: { id: 'potion_medium', type: 'potion', name: '中血瓶', effect: { hp: 250 }, emoji: '⚗️' },
    potion_large: { id: 'potion_large', type: 'potion', name: '大血瓶', effect: { hp: 500 }, emoji: '🍷' },
    key_yellow: { id: 'key_yellow', type: 'key', name: '黄钥匙', effect: { key: 'yellow' }, emoji: '🗝️' },
    key_blue: { id: 'key_blue', type: 'key', name: '蓝钥匙', effect: { key: 'blue' }, emoji: '🗝️' },
    key_red: { id: 'key_red', type: 'key', name: '红钥匙', effect: { key: 'red' }, emoji: '🗝️' },
    gem_red: { id: 'gem_red', type: 'gem', name: '红宝石', effect: { attack: 3 }, emoji: '🔴' },
    gem_blue: { id: 'gem_blue', type: 'gem', name: '蓝宝石', effect: { defense: 3 }, emoji: '🔵' },
    gem_green: { id: 'gem_green', type: 'gem', name: '绿宝石', effect: { hp: 100, maxHp: 100 }, emoji: '🟢' },
    sword: { id: 'sword', type: 'equipment', name: '铁剑', effect: { attack: 10 }, emoji: '🗡️', slot: 'weapon' },
    shield: { id: 'shield', type: 'equipment', name: '铁盾', effect: { defense: 10 }, emoji: '🛡️', slot: 'shield' }
};

const NPCS = {
    merchant: { id: 'merchant', name: '商人', emoji: '🧙', dialog: '欢迎光临！我这里有好东西...可惜现在缺货。' },
    fairy: { id: 'fairy', name: '仙女', emoji: '🧚', dialog: '勇者，加油！魔塔顶层有魔王在等你！' },
    sage: { id: 'sage', name: '智者', emoji: '👴', dialog: '记住：有时候退一步是为了更好的前进。合理分配你的属性！' }
};

function generateFloor1() {
    const map = [];
    for (let y = 0; y < 11; y++) {
        map[y] = [];
        for (let x = 0; x < 11; x++) {
            if (x === 0 || x === 10 || y === 0 || y === 10) {
                map[y][x] = { type: 'wall' };
            } else {
                map[y][x] = { type: 'floor' };
            }
        }
    }
    map[1][5] = { type: 'stair_up' };
    map[5][1] = { type: 'door_yellow' };
    map[9][5] = { type: 'stair_down' };
    map[2][2] = { type: 'item', data: ITEMS.key_yellow };
    map[2][8] = { type: 'item', data: ITEMS.potion_small };
    map[3][5] = { type: 'monster', data: { ...MONSTERS.slime } };
    map[5][3] = { type: 'monster', data: { ...MONSTERS.slime } };
    map[5][5] = { type: 'item', data: ITEMS.gem_red };
    map[5][7] = { type: 'monster', data: { ...MONSTERS.bat } };
    map[7][2] = { type: 'item', data: ITEMS.key_yellow };
    map[7][8] = { type: 'monster', data: { ...MONSTERS.bat } };
    map[8][5] = { type: 'item', data: ITEMS.potion_small };
    return map;
}

function generateFloor2() {
    const map = [];
    for (let y = 0; y < 11; y++) {
        map[y] = [];
        for (let x = 0; x < 11; x++) {
            if (x === 0 || x === 10 || y === 0 || y === 10) {
                map[y][x] = { type: 'wall' };
            } else {
                map[y][x] = { type: 'floor' };
            }
        }
    }
    map[1][5] = { type: 'stair_up' };
    map[5][5] = { type: 'wall' };
    map[5][6] = { type: 'door_blue' };
    map[9][5] = { type: 'stair_down' };
    map[2][2] = { type: 'monster', data: { ...MONSTERS.skeleton } };
    map[2][8] = { type: 'item', data: ITEMS.key_blue };
    map[3][5] = { type: 'item', data: ITEMS.potion_medium };
    map[4][3] = { type: 'monster', data: { ...MONSTERS.bat } };
    map[4][7] = { type: 'item', data: ITEMS.gem_blue };
    map[5][2] = { type: 'item', data: ITEMS.sword };
    map[5][8] = { type: 'monster', data: { ...MONSTERS.skeleton } };
    map[6][4] = { type: 'npc', data: NPCS.fairy };
    map[7][3] = { type: 'monster', data: { ...MONSTERS.zombie } };
    map[7][7] = { type: 'item', data: ITEMS.key_yellow };
    map[8][5] = { type: 'monster', data: { ...MONSTERS.skeleton } };
    return map;
}

function generateFloor3() {
    const map = [];
    for (let y = 0; y < 11; y++) {
        map[y] = [];
        for (let x = 0; x < 11; x++) {
            if (x === 0 || x === 10 || y === 0 || y === 10) {
                map[y][x] = { type: 'wall' };
            } else {
                map[y][x] = { type: 'floor' };
            }
        }
    }
    map[1][5] = { type: 'stair_up' };
    map[3][3] = { type: 'wall' };
    map[3][7] = { type: 'wall' };
    map[7][3] = { type: 'wall' };
    map[7][7] = { type: 'wall' };
    map[5][3] = { type: 'door_red' };
    map[9][5] = { type: 'stair_down' };
    map[2][2] = { type: 'item', data: ITEMS.key_red };
    map[2][5] = { type: 'monster', data: { ...MONSTERS.goblin } };
    map[2][8] = { type: 'item', data: ITEMS.potion_medium };
    map[4][5] = { type: 'item', data: ITEMS.gem_green };
    map[5][1] = { type: 'monster', data: { ...MONSTERS.zombie } };
    map[5][5] = { type: 'npc', data: NPCS.sage };
    map[5][7] = { type: 'monster', data: { ...MONSTERS.orc } };
    map[5][9] = { type: 'item', data: ITEMS.shield };
    map[6][5] = { type: 'monster', data: { ...MONSTERS.goblin } };
    map[8][3] = { type: 'item', data: ITEMS.key_blue };
    map[8][5] = { type: 'monster', data: { ...MONSTERS.zombie } };
    map[8][7] = { type: 'item', data: ITEMS.potion_large };
    return map;
}

function generateFloor4() {
    const map = [];
    for (let y = 0; y < 11; y++) {
        map[y] = [];
        for (let x = 0; x < 11; x++) {
            if (x === 0 || x === 10 || y === 0 || y === 10) {
                map[y][x] = { type: 'wall' };
            } else {
                map[y][x] = { type: 'floor' };
            }
        }
    }
    map[1][5] = { type: 'stair_up' };
    for (let i = 2; i < 9; i++) {
        map[i][5] = { type: 'wall' };
    }
    map[3][5] = { type: 'door_yellow' };
    map[7][5] = { type: 'door_blue' };
    map[9][5] = { type: 'stair_down' };
    map[2][2] = { type: 'monster', data: { ...MONSTERS.ghost } };
    map[2][3] = { type: 'item', data: ITEMS.key_yellow };
    map[2][7] = { type: 'monster', data: { ...MONSTERS.ghost } };
    map[2][8] = { type: 'item', data: ITEMS.potion_medium };
    map[4][2] = { type: 'item', data: ITEMS.gem_red };
    map[4][3] = { type: 'monster', data: { ...MONSTERS.orc } };
    map[4][7] = { type: 'monster', data: { ...MONSTERS.demon } };
    map[4][8] = { type: 'item', data: ITEMS.gem_blue };
    map[5][2] = { type: 'npc', data: NPCS.merchant };
    map[5][8] = { type: 'item', data: ITEMS.key_blue };
    map[6][2] = { type: 'item', data: ITEMS.potion_large };
    map[6][3] = { type: 'monster', data: { ...MONSTERS.orc } };
    map[6][7] = { type: 'monster', data: { ...MONSTERS.demon } };
    map[6][8] = { type: 'item', data: ITEMS.gem_green };
    map[8][2] = { type: 'monster', data: { ...MONSTERS.ghost } };
    map[8][3] = { type: 'item', data: ITEMS.key_red };
    map[8][7] = { type: 'monster', data: { ...MONSTERS.ghost } };
    map[8][8] = { type: 'item', data: ITEMS.potion_large };
    return map;
}

function generateFloor5() {
    const map = [];
    for (let y = 0; y < 11; y++) {
        map[y] = [];
        for (let x = 0; x < 11; x++) {
            if (x === 0 || x === 10 || y === 0 || y === 10) {
                map[y][x] = { type: 'wall' };
            } else {
                map[y][x] = { type: 'floor' };
            }
        }
    }
    map[9][5] = { type: 'stair_down' };
    map[5][5] = { type: 'door_red' };
    map[2][2] = { type: 'monster', data: { ...MONSTERS.demon } };
    map[2][8] = { type: 'monster', data: { ...MONSTERS.demon } };
    map[3][5] = { type: 'item', data: ITEMS.potion_large };
    map[4][3] = { type: 'item', data: ITEMS.gem_red };
    map[4][7] = { type: 'item', data: ITEMS.gem_blue };
    map[5][3] = { type: 'monster', data: { ...MONSTERS.dragon } };
    map[5][7] = { type: 'monster', data: { ...MONSTERS.dragon } };
    map[6][4] = { type: 'item', data: ITEMS.gem_green };
    map[6][6] = { type: 'item', data: ITEMS.gem_green };
    map[7][5] = { type: 'monster', data: { ...MONSTERS.boss } };
    map[8][2] = { type: 'item', data: ITEMS.key_red };
    map[8][8] = { type: 'item', data: ITEMS.potion_large };
    return map;
}

function generateFloors() {
    return [
        null,
        generateFloor1(),
        generateFloor2(),
        generateFloor3(),
        generateFloor4(),
        generateFloor5()
    ];
}

const TILE_SIZE = 32;

const COLORS = {
    floor: '#2a2a4a',
    wall: '#1a1a2e',
    wallBorder: '#444466',
    player: '#ffd700',
    stair_up: '#4169e1',
    stair_down: '#ff6b35',
    door_yellow: '#ffd700',
    door_blue: '#4169e1',
    door_red: '#ff4444'
};

class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentScreen = 'menu';
        this.player = null;
        this.floors = null;
        this.messages = [];
        this.battleState = null;
        this.init();
    }
// 初始化游戏
    init() {
        this.checkSaveGame();// 检查是否有保存的游戏
        this.setupEventListeners();// 设置事件监听器
        this.showScreen('menu');// 显示菜单
    }
// 检查是否有保存的游戏
    checkSaveGame() {
        const save = localStorage.getItem('magicTowerSave');
        const btnContinue = document.getElementById('btn-continue');
        btnContinue.style.display = save ? 'block' : 'none';
    }
// 设置事件监听器
    setupEventListeners() {
        document.getElementById('btn-new-game').addEventListener('click', () => this.newGame());
        document.getElementById('btn-continue').addEventListener('click', () => this.loadGame());
        document.getElementById('btn-help').addEventListener('click', () => this.showHelp());
        document.getElementById('btn-close-help').addEventListener('click', () => this.hideHelp());
        document.getElementById('btn-save').addEventListener('click', () => this.saveGame());
        document.getElementById('btn-menu').addEventListener('click', () => this.showScreen('menu'));
        document.getElementById('btn-battle-attack').addEventListener('click', () => this.battleAttack());
        document.getElementById('btn-battle-flee').addEventListener('click', () => this.battleFlee());
        document.getElementById('btn-restart').addEventListener('click', () => this.newGame());
        document.getElementById('btn-to-menu').addEventListener('click', () => this.showScreen('menu'));
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        document.querySelectorAll('.touch-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleTouch(btn.dataset.dir));
        });
// 绘制食物的渐变
        const canvas = document.getElementById('game-canvas');
        canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        canvas.addEventListener('mouseleave', () => this.hideTooltip());
    }
// 处理键盘事件
    handleKeydown(e) {
        if (this.currentScreen === 'menu') return;
        if (this.currentScreen === 'battle') {
            if (e.code === 'Space' || e.code === 'Enter') {
                e.preventDefault();
                this.battleAttack();
            }
            return;
        }
        if (this.currentScreen === 'gameover') return;
        let dx = 0, dy = 0;
        switch(e.code) {
            case 'ArrowUp':
            case 'KeyW': dy = -1; break;
            case 'ArrowDown':
            case 'KeyS': dy = 1; break;
            case 'ArrowLeft':
            case 'KeyA': dx = -1; break;
            case 'ArrowRight':
            case 'KeyD': dx = 1; break;
            case 'KeyM': this.showScreen('menu'); return;
            default: return;
        }
        e.preventDefault();
        if (dx !== 0 || dy !== 0) {
            this.movePlayer(dx, dy);
        }
    }

    handleTouch(dir) {
        if (this.currentScreen !== 'game') return;
        switch(dir) {
            case 'up': this.movePlayer(0, -1); break;
            case 'down': this.movePlayer(0, 1); break;
            case 'left': this.movePlayer(-1, 0); break;
            case 'right': this.movePlayer(1, 0); break;
        }
    }

    handleMouseMove(e) {
        if (this.currentScreen !== 'game') return;
        
        const canvas = document.getElementById('game-canvas');
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        
        const tileX = Math.floor(mouseX / TILE_SIZE);
        const tileY = Math.floor(mouseY / TILE_SIZE);
        
        if (tileX >= 0 && tileX < 11 && tileY >= 0 && tileY < 11) {
            const tile = this.floors[this.player.floor][tileY][tileX];
            if (tile.type === 'monster') {
                this.showTooltip(tile.data, tileX, tileY);
            } else {
                this.hideTooltip();
            }
        } else {
            this.hideTooltip();
        }
    }

    showTooltip(monster, tileX, tileY) {
        const tooltip = document.getElementById('tooltip');
        const canvas = document.getElementById('game-canvas');
        const canvasRect = canvas.getBoundingClientRect();
        const playerAtk = this.getTotalAttack();
        const playerDef = this.getTotalDefense();
        
        const playerDamage = Math.max(1, playerAtk - monster.defense);
        const monsterDamage = Math.max(1, monster.attack - playerDef);
        
        tooltip.innerHTML = `
            <h3>${monster.emoji} ${monster.name}</h3>
            <div class="stat-row">
                <span class="stat-label">❤️ 生命</span>
                <span class="stat-value">${monster.hp}</span>
            </div>
            <div class="stat-row">
                <span class="stat-label">⚔️ 攻击</span>
                <span class="stat-value">${monster.attack}</span>
            </div>
            <div class="stat-row">
                <span class="stat-label">🛡️ 防御</span>
                <span class="stat-value">${monster.defense}</span>
            </div>
            <div class="reward-section">
                <div class="stat-row">
                    <span class="stat-label">💰 金币</span>
                    <span class="stat-value">${monster.gold}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">⭐ 经验</span>
                    <span class="stat-value">${monster.exp}</span>
                </div>
            </div>
            <div class="damage-info">
                <div>你造成伤害: <span class="damage-value">${playerDamage}</span></div>
                <div>怪物造成伤害: <span class="damage-value">${monsterDamage}</span></div>
            </div>
        `;
        
        // 计算相对于 map-area 的位置，让 tooltip 居中对齐
        const canvasWidth = 352;
        const tooltipWidth = 352;
        
        // 让 tooltip 居中显示在地图下方
        const pixelX = (canvasWidth - tooltipWidth) / 2;
        
        // 根据怪物位置决定显示在上方还是下方
        let pixelY;
        if (tileY >= 6) {
            // 下半部分怪物显示在上方
            pixelY = tileY * TILE_SIZE - 10;
            tooltip.style.top = `${pixelY}px`;
            tooltip.style.transform = 'translateY(-100%)';
        } else {
            // 上半部分怪物显示在下方
            pixelY = (tileY + 1) * TILE_SIZE + 10;
            tooltip.style.top = `${pixelY}px`;
            tooltip.style.transform = 'translateY(0)';
        }
        
        tooltip.style.left = `${pixelX}px`;
        tooltip.style.display = 'block';
    }

    hideTooltip() {
        const tooltip = document.getElementById('tooltip');
        tooltip.style.display = 'none';
    }

    newGame() {
        this.player = {
            x: 5,
            y: 9,
            floor: 1,
            hp: 1000,
            maxHp: 1000,
            attack: 10,
            defense: 10,
            gold: 0,
            exp: 0,
            level: 1,
            keys: { yellow: 0, blue: 0, red: 0 },
            equipment: { weapon: null, shield: null },
            inventory: []
        };
        this.floors = generateFloors();
        this.messages = [];
        this.addMessage('欢迎来到魔塔！');
        this.addMessage('使用方向键移动。');
        this.showScreen('game');
        this.render();
        this.updateUI();
    }

    showScreen(screen) {
        ['menu', 'game', 'battle', 'gameover'].forEach(s => {
            document.getElementById(`${s}-screen`).style.display = s === screen ? 'block' : 'none';
        });
        this.currentScreen = screen;
        if (screen === 'menu') {
            this.checkSaveGame();
        }
    }

    showHelp() {
        document.getElementById('help-panel').style.display = 'block';
    }

    hideHelp() {
        document.getElementById('help-panel').style.display = 'none';
    }

    movePlayer(dx, dy) {
        const newX = this.player.x + dx;
        const newY = this.player.y + dy;
        if (newX < 0 || newX >= 11 || newY < 0 || newY >= 11) return;
        const tile = this.floors[this.player.floor][newY][newX];
        switch(tile.type) {
            case 'wall':
                return;
            case 'floor':
                this.player.x = newX;
                this.player.y = newY;
                break;
            case 'stair_up':
                if (this.player.floor < 5) {
                    this.player.floor++;
                    this.player.x = 5;
                    this.player.y = 9;
                    this.addMessage(`你来到了第 ${this.player.floor} 层！`);
                }
                break;
            case 'stair_down':
                if (this.player.floor > 1) {
                    this.player.floor--;
                    this.player.x = 5;
                    this.player.y = 1;
                    this.addMessage(`你回到了第 ${this.player.floor} 层。`);
                }
                break;
            case 'door_yellow':
                if (this.player.keys.yellow > 0) {
                    this.player.keys.yellow--;
                    this.floors[this.player.floor][newY][newX] = { type: 'floor' };
                    this.player.x = newX;
                    this.player.y = newY;
                    this.addMessage('黄门已打开！');
                } else {
                    this.addMessage('需要黄钥匙！');
                }
                break;
            case 'door_blue':
                if (this.player.keys.blue > 0) {
                    this.player.keys.blue--;
                    this.floors[this.player.floor][newY][newX] = { type: 'floor' };
                    this.player.x = newX;
                    this.player.y = newY;
                    this.addMessage('蓝门已打开！');
                } else {
                    this.addMessage('需要蓝钥匙！');
                }
                break;
            case 'door_red':
                if (this.player.keys.red > 0) {
                    this.player.keys.red--;
                    this.floors[this.player.floor][newY][newX] = { type: 'floor' };
                    this.player.x = newX;
                    this.player.y = newY;
                    this.addMessage('红门已打开！');
                } else {
                    this.addMessage('需要红钥匙！');
                }
                break;
            case 'item':
                this.collectItem(tile.data);
                this.floors[this.player.floor][newY][newX] = { type: 'floor' };
                this.player.x = newX;
                this.player.y = newY;
                break;
            case 'monster':
                this.startBattle(tile.data, newX, newY);
                return;
            case 'npc':
                this.addMessage(`${tile.data.name}：${tile.data.dialog}`);
                break;
        }
        this.render();
        this.updateUI();
    }

    collectItem(item) {
        this.addMessage(`获得了 ${item.emoji} ${item.name}！`);
        switch(item.type) {
            case 'potion':
                if (item.effect.hp) {
                    this.player.hp = Math.min(this.player.maxHp, this.player.hp + item.effect.hp);
                }
                break;
            case 'key':
                this.player.keys[item.effect.key]++;
                break;
            case 'gem':
                if (item.effect.hp) this.player.hp += item.effect.hp;
                if (item.effect.maxHp) this.player.maxHp += item.effect.maxHp;
                if (item.effect.attack) this.player.attack += item.effect.attack;
                if (item.effect.defense) this.player.defense += item.effect.defense;
                break;
            case 'equipment':
                if (item.slot === 'weapon' && !this.player.equipment.weapon) {
                    this.player.equipment.weapon = item;
                    this.player.attack += item.effect.attack;
                } else if (item.slot === 'shield' && !this.player.equipment.shield) {
                    this.player.equipment.shield = item;
                    this.player.defense += item.effect.defense;
                }
                break;
        }
    }

    startBattle(monster, tileX, tileY) {
        this.battleState = {
            monster: { ...monster },
            tileX: tileX,
            tileY: tileY,
            log: []
        };
        document.getElementById('battle-enemy-sprite').textContent = monster.emoji;
        document.getElementById('battle-enemy-name').textContent = monster.name;
        this.updateBattleUI();
        this.addBattleLog(`遭遇了 ${monster.emoji} ${monster.name}！`);
        this.showScreen('battle');
    }

    updateBattleUI() {
        document.getElementById('battle-player-hp').textContent = this.player.hp;
        document.getElementById('battle-player-atk').textContent = this.getTotalAttack();
        document.getElementById('battle-player-def').textContent = this.getTotalDefense();
        document.getElementById('battle-enemy-hp').textContent = this.battleState.monster.hp;
        document.getElementById('battle-enemy-atk').textContent = this.battleState.monster.attack;
        document.getElementById('battle-enemy-def').textContent = this.battleState.monster.defense;
    }

    addBattleLog(text) {
        this.battleState.log.push(text);
        const logEl = document.getElementById('battle-log');
        logEl.innerHTML += `<p>${text}</p>`;
        logEl.scrollTop = logEl.scrollHeight;
    }

    getTotalAttack() {
        let atk = this.player.attack;
        return atk;
    }

    getTotalDefense() {
        let def = this.player.defense;
        return def;
    }

    battleAttack() {
        const playerAtk = this.getTotalAttack();
        const playerDef = this.getTotalDefense();
        const monster = this.battleState.monster;
        const playerDamage = Math.max(1, playerAtk - monster.defense);
        monster.hp -= playerDamage;
        this.addBattleLog(`你对 ${monster.name} 造成了 ${playerDamage} 点伤害！`);
        if (monster.hp <= 0) {
            this.battleVictory();
            return;
        }
        const monsterDamage = Math.max(1, monster.attack - playerDef);
        this.player.hp -= monsterDamage;
        this.addBattleLog(`${monster.name} 对你造成了 ${monsterDamage} 点伤害！`);
        this.updateBattleUI();
        if (this.player.hp <= 0) {
            this.battleDefeat();
        }
    }

    battleFlee() {
        this.addBattleLog('你逃跑了！');
        this.addMessage('你逃离了战斗。');
        this.showScreen('game');
        this.render();
        this.updateUI();
    }

    battleVictory() {
        const monster = this.battleState.monster;
        this.addBattleLog(`击败了 ${monster.emoji} ${monster.name}！`);
        this.addBattleLog(`获得 ${monster.exp} 经验和 ${monster.gold} 金币！`);
        this.player.exp += monster.exp;
        this.player.gold += monster.gold;
        this.floors[this.player.floor][this.battleState.tileY][this.battleState.tileX] = { type: 'floor' };
        this.player.x = this.battleState.tileX;
        this.player.y = this.battleState.tileY;
        this.checkLevelUp();
        if (this.player.floor === 5 && monster.id === 'boss') {
            setTimeout(() => this.gameWin(), 1500);
            return;
        }
        setTimeout(() => {
            this.addMessage(`击败了 ${monster.name}！`);
            this.showScreen('game');
            this.render();
            this.updateUI();
        }, 1000);
    }

    battleDefeat() {
        setTimeout(() => this.gameOver(), 1000);
    }

    checkLevelUp() {
        const expNeeded = this.player.level * 100;
        if (this.player.exp >= expNeeded) {
            this.player.exp -= expNeeded;
            this.player.level++;
            this.player.maxHp += 100;
            this.player.hp = this.player.maxHp;
            this.player.attack += 5;
            this.player.defense += 3;
            this.addMessage(`🎉 升级了！当前等级：${this.player.level}`);
        }
    }

    gameWin() {
        document.getElementById('gameover-title').textContent = '🎉 恭喜通关！🎉';
        document.getElementById('gameover-title').style.color = '#ffd700';
        document.getElementById('gameover-message').textContent = '勇者成功击败了魔王，魔塔恢复了和平！';
        this.showScreen('gameover');
    }

    gameOver() {
        document.getElementById('gameover-title').textContent = '游戏结束';
        document.getElementById('gameover-title').style.color = '#ff4444';
        document.getElementById('gameover-message').textContent = '勇者倒下了...';
        this.showScreen('gameover');
    }

    saveGame() {
        const saveData = {
            player: this.player,
            floors: this.floors,
            messages: this.messages
        };
        localStorage.setItem('magicTowerSave', JSON.stringify(saveData));
        this.addMessage('游戏已保存！');
        this.checkSaveGame();
    }

    loadGame() {
        const saveData = localStorage.getItem('magicTowerSave');
        if (saveData) {
            const data = JSON.parse(saveData);
            this.player = data.player;
            this.floors = data.floors;
            this.messages = data.messages || [];
            this.addMessage('存档已读取！');
            this.showScreen('game');
            this.render();
            this.updateUI();
        }
    }

    addMessage(text) {
        this.messages.push(text);
        if (this.messages.length > 50) {
            this.messages.shift();
        }
        this.updateMessageLog();
    }

    updateMessageLog() {
        const logEl = document.getElementById('message-log');
        logEl.innerHTML = this.messages.map(m => `<p>${m}</p>`).join('');
        logEl.scrollTop = logEl.scrollHeight;
    }

    updateUI() {
        document.getElementById('stat-hp').textContent = this.player.hp;
        document.getElementById('stat-attack').textContent = this.getTotalAttack();
        document.getElementById('stat-defense').textContent = this.getTotalDefense();
        document.getElementById('stat-gold').textContent = this.player.gold;
        document.getElementById('stat-exp').textContent = this.player.exp;
        document.getElementById('stat-level').textContent = this.player.level;
        document.getElementById('stat-floor').textContent = this.player.floor;
        document.getElementById('key-yellow').textContent = this.player.keys.yellow;
        document.getElementById('key-blue').textContent = this.player.keys.blue;
        document.getElementById('key-red').textContent = this.player.keys.red;
    }

    render() {
        const ctx = this.ctx;
        const floor = this.floors[this.player.floor];
        ctx.fillStyle = COLORS.floor;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        for (let y = 0; y < 11; y++) {
            for (let x = 0; x < 11; x++) {
                this.renderTile(x, y, floor[y][x]);
            }
        }
        this.renderPlayer();
    }

    renderTile(x, y, tile) {
        const ctx = this.ctx;
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;
        ctx.fillStyle = COLORS.floor;
        ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
        switch(tile.type) {
            case 'wall':
                ctx.fillStyle = COLORS.wall;
                ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
                ctx.strokeStyle = COLORS.wallBorder;
                ctx.lineWidth = 2;
                ctx.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                break;
            case 'stair_up':
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('⬆️', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'stair_down':
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('⬇️', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'door_yellow':
                ctx.fillStyle = COLORS.door_yellow;
                ctx.fillRect(px + 4, py + 2, TILE_SIZE - 8, TILE_SIZE - 4);
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('🚪', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'door_blue':
                ctx.fillStyle = COLORS.door_blue;
                ctx.fillRect(px + 4, py + 2, TILE_SIZE - 8, TILE_SIZE - 4);
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('🚪', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'door_red':
                ctx.fillStyle = COLORS.door_red;
                ctx.fillRect(px + 4, py + 2, TILE_SIZE - 8, TILE_SIZE - 4);
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('🚪', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'item':
                ctx.font = '22px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tile.data.emoji, px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'monster':
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tile.data.emoji, px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
            case 'npc':
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tile.data.emoji, px + TILE_SIZE / 2, py + TILE_SIZE / 2);
                break;
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);
    }

    renderPlayer() {
        const ctx = this.ctx;
        const px = this.player.x * TILE_SIZE;
        const py = this.player.y * TILE_SIZE;
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧙', px + TILE_SIZE / 2, py + TILE_SIZE / 2);
    }
}

const game = new Game();
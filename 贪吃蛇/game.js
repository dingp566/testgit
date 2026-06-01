// 贪吃蛇游戏主类
class SnakeGame {
    // 构造函数，初始化游戏
    constructor() {
        // 获取游戏画布元素
        this.canvas = document.getElementById('gameCanvas');
        // 获取画布的 2D 绘图上下文
        this.ctx = this.canvas.getContext('2d');
        // 每个网格的大小（像素）
        this.gridSize = 20;
        // 网格数量（横向和纵向的格子数）
        this.tileCount = 20;
        
        // 设置画布宽度
        this.canvas.width = this.gridSize * this.tileCount;
        // 设置画布高度
        this.canvas.height = this.gridSize * this.tileCount;
        
        // 获取分数显示元素
        this.scoreElement = document.getElementById('score');
        // 获取最高分显示元素
        this.highScoreElement = document.getElementById('highScore');
        // 获取游戏覆盖层元素
        this.overlay = document.getElementById('gameOverlay');
        // 获取覆盖层标题元素
        this.overlayTitle = document.getElementById('overlayTitle');
        // 获取覆盖层文本元素
        this.overlayText = document.getElementById('overlayText');
        // 获取开始按钮元素
        this.startBtn = document.getElementById('startBtn');
        // 获取暂停按钮元素
        this.pauseBtn = document.getElementById('pauseBtn');
        // 获取重新开始按钮元素
        this.restartBtn = document.getElementById('restartBtn');
        
        // 游戏状态：idle（闲置）、playing（游戏中）、paused（暂停）、gameover（游戏结束）
        this.gameState = 'idle';
        // 当前分数
        this.score = 0;
        // 最高分，从本地存储中读取，如果没有则为 0
        this.highScore = parseInt(localStorage.getItem('snakeHighScore')) || 0;
        // 蛇的移动速度（毫秒）
        this.speed = 150;
        // 上次移动的时间戳
        this.lastMoveTime = 0;
        
        // 蛇的身体数组，每个元素是一个坐标对象
        this.snake = [];
        // 当前移动方向
        this.direction = { x: 1, y: 0 };
        // 下一步移动方向（用于防止快速按键导致蛇自身碰撞）
        this.nextDirection = { x: 1, y: 0 };
        // 食物的坐标
        this.food = { x: 0, y: 0 };
        
        // 初始化游戏
        this.init();
    }
    
    // 初始化游戏
    init() {
        // 显示最高分
        this.highScoreElement.textContent = this.highScore;
        // 绑定事件监听器
        this.bindEvents();
        // 开始游戏循环
        this.gameLoop();
    }
    
    // 绑定所有事件监听器
    bindEvents() {
        // 监听键盘按键事件
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // 监听开始按钮点击事件
        this.startBtn.addEventListener('click', () => this.start());
        // 监听暂停按钮点击事件
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        // 监听重新开始按钮点击事件
        this.restartBtn.addEventListener('click', () => this.restart());
        
        // 监听方向按钮点击事件
        document.getElementById('upBtn').addEventListener('click', () => this.setDirection(0, -1));
        document.getElementById('downBtn').addEventListener('click', () => this.setDirection(0, 1));
        document.getElementById('leftBtn').addEventListener('click', () => this.setDirection(-1, 0));
        document.getElementById('rightBtn').addEventListener('click', () => this.setDirection(1, 0));
    }
    
    // 处理键盘按键事件
    handleKeyDown(e) {
        // 如果按下的是空格键
        if (e.code === 'Space') {
            e.preventDefault();
            // 如果游戏处于闲置或游戏结束状态，则开始游戏
            if (this.gameState === 'idle' || this.gameState === 'gameover') {
                this.start();
            } 
            // 如果游戏正在进行，则切换暂停状态
            else if (this.gameState === 'playing') {
                this.togglePause();
            }
            return;
        }
        
        // 如果游戏不在游戏中状态，则不处理方向键
        if (this.gameState !== 'playing') return;
        
        // 根据按键设置方向
        switch(e.code) {
            // 上方向键或 W 键
            case 'ArrowUp':
            case 'KeyW':
                e.preventDefault();
                this.setDirection(0, -1);
                break;
            // 下方向键或 S 键
            case 'ArrowDown':
            case 'KeyS':
                e.preventDefault();
                this.setDirection(0, 1);
                break;
            // 左方向键或 A 键
            case 'ArrowLeft':
            case 'KeyA':
                e.preventDefault();
                this.setDirection(-1, 0);
                break;
            // 右方向键或 D 键
            case 'ArrowRight':
            case 'KeyD':
                e.preventDefault();
                this.setDirection(1, 0);
                break;
        }
    }
    
    // 设置蛇的移动方向
    setDirection(x, y) {
        // 如果游戏不在进行中，则不处理
        if (this.gameState !== 'playing') return;
        
        // 防止蛇直接掉头（例如向右时不能直接向左）
        if (this.direction.x === -x && this.direction.y === -y) return;
        // 如果方向相同，则不处理
        if (this.direction.x === x && this.direction.y === y) return;
        
        // 设置下一步的移动方向
        this.nextDirection = { x, y };
    }
    
    // 开始游戏
    start() {
        // 重置游戏状态
        this.reset();
        // 设置游戏状态为进行中
        this.gameState = 'playing';
        // 隐藏覆盖层
        this.hideOverlay();
    }
    
    // 重置游戏
    reset() {
        // 重置分数为 0
        this.score = 0;
        // 重置速度
        this.speed = 150;
        // 重置初始方向为向右
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        
        // 初始化蛇的身体，有 3 节
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        
        // 生成第一个食物
        this.generateFood();
        // 更新分数显示
        this.updateScore();
    }
    
    // 切换暂停状态
    togglePause() {
        // 如果游戏正在进行，则暂停
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            this.showOverlay('游戏暂停', '按 空格键 或点击继续');
            this.startBtn.textContent = '继续游戏';
        } 
        // 如果游戏已暂停，则继续
        else if (this.gameState === 'paused') {
            this.gameState = 'playing';
            this.hideOverlay();
        }
    }
    
    // 重新开始游戏
    restart() {
        this.start();
    }
    
    // 游戏结束
    gameOver() {
        // 设置游戏状态为结束
        this.gameState = 'gameover';
        // 显示游戏结束覆盖层
        this.showOverlay('游戏结束', `最终得分: ${this.score}`, '再来一局');
    }
    
    // 显示覆盖层
    showOverlay(title, text, btnText = '开始游戏') {
        // 设置覆盖层标题
        this.overlayTitle.textContent = title;
        // 设置覆盖层文本
        this.overlayText.textContent = text;
        // 设置按钮文字
        this.startBtn.textContent = btnText;
        // 显示覆盖层
        this.overlay.classList.remove('hidden');
    }
    
    // 隐藏覆盖层
    hideOverlay() {
        // 隐藏覆盖层
        this.overlay.classList.add('hidden');
    }
    
    // 生成食物
    generateFood() {
        let newFood;
        // 循环生成直到食物不在蛇身上
        do {
            // 随机生成食物坐标
            newFood = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        
        // 设置食物坐标
        this.food = newFood;
    }
    
    // 更新游戏状态
    update(timestamp) {
        // 如果游戏不在进行中，则不更新
        if (this.gameState !== 'playing') return;
        
        // 判断是否到了移动时间
        if (timestamp - this.lastMoveTime >= this.speed) {
            // 更新上次移动时间
            this.lastMoveTime = timestamp;
            // 移动蛇
            this.move();
        }
    }
    
    // 移动蛇
    move() {
        // 更新当前方向为下一步方向
        this.direction = { ...this.nextDirection };
        
        // 计算新的蛇头位置
        const head = {
            x: this.snake[0].x + this.direction.x,
            y: this.snake[0].y + this.direction.y
        };
        
        // 检查是否碰撞
        if (this.checkCollision(head)) {
            // 如果碰撞则游戏结束
            this.gameOver();
            return;
        }
        
        // 将新的蛇头添加到蛇身前面
        this.snake.unshift(head);
        
        // 检查是否吃到食物
        if (head.x === this.food.x && head.y === this.food.y) {
            // 吃到食物，处理食物
            this.eatFood();
        } else {
            // 没吃到食物，移除蛇尾
            this.snake.pop();
        }
    }
    
    // 检查碰撞
    checkCollision(head) {
        // 检查是否撞墙
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            return true;
        }
        
        // 检查是否撞到自己
        for (let i = 0; i < this.snake.length; i++) {
            if (this.snake[i].x === head.x && this.snake[i].y === head.y) {
                return true;
            }
        }
        
        // 没有碰撞
        return false;
    }
    
    // 吃到食物
    eatFood() {
        // 增加分数
        this.score += 10;
        // 更新分数显示
        this.updateScore();
        // 生成新的食物
        this.generateFood();
        
        // 随着分数增加，逐渐加快游戏速度
        if (this.speed > 50) {
            this.speed -= 2;
        }
    }
    
    // 更新分数显示
    updateScore() {
        // 更新当前分数显示
        this.scoreElement.textContent = this.score;
        
        // 如果当前分数超过最高分，则更新最高分
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.highScoreElement.textContent = this.highScore;
            // 保存最高分到本地存储
            localStorage.setItem('snakeHighScore', this.highScore);
        }
    }
    
    // 绘制游戏画面
    draw() {
        // 清空画布
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制网格线
        this.ctx.strokeStyle = '#2a2a4a';
        this.ctx.lineWidth = 0.5;
        for (let i = 0; i <= this.tileCount; i++) {
            // 绘制垂直线
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.gridSize, 0);
            this.ctx.lineTo(i * this.gridSize, this.canvas.height);
            this.ctx.stroke();
            
            // 绘制水平线
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.gridSize);
            this.ctx.lineTo(this.canvas.width, i * this.gridSize);
            this.ctx.stroke();
        }
        
        // 绘制食物
        this.drawFood();
        // 绘制蛇
        this.drawSnake();
    }
    
    // 绘制蛇
    drawSnake() {
        // 遍历蛇的每一节
        this.snake.forEach((segment, index) => {
            // 计算当前节的坐标
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            // 蛇节的内边距
            const padding = 2;
            
            // 如果是蛇头
            if (index === 0) {
                // 蛇头颜色
                this.ctx.fillStyle = '#00ff88';
                // 蛇头发光效果
                this.ctx.shadowColor = '#00ff88';
                this.ctx.shadowBlur = 10;
            } else {
                // 蛇身颜色渐变
                const alpha = 1 - (index / this.snake.length) * 0.5;
                this.ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
                this.ctx.shadowBlur = 0;
            }
            
            // 绘制圆角矩形蛇节
            this.ctx.beginPath();
            this.ctx.roundRect(
                x + padding,
                y + padding,
                this.gridSize - padding * 2,
                this.gridSize - padding * 2,
                6
            );
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });
    }
    
    // 绘制食物
    drawFood() {
        // 计算食物中心坐标
        const x = this.food.x * this.gridSize + this.gridSize / 2;
        const y = this.food.y * this.gridSize + this.gridSize / 2;
        // 食物半径
        const radius = this.gridSize / 2 - 3;
        
        // 绘制食物的光晕
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, radius * 1.5);
        gradient.addColorStop(0, 'rgba(255, 87, 87, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 87, 87, 0)');
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius * 1.5, 0, Math.PI * 2);
        this.ctx.fill();
        
        // 绘制食物本体
        this.ctx.fillStyle = '#ff5757';
        this.ctx.shadowColor = '#ff5757';
        this.ctx.shadowBlur = 15;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
    }
    
    // 游戏主循环
    gameLoop(timestamp = 0) {
        // 更新游戏状态
        this.update(timestamp);
        // 绘制游戏画面
        this.draw();
        // 请求下一帧
        requestAnimationFrame((t) => this.gameLoop(t));
    }
}

// 创建游戏实例
const game = new SnakeGame();

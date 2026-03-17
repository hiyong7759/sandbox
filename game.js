// =============================================
// Digital Garden - 사이버펑크 정원
// =============================================

// --- Plant Species Database ---
const PLANT_DB = [
    // Common
    { id: 'dandelion', name: '민들레', rarity: 'common', emoji: '🌼',
      glowColor: '#00ffaa', coreColor: '#00cc88', circuitColor: '#00aa66',
      conditions: { sunlight: [30,80], moisture: [20,70], temperature: [10,35], nutrients: [10,60] },
      description: '어디서나 자라는 기본 디지털 식물', growthRate: 1.2, maxSize: 0.8 },
    { id: 'clover', name: '클로버', rarity: 'common', emoji: '☘️',
      glowColor: '#44ffbb', coreColor: '#22dd99', circuitColor: '#11bb77',
      conditions: { sunlight: [20,60], moisture: [30,70], temperature: [10,30], nutrients: [20,50] },
      description: '데이터 행운의 상징', growthRate: 1.5, maxSize: 0.5 },
    { id: 'daisy', name: '데이지', rarity: 'common', emoji: '🌸',
      glowColor: '#ff88cc', coreColor: '#ff66aa', circuitColor: '#cc4488',
      conditions: { sunlight: [40,80], moisture: [30,60], temperature: [15,30], nutrients: [20,50] },
      description: '핑크빛 회로를 가진 꽃', growthRate: 1.0, maxSize: 0.9 },
    { id: 'grass', name: '잔디', rarity: 'common', emoji: '🌿',
      glowColor: '#33ff66', coreColor: '#22cc55', circuitColor: '#119933',
      conditions: { sunlight: [20,90], moisture: [20,80], temperature: [5,35], nutrients: [10,70] },
      description: '기본 디지털 초목', growthRate: 2.0, maxSize: 0.4 },

    // Uncommon
    { id: 'sunflower', name: '해바라기', rarity: 'uncommon', emoji: '🌻',
      glowColor: '#ffcc00', coreColor: '#ffaa00', circuitColor: '#cc8800',
      conditions: { sunlight: [60,95], moisture: [30,60], temperature: [20,35], nutrients: [40,70] },
      description: '강렬한 에너지를 방출하는 대형 식물', growthRate: 0.8, maxSize: 1.4 },
    { id: 'tulip', name: '튤립', rarity: 'uncommon', emoji: '🌷',
      glowColor: '#ff4466', coreColor: '#dd2244', circuitColor: '#bb1133',
      conditions: { sunlight: [40,70], moisture: [40,65], temperature: [12,25], nutrients: [40,65] },
      description: '정제된 형태의 디지털 꽃', growthRate: 0.7, maxSize: 1.0 },
    { id: 'mushroom', name: '버섯', rarity: 'uncommon', emoji: '🍄',
      glowColor: '#bb88ff', coreColor: '#9966dd', circuitColor: '#7744bb',
      conditions: { sunlight: [5,30], moisture: [60,95], temperature: [15,28], nutrients: [30,70] },
      description: '어둠 속에서 보라빛으로 빛나는 균류', growthRate: 1.3, maxSize: 0.7 },
    { id: 'fern', name: '고사리', rarity: 'uncommon', emoji: '🌿',
      glowColor: '#00ff88', coreColor: '#00dd66', circuitColor: '#00aa44',
      conditions: { sunlight: [10,40], moisture: [50,85], temperature: [15,30], nutrients: [30,60] },
      description: '프랙탈 패턴의 디지털 잎', growthRate: 0.9, maxSize: 1.0 },
    { id: 'lavender', name: '라벤더', rarity: 'uncommon', emoji: '💜',
      glowColor: '#cc66ff', coreColor: '#aa44dd', circuitColor: '#8822bb',
      conditions: { sunlight: [50,85], moisture: [15,40], temperature: [18,32], nutrients: [20,45] },
      description: '보라빛 전파를 발산하는 허브', growthRate: 0.8, maxSize: 0.9 },
    { id: 'cactus', name: '선인장', rarity: 'uncommon', emoji: '🌵',
      glowColor: '#00ffcc', coreColor: '#00ddaa', circuitColor: '#00bb88',
      conditions: { sunlight: [70,100], moisture: [0,25], temperature: [25,45], nutrients: [5,30] },
      description: '건조 환경에 최적화된 저전력 식물', growthRate: 0.4, maxSize: 1.2 },

    // Rare
    { id: 'orchid', name: '난초', rarity: 'rare', emoji: '🌺',
      glowColor: '#ff66ff', coreColor: '#dd44dd', circuitColor: '#bb22bb',
      conditions: { sunlight: [30,55], moisture: [50,75], temperature: [18,28], nutrients: [40,65] },
      description: '복잡한 회로 패턴의 고급 식물', growthRate: 0.5, maxSize: 1.1 },
    { id: 'rose', name: '장미', rarity: 'rare', emoji: '🌹',
      glowColor: '#ff0066', coreColor: '#dd0044', circuitColor: '#bb0033',
      conditions: { sunlight: [45,75], moisture: [40,65], temperature: [15,28], nutrients: [50,75] },
      description: '위험하고 아름다운 전기 가시', growthRate: 0.6, maxSize: 1.2 },
    { id: 'bamboo', name: '대나무', rarity: 'rare', emoji: '🎋',
      glowColor: '#66ffaa', coreColor: '#44dd88', circuitColor: '#22bb66',
      conditions: { sunlight: [40,70], moisture: [55,80], temperature: [18,32], nutrients: [45,70] },
      description: '수직으로 데이터를 전송하는 구조체', growthRate: 1.8, maxSize: 1.6 },
    { id: 'bonsai', name: '분재', rarity: 'rare', emoji: '🌳',
      glowColor: '#88ffcc', coreColor: '#66ddaa', circuitColor: '#44bb88',
      conditions: { sunlight: [35,60], moisture: [35,55], temperature: [15,25], nutrients: [35,55] },
      description: '압축된 디지털 생태계', growthRate: 0.2, maxSize: 1.3 },

    // Epic
    { id: 'venus', name: '파리지옥', rarity: 'epic', emoji: '🪴',
      glowColor: '#ff4400', coreColor: '#dd3300', circuitColor: '#00ff44',
      conditions: { sunlight: [50,75], moisture: [65,90], temperature: [20,30], nutrients: [10,30] },
      description: '공격형 바이러스 탐지 식물', growthRate: 0.4, maxSize: 1.0 },
    { id: 'cherry_blossom', name: '벚꽃', rarity: 'epic', emoji: '🌸',
      glowColor: '#ffaacc', coreColor: '#ff88aa', circuitColor: '#dd6688',
      conditions: { sunlight: [45,70], moisture: [40,60], temperature: [10,20], nutrients: [40,60] },
      description: '분해되며 파티클을 흩뿌리는 꽃', growthRate: 0.3, maxSize: 1.8 },
    { id: 'lotus', name: '연꽃', rarity: 'epic', emoji: '🪷',
      glowColor: '#ff88ff', coreColor: '#dd66dd', circuitColor: '#00aaff',
      conditions: { sunlight: [50,75], moisture: [80,100], temperature: [22,35], nutrients: [30,55] },
      description: '수중 데이터에서 피어나는 정화 식물', growthRate: 0.5, maxSize: 1.3 },
    { id: 'wisteria', name: '등나무', rarity: 'epic', emoji: '💜',
      glowColor: '#aa44ff', coreColor: '#8822dd', circuitColor: '#6600bb',
      conditions: { sunlight: [40,65], moisture: [45,70], temperature: [15,28], nutrients: [45,65] },
      description: '하늘에서 쏟아지는 보라빛 데이터 스트림', growthRate: 0.4, maxSize: 1.7 },

    // Legendary
    { id: 'world_tree', name: '세계수', rarity: 'legendary', emoji: '🌳',
      glowColor: '#ffdd00', coreColor: '#ffcc00', circuitColor: '#00ffdd',
      conditions: { sunlight: [45,55], moisture: [45,55], temperature: [20,25], nutrients: [45,55] },
      description: '완벽한 균형에서 생성되는 마스터 노드', growthRate: 0.1, maxSize: 2.5 },
    { id: 'crystal_flower', name: '수정꽃', rarity: 'legendary', emoji: '💎',
      glowColor: '#aaeeff', coreColor: '#88ccff', circuitColor: '#66aadd',
      conditions: { sunlight: [80,100], moisture: [0,15], temperature: [0,10], nutrients: [60,80] },
      description: '극한 환경에서 결정화된 데이터 구조체', growthRate: 0.05, maxSize: 1.5 },
    { id: 'moonflower', name: '달빛꽃', rarity: 'legendary', emoji: '🌙',
      glowColor: '#eeeeff', coreColor: '#ccccff', circuitColor: '#aaaadd',
      conditions: { sunlight: [0,10], moisture: [40,60], temperature: [5,15], nutrients: [50,70] },
      description: '다크넷에서만 발견되는 전설의 꽃', growthRate: 0.08, maxSize: 1.4 },
    { id: 'rainbow_bloom', name: '무지개꽃', rarity: 'legendary', emoji: '🌈',
      glowColor: '#ffffff', coreColor: '#ffaaff', circuitColor: '#aaffaa',
      conditions: { sunlight: [48,52], moisture: [70,80], temperature: [20,25], nutrients: [48,52] },
      description: '모든 주파수를 동시에 방출하는 기적', growthRate: 0.06, maxSize: 1.6 },
    { id: 'ghost_orchid', name: '유령란', rarity: 'legendary', emoji: '👻',
      glowColor: '#ffffff', coreColor: '#eeeeff', circuitColor: '#ccccee',
      conditions: { sunlight: [5,15], moisture: [70,90], temperature: [18,24], nutrients: [55,75] },
      description: '존재와 비존재 사이를 떠도는 유령 데이터', growthRate: 0.07, maxSize: 1.2 },
];

const RARITY_COLORS = {
    common: '#556677',
    uncommon: '#00cc66',
    rare: '#0088ff',
    epic: '#aa44ff',
    legendary: '#ffaa00'
};

const RARITY_NAMES = {
    common: 'COMMON',
    uncommon: 'UNCOMMON',
    rare: 'RARE',
    epic: 'EPIC',
    legendary: 'LEGENDARY'
};

// --- Agent Personalities ---
const AGENTS = {
    careful: {
        name: '꼼꼼이',
        emoji: '🌿',
        color: 'rgba(0,229,255,0.15)',
        desc: 'CAREFUL GARDENER v1.0',
        personality: {
            greetings: [
                '시스템 온라인. 정원 스캔 완료. 모든 노드 정상 가동 중.',
                '정원 상태를 정밀 분석했어요. 보고드릴게요.',
            ],
            style: 'careful',
            actionDelay: 0.8,
            discoveryBonus: 1.3,
            experimentRisk: 0.1,
            mistakeRate: 0.05,
        }
    },
    bold: {
        name: '대담이',
        emoji: '🔥',
        color: 'rgba(255,68,102,0.15)',
        desc: 'BOLD GARDENER v2.0',
        personality: {
            greetings: [
                '오! 오버클럭 준비 완료! 오늘은 뭘 해킹해볼까요?!',
                '새로운 실험 프로토콜 대기 중! 시작합시다!',
            ],
            style: 'bold',
            actionDelay: 0.4,
            discoveryBonus: 0.8,
            experimentRisk: 0.5,
            mistakeRate: 0.2,
        }
    },
    lazy: {
        name: '느긋이',
        emoji: '😴',
        color: 'rgba(170,136,255,0.15)',
        desc: 'LAZY GARDENER v0.5',
        personality: {
            greetings: [
                '음... 슬립 모드에서 복귀... 정원은 대충 괜찮아 보여요...',
                '하아... 저전력 모드 가동 중... 뭐 시키실 거예요...?',
            ],
            style: 'lazy',
            actionDelay: 1.5,
            discoveryBonus: 1.0,
            experimentRisk: 0.05,
            mistakeRate: 0.3,
        }
    }
};

// --- Particle System ---
const particles = [];
const MAX_PARTICLES = 150;

function spawnParticle(x, y, type, color) {
    if (particles.length >= MAX_PARTICLES) return;
    particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -Math.random() * 1.2 - 0.3,
        life: 1,
        decay: 0.003 + Math.random() * 0.005,
        size: 1 + Math.random() * 3,
        color: color || '#00e5ff',
        type: type || 'dot', // dot, leaf, spark
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.05,
    });
}

function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += (p.type === 'leaf' ? 0.003 : -0.005);
        p.vx += (Math.random() - 0.5) * 0.05;
        p.life -= p.decay;
        p.angle += p.spin;
        if (p.life <= 0) particles.splice(i, 1);
    }
}

function drawParticles(ctx) {
    for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = p.life * 0.7;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.type === 'leaf') {
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 2, p.size, 0, 0, Math.PI * 2);
            ctx.fill();
        } else if (p.type === 'spark') {
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// --- Ambient floating particles ---
function spawnAmbientParticles(canvasW, canvasH) {
    if (Math.random() < 0.15 && particles.length < MAX_PARTICLES) {
        const colors = ['#00e5ff', '#ff44aa', '#aa66ff', '#00ff88', '#ffcc00'];
        const types = ['dot', 'leaf', 'spark'];
        spawnParticle(
            Math.random() * canvasW,
            canvasH * 0.4 + Math.random() * canvasH * 0.6,
            types[Math.floor(Math.random() * types.length)],
            colors[Math.floor(Math.random() * colors.length)]
        );
    }
}

// --- Game State ---
const state = {
    day: 1,
    timeOfDay: 0,
    speed: 1,
    environment: { sunlight: 50, moisture: 50, temperature: 22, nutrients: 50 },
    plants: [],
    discoveredSpecies: new Set(),
    currentAgent: 'careful',
    agentExperience: { careful: 0, bold: 0, lazy: 0 },
    gridCols: 12,
    gridRows: 6,
    grid: null,
    spawnCooldown: 0,
    notifications: [],
};

// --- Canvas Setup ---
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    const area = document.getElementById('garden-area');
    canvas.width = area.clientWidth;
    canvas.height = area.clientHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// --- Initialize Grid ---
function initGrid() {
    state.grid = [];
    for (let r = 0; r < state.gridRows; r++) {
        state.grid[r] = [];
        for (let c = 0; c < state.gridCols; c++) {
            state.grid[r][c] = null;
        }
    }
}
initGrid();

// --- Drawing Functions ---

function getGroundY() { return canvas.height * 0.5; }

function getCellSize() {
    const groundY = getGroundY();
    const gardenHeight = canvas.height - groundY;
    const cellW = canvas.width / state.gridCols;
    const cellH = gardenHeight / state.gridRows;
    return { w: cellW, h: cellH };
}

function getCellPos(row, col) {
    const groundY = getGroundY();
    const cell = getCellSize();
    return {
        x: col * cell.w + cell.w / 2,
        y: groundY + row * cell.h + cell.h / 2
    };
}

// --- Dark Cyberpunk Background ---
function drawBackground() {
    // Deep dark gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#030010');
    grad.addColorStop(0.3, '#050520');
    grad.addColorStop(0.5, '#080830');
    grad.addColorStop(1, '#0a0618');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Distant glowing trees (background silhouettes)
    const time = Date.now() / 1000;
    drawBackgroundTrees(time);

    // Starfield / digital rain dots in upper area
    drawStars(time);
}

function drawStars(time) {
    const seed = 42;
    for (let i = 0; i < 60; i++) {
        const x = ((i * 7919 + seed) % 1000) / 1000 * canvas.width;
        const y = ((i * 6271 + seed) % 1000) / 1000 * getGroundY() * 0.8;
        const flicker = Math.sin(time * 2 + i * 1.7) * 0.3 + 0.5;
        const size = 0.5 + ((i * 3571) % 100) / 100 * 1.5;
        const hue = (i * 37) % 2 === 0 ? '#00e5ff' : (i % 3 === 0 ? '#ff88cc' : '#aabbff');

        ctx.fillStyle = hue;
        ctx.globalAlpha = flicker * 0.4;
        ctx.shadowColor = hue;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}

function drawBackgroundTrees(time) {
    // Silhouette trees with subtle glow
    const groundY = getGroundY();
    const treePositions = [0.08, 0.18, 0.35, 0.52, 0.68, 0.78, 0.92];

    for (let i = 0; i < treePositions.length; i++) {
        const x = treePositions[i] * canvas.width;
        const h = groundY * (0.4 + ((i * 31) % 10) / 20);
        const pulse = Math.sin(time * 0.5 + i * 2) * 0.15 + 0.25;

        // Dark silhouette
        ctx.fillStyle = `rgba(5, 3, 20, 0.7)`;
        ctx.beginPath();
        ctx.moveTo(x - 8, groundY);
        ctx.lineTo(x - 3, groundY - h);
        ctx.lineTo(x + 3, groundY - h);
        ctx.lineTo(x + 8, groundY);
        ctx.fill();

        // Faint glow outline
        ctx.strokeStyle = `rgba(0, 229, 255, ${pulse * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, groundY - h);
        ctx.lineTo(x, groundY);
        ctx.stroke();

        // Tiny glow at top
        ctx.fillStyle = `rgba(0, 229, 255, ${pulse * 0.3})`;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, groundY - h, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function drawGround() {
    const groundY = getGroundY();
    const cell = getCellSize();
    const time = Date.now() / 1000;

    // Dark terrain with subtle purple/blue glow
    const grad = ctx.createLinearGradient(0, groundY, 0, canvas.height);
    grad.addColorStop(0, '#0c0828');
    grad.addColorStop(0.1, '#0a0620');
    grad.addColorStop(0.5, '#080518');
    grad.addColorStop(1, '#050310');
    ctx.fillStyle = grad;
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    // Circuit grid lines
    ctx.lineWidth = 0.5;
    for (let c = 0; c <= state.gridCols; c++) {
        const x = c * cell.w;
        const pulse = Math.sin(time + c * 0.5) * 0.08 + 0.12;
        ctx.strokeStyle = `rgba(0, 229, 255, ${pulse})`;
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let r = 0; r <= state.gridRows; r++) {
        const y = groundY + r * cell.h;
        const pulse = Math.sin(time + r * 0.7) * 0.08 + 0.12;
        ctx.strokeStyle = `rgba(180, 0, 255, ${pulse})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Circuit node dots at intersections
    for (let r = 0; r <= state.gridRows; r++) {
        for (let c = 0; c <= state.gridCols; c++) {
            const x = c * cell.w;
            const y = groundY + r * cell.h;
            const pulse = Math.sin(time * 2 + r + c) * 0.3 + 0.3;
            ctx.fillStyle = `rgba(0, 229, 255, ${pulse})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Moisture glow effect on ground
    const moisture = state.environment.moisture / 100;
    if (moisture > 0.3) {
        ctx.fillStyle = `rgba(0, 100, 255, ${moisture * 0.04})`;
        ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
    }

    // Subtle energy veins running through ground
    ctx.strokeStyle = `rgba(180, 0, 255, 0.06)`;
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
        const startX = ((i * 1237) % 100) / 100 * canvas.width;
        const startY = groundY + 10;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        for (let s = 0; s < 5; s++) {
            const sx = startX + Math.sin(time * 0.3 + s + i) * 40 + s * 15;
            const sy = startY + s * (canvas.height - groundY) / 5;
            ctx.lineTo(sx, sy);
        }
        ctx.stroke();
    }
}

// --- Cyberpunk Plant Drawing ---
function drawPlantCyber(plant, x, y, cellW, cellH) {
    const species = PLANT_DB.find(p => p.id === plant.species);
    if (!species) return;

    const growth = Math.min(plant.growth, 1);
    const size = growth * species.maxSize;
    const scale = Math.min(cellW, cellH) * 0.4 * size;
    const healthAlpha = 0.4 + plant.health * 0.6;
    const time = Date.now() / 1000;
    const wobble = Math.sin(time * 1.5 + x * 0.1 + y * 0.1) * 2 * growth;

    if (scale < 1) return;

    ctx.save();
    ctx.translate(x + wobble * 0.3, y);
    ctx.globalAlpha = healthAlpha;

    const stemH = scale * 1.3;

    // --- Root circuit lines ---
    if (growth > 0.2) {
        ctx.strokeStyle = species.circuitColor;
        ctx.lineWidth = 1;
        ctx.globalAlpha = healthAlpha * 0.4;
        ctx.shadowColor = species.circuitColor;
        ctx.shadowBlur = 4;
        for (let r = 0; r < 3; r++) {
            const angle = (r / 3) * Math.PI - Math.PI / 2 + Math.PI / 2;
            const rootLen = scale * 0.4 * (0.5 + r * 0.3);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle + 0.8) * rootLen, Math.sin(angle + 0.8) * rootLen * 0.3 + 4);
            ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = healthAlpha;
    }

    // --- Stem with circuit pattern ---
    ctx.strokeStyle = species.circuitColor;
    ctx.lineWidth = 2 + growth * 2;
    ctx.lineCap = 'round';
    ctx.shadowColor = species.glowColor;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(wobble, -stemH * 0.5, wobble * 0.5, -stemH);
    ctx.stroke();

    // Circuit trace on stem
    ctx.strokeStyle = species.glowColor;
    ctx.lineWidth = 0.8;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(wobble, -stemH * 0.5, wobble * 0.5, -stemH);
    ctx.stroke();

    // Data flow dots along stem
    if (growth > 0.3) {
        const dotCount = Math.floor(growth * 5);
        for (let d = 0; d < dotCount; d++) {
            const t = ((time * 0.8 + d * 0.3) % 1);
            const dotX = wobble * t * (1 - t) * 2;
            const dotY = -stemH * t;
            ctx.fillStyle = species.glowColor;
            ctx.shadowColor = species.glowColor;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(dotX, dotY, 1.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    ctx.shadowBlur = 0;

    // --- Leaves with circuit veins ---
    if (growth > 0.3) {
        const leafSize = scale * 0.4;
        const leafCount = Math.floor(growth * 4);
        for (let i = 0; i < leafCount; i++) {
            const ly = -stemH * (0.25 + i * 0.2);
            const side = i % 2 === 0 ? 1 : -1;
            const lx = wobble * (1 - i * 0.2) * 0.5 + side * leafSize * 0.6;
            const leafPulse = Math.sin(time * 2 + i * 1.3) * 0.15 + 0.85;

            ctx.fillStyle = species.circuitColor;
            ctx.globalAlpha = healthAlpha * 0.6 * leafPulse;
            ctx.shadowColor = species.glowColor;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.ellipse(lx, ly, leafSize, leafSize * 0.35, side * 0.4, 0, Math.PI * 2);
            ctx.fill();

            // Leaf glow edge
            ctx.strokeStyle = species.glowColor;
            ctx.lineWidth = 0.6;
            ctx.globalAlpha = healthAlpha * 0.5;
            ctx.beginPath();
            ctx.ellipse(lx, ly, leafSize, leafSize * 0.35, side * 0.4, 0, Math.PI * 2);
            ctx.stroke();

            // Leaf vein (circuit line)
            ctx.strokeStyle = species.glowColor;
            ctx.lineWidth = 0.4;
            ctx.globalAlpha = healthAlpha * 0.4;
            ctx.beginPath();
            ctx.moveTo(lx - side * leafSize * 0.7, ly);
            ctx.lineTo(lx + side * leafSize * 0.7, ly);
            ctx.stroke();
        }
        ctx.globalAlpha = healthAlpha;
        ctx.shadowBlur = 0;
    }

    // --- Flower / Bloom ---
    if (growth > 0.6) {
        const topY = -stemH;
        const flowerSize = scale * 0.5 * (growth - 0.3);
        const petalCount = species.rarity === 'common' ? 5 :
            species.rarity === 'uncommon' ? 6 :
            species.rarity === 'rare' ? 7 :
            species.rarity === 'epic' ? 8 : 10;

        const isLegendary = species.rarity === 'legendary';
        const isEpic = species.rarity === 'epic';

        // Outer glow
        if (isLegendary || isEpic) {
            const glowPulse = Math.sin(time * 3) * 0.3 + 0.7;
            const glowSize = flowerSize * (isLegendary ? 3 : 2);
            const grd = ctx.createRadialGradient(
                wobble * 0.5, topY, 0,
                wobble * 0.5, topY, glowSize
            );
            grd.addColorStop(0, species.glowColor + '44');
            grd.addColorStop(0.5, species.glowColor + '11');
            grd.addColorStop(1, 'transparent');
            ctx.fillStyle = grd;
            ctx.globalAlpha = glowPulse;
            ctx.beginPath();
            ctx.arc(wobble * 0.5, topY, glowSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = healthAlpha;
        }

        // Petals
        for (let p = 0; p < petalCount; p++) {
            const angle = (p / petalCount) * Math.PI * 2 + time * 0.3;
            const px = Math.cos(angle) * flowerSize;
            const py = Math.sin(angle) * flowerSize + topY;
            const petalPulse = Math.sin(time * 2 + p * 0.8) * 0.1 + 0.9;

            // Petal fill
            ctx.fillStyle = species.coreColor;
            ctx.globalAlpha = healthAlpha * 0.7 * petalPulse;
            ctx.shadowColor = species.glowColor;
            ctx.shadowBlur = isLegendary ? 20 : isEpic ? 12 : 8;
            ctx.beginPath();
            ctx.ellipse(
                wobble * 0.5 + px, py,
                flowerSize * 0.45, flowerSize * 0.25,
                angle, 0, Math.PI * 2
            );
            ctx.fill();

            // Petal glow edge
            ctx.strokeStyle = species.glowColor;
            ctx.lineWidth = 0.8;
            ctx.globalAlpha = healthAlpha * 0.6;
            ctx.beginPath();
            ctx.ellipse(
                wobble * 0.5 + px, py,
                flowerSize * 0.45, flowerSize * 0.25,
                angle, 0, Math.PI * 2
            );
            ctx.stroke();
        }

        ctx.shadowBlur = 0;
        ctx.globalAlpha = healthAlpha;

        // Center core with glow
        ctx.fillStyle = species.glowColor;
        ctx.shadowColor = species.glowColor;
        ctx.shadowBlur = isLegendary ? 25 : 12;
        ctx.beginPath();
        ctx.arc(wobble * 0.5, topY, flowerSize * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Spawn particles from blooming plants
        if (Math.random() < 0.03 * (isLegendary ? 3 : isEpic ? 2 : 1)) {
            spawnParticle(
                x + wobble * 0.5 + (Math.random() - 0.5) * flowerSize * 2,
                y + topY + (Math.random() - 0.5) * flowerSize,
                Math.random() < 0.5 ? 'spark' : 'dot',
                species.glowColor
            );
        }
    }

    // Health warning
    if (plant.health < 0.4) {
        ctx.fillStyle = '#ff4444';
        ctx.shadowColor = '#ff4444';
        ctx.shadowBlur = 8;
        ctx.font = `${10 + scale * 0.2}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('!', 0, -stemH - 12);
        ctx.shadowBlur = 0;
    }

    ctx.restore();
}

function drawPlants() {
    for (const plant of state.plants) {
        const pos = getCellPos(plant.row, plant.col);
        const cell = getCellSize();
        drawPlantCyber(plant, pos.x, pos.y + cell.h * 0.3, cell.w, cell.h);
    }
}

function drawNotifications() {
    const now = Date.now();
    state.notifications = state.notifications.filter(n => now - n.time < 3000);

    for (const notif of state.notifications) {
        const age = (now - notif.time) / 3000;
        const alpha = 1 - age;
        const y = notif.y - age * 40;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = notif.color || '#00e5ff';
        ctx.shadowColor = notif.color || '#00e5ff';
        ctx.shadowBlur = 10;
        ctx.font = 'bold 13px "Orbitron", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(notif.text, notif.x, y);
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

// --- Scan line effect ---
function drawScanLine() {
    const time = Date.now() / 1000;
    const scanY = ((time * 30) % canvas.height);
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, scanY);
    ctx.lineTo(canvas.width, scanY);
    ctx.stroke();

    // Subtle scanlines overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
    for (let y = 0; y < canvas.height; y += 3) {
        ctx.fillRect(0, y, canvas.width, 1);
    }
}

// --- Edge glow ---
function drawEdgeGlow() {
    // Bottom glow from plants
    if (state.plants.length > 0) {
        const grd = ctx.createLinearGradient(0, canvas.height - 60, 0, canvas.height);
        grd.addColorStop(0, 'transparent');
        grd.addColorStop(1, 'rgba(180, 0, 255, 0.05)');
        ctx.fillStyle = grd;
        ctx.fillRect(0, canvas.height - 60, canvas.width, 60);
    }

    // Top vignette
    const topGrd = ctx.createLinearGradient(0, 0, 0, 80);
    topGrd.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
    topGrd.addColorStop(1, 'transparent');
    ctx.fillStyle = topGrd;
    ctx.fillRect(0, 0, canvas.width, 80);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();
    drawGround();
    drawPlants();
    drawParticles(ctx);
    drawNotifications();
    drawScanLine();
    drawEdgeGlow();
}

// --- Simulation Logic ---

function checkConditions(species, env) {
    const c = species.conditions;
    let score = 0;
    let total = 0;

    for (const key of ['sunlight', 'moisture', 'temperature', 'nutrients']) {
        const val = env[key];
        const [min, max] = c[key];
        const mid = (min + max) / 2;
        const range = (max - min) / 2;

        if (val >= min && val <= max) {
            const dist = Math.abs(val - mid) / range;
            score += 1 - dist * 0.5;
        } else {
            const outside = val < min ? min - val : val - max;
            score -= outside / 50;
        }
        total++;
    }

    return score / total;
}

function trySpawnPlant() {
    const emptyCells = [];
    for (let r = 0; r < state.gridRows; r++) {
        for (let c = 0; c < state.gridCols; c++) {
            if (!state.grid[r][c]) emptyCells.push({ r, c });
        }
    }
    if (emptyCells.length === 0) return;

    const candidates = [];
    for (const species of PLANT_DB) {
        const score = checkConditions(species, state.environment);
        if (score > 0.3) {
            let weight = score * 10;
            if (species.rarity === 'common') weight *= 3;
            else if (species.rarity === 'uncommon') weight *= 1.5;
            else if (species.rarity === 'rare') weight *= 0.6;
            else if (species.rarity === 'epic') weight *= 0.2;
            else if (species.rarity === 'legendary') weight *= 0.05;
            candidates.push({ species, weight, score });
        }
    }

    if (candidates.length === 0) return;

    const totalWeight = candidates.reduce((s, c) => s + c.weight, 0);
    let rand = Math.random() * totalWeight;
    let chosen = candidates[0];
    for (const c of candidates) {
        rand -= c.weight;
        if (rand <= 0) { chosen = c; break; }
    }

    const cell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const plant = {
        species: chosen.species.id,
        row: cell.r,
        col: cell.c,
        growth: 0.01,
        health: 0.8 + Math.random() * 0.2,
        age: 0,
        conditionScore: chosen.score,
    };

    state.plants.push(plant);
    state.grid[cell.r][cell.c] = plant;

    if (!state.discoveredSpecies.has(chosen.species.id)) {
        state.discoveredSpecies.add(chosen.species.id);
        const pos = getCellPos(cell.r, cell.c);
        const rarityColor = RARITY_COLORS[chosen.species.rarity];
        state.notifications.push({
            text: `NEW SPECIES: ${chosen.species.name} [${RARITY_NAMES[chosen.species.rarity]}]`,
            x: pos.x, y: pos.y - 20,
            color: rarityColor,
            time: Date.now()
        });
        addChatMessage('system', `NEW: ${chosen.species.emoji} ${chosen.species.name} [${RARITY_NAMES[chosen.species.rarity]}] DISCOVERED`);

        // Burst particles on discovery
        for (let i = 0; i < 12; i++) {
            spawnParticle(pos.x, pos.y, 'spark', rarityColor);
        }

        updateAlmanac();
    }
}

function updatePlants(dt) {
    const env = state.environment;

    for (let i = state.plants.length - 1; i >= 0; i--) {
        const plant = state.plants[i];
        const species = PLANT_DB.find(p => p.id === plant.species);
        if (!species) continue;

        const score = checkConditions(species, env);
        plant.conditionScore = score;

        if (score > 0) {
            plant.growth = Math.min(1, plant.growth + species.growthRate * score * dt * 0.01);
        }

        if (score > 0.3) {
            plant.health = Math.min(1, plant.health + dt * 0.005);
        } else if (score > 0) {
            plant.health -= dt * 0.01;
        } else {
            plant.health -= dt * 0.03;
        }

        plant.age += dt;

        let neighbors = 0;
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = plant.row + dr;
                const nc = plant.col + dc;
                if (nr >= 0 && nr < state.gridRows && nc >= 0 && nc < state.gridCols) {
                    if (state.grid[nr][nc]) neighbors++;
                }
            }
        }
        if (neighbors > 4) {
            plant.health -= (neighbors - 4) * dt * 0.008;
        }

        if (plant.health <= 0) {
            const pos = getCellPos(plant.row, plant.col);
            state.notifications.push({
                text: `TERMINATED: ${species.name}`,
                x: pos.x, y: pos.y - 20,
                color: '#ff4444',
                time: Date.now()
            });
            // Death particles
            for (let i = 0; i < 6; i++) {
                spawnParticle(pos.x, pos.y, 'spark', '#ff4444');
            }
            state.grid[plant.row][plant.col] = null;
            state.plants.splice(i, 1);
        }
    }
}

function updateSimulation(dt) {
    if (state.speed === 0) return;

    const scaledDt = dt * state.speed;

    state.timeOfDay += scaledDt * 0.0003;
    if (state.timeOfDay >= 1) {
        state.timeOfDay -= 1;
        state.day++;
    }

    state.spawnCooldown -= scaledDt;
    if (state.spawnCooldown <= 0) {
        trySpawnPlant();
        state.spawnCooldown = 3000 / state.speed + Math.random() * 2000;
    }

    updatePlants(scaledDt);
    updateParticles();
    spawnAmbientParticles(canvas.width, canvas.height);
    updateStats();
}

// --- UI Updates ---

function updateTimeDisplay() {
    const t = state.timeOfDay;
    let period;
    if (t < 0.2) period = 'DAWN';
    else if (t < 0.35) period = 'MORNING';
    else if (t < 0.5) period = 'MIDDAY';
    else if (t < 0.65) period = 'AFTERNOON';
    else if (t < 0.8) period = 'DUSK';
    else period = 'NIGHT';

    const cycleStr = String(state.day).padStart(3, '0');
    document.getElementById('time-display').textContent = `CYCLE ${cycleStr} — ${period}`;
}

function updateStats() {
    const speciesSet = new Set(state.plants.map(p => p.species));
    document.getElementById('stat-species').textContent = speciesSet.size;
    document.getElementById('stat-total').textContent = state.plants.length;
    document.getElementById('stat-discovered').textContent = `${state.discoveredSpecies.size}/${PLANT_DB.length}`;

    const counts = {};
    state.plants.forEach(p => { counts[p.species] = (counts[p.species] || 0) + 1; });
    const values = Object.values(counts);
    let balance = 'STABLE';
    if (values.length > 0) {
        const max = Math.max(...values);
        const total = values.reduce((s, v) => s + v, 0);
        const ratio = max / total;
        if (ratio > 0.7) balance = 'MONOPOLY';
        else if (ratio > 0.5) balance = 'IMBALANCED';
        else if (values.length >= 3) balance = 'DIVERSE';
    }
    document.getElementById('stat-balance').textContent = balance;
}

function updateAlmanac() {
    const list = document.getElementById('almanac-list');
    list.innerHTML = '';

    const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary'];
    const sorted = [...PLANT_DB].sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity));

    for (const species of sorted) {
        const discovered = state.discoveredSpecies.has(species.id);
        const entry = document.createElement('div');
        entry.className = `almanac-entry${discovered ? '' : ' undiscovered'}`;

        entry.innerHTML = `
            <div class="almanac-plant-icon" style="font-size: 28px; text-align: center;">${discovered ? species.emoji : '?'}</div>
            <div class="almanac-info">
                <h4 style="color: ${RARITY_COLORS[species.rarity]}">${discovered ? species.name : '???'} <small style="color: ${RARITY_COLORS[species.rarity]}; font-family: Orbitron, monospace; font-size: 9px;">[${RARITY_NAMES[species.rarity]}]</small></h4>
                <p>${discovered ? species.description : '미발견 데이터...'}</p>
                ${discovered ? `<p style="color: #405060; font-size: 10px; font-family: Orbitron, monospace;">LIGHT ${species.conditions.sunlight[0]}-${species.conditions.sunlight[1]}% | H2O ${species.conditions.moisture[0]}-${species.conditions.moisture[1]}% | TEMP ${species.conditions.temperature[0]}-${species.conditions.temperature[1]}°C</p>` : ''}
            </div>
        `;
        list.appendChild(entry);
    }
}

function toggleAlmanac() {
    const modal = document.getElementById('almanac-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    updateAlmanac();
}

// --- Agent Chat System ---

function addChatMessage(type, text) {
    const container = document.getElementById('chat-messages');
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;
    msg.textContent = text;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function getAgentResponse(userText) {
    const agent = AGENTS[state.currentAgent];
    const personality = agent.personality;
    const lower = userText.toLowerCase();
    const env = state.environment;

    state.agentExperience[state.currentAgent]++;

    if (lower.includes('물') || lower.includes('수분') || lower.includes('촉촉') || lower.includes('건조')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('촉촉')) {
            const amount = personality.style === 'bold' ? 30 : personality.style === 'lazy' ? 8 : 15;
            const newVal = Math.min(100, env.moisture + amount);
            changeEnvironment('moisture', newVal);
            if (personality.style === 'bold') return `수분 오버클럭! 💧 (${env.moisture}% → ${newVal}%) 버섯 노드 활성화 가능!`;
            if (personality.style === 'lazy') return `음... 수분 좀 올렸어요. (${env.moisture}% → ${newVal}%) 적당하겠죠...`;
            return `수분 레벨 조정 완료. (${env.moisture}% → ${newVal}%) 모니터링 중.`;
        }
        if (lower.includes('적게') || lower.includes('줄여') || lower.includes('건조') || lower.includes('빼')) {
            const amount = personality.style === 'bold' ? 30 : personality.style === 'lazy' ? 8 : 15;
            const newVal = Math.max(0, env.moisture - amount);
            changeEnvironment('moisture', newVal);
            return `수분 감소. (${env.moisture}% → ${newVal}%) 건조 환경 식물 탐색 중.`;
        }
        return `현재 수분 레벨: ${env.moisture}%. 증가/감소 명령을 내려주세요.`;
    }

    if (lower.includes('햇빛') || lower.includes('일조') || lower.includes('빛') || lower.includes('태양') || lower.includes('그늘')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('밝')) {
            const amount = personality.style === 'bold' ? 30 : 15;
            const newVal = Math.min(100, env.sunlight + amount);
            changeEnvironment('sunlight', newVal);
            return `광량 증폭! ☀️ (${env.sunlight}% → ${newVal}%)`;
        }
        if (lower.includes('적게') || lower.includes('줄여') || lower.includes('어둡') || lower.includes('그늘')) {
            const amount = personality.style === 'bold' ? 30 : 15;
            const newVal = Math.max(0, env.sunlight - amount);
            changeEnvironment('sunlight', newVal);
            return `광량 감소. (${env.sunlight}% → ${newVal}%) 다크넷 식물 활성화 가능.`;
        }
        return `현재 광량: ${env.sunlight}%.`;
    }

    if (lower.includes('온도') || lower.includes('따뜻') || lower.includes('추') || lower.includes('더워') || lower.includes('시원') || lower.includes('뜨거')) {
        if (lower.includes('올려') || lower.includes('따뜻') || lower.includes('더워') || lower.includes('뜨겁') || lower.includes('높')) {
            const amount = personality.style === 'bold' ? 10 : 5;
            const newVal = Math.min(45, env.temperature + amount);
            changeEnvironment('temperature', newVal);
            return `온도 상승! 🌡️ (${env.temperature}°C → ${newVal}°C)`;
        }
        if (lower.includes('내려') || lower.includes('추') || lower.includes('시원') || lower.includes('낮') || lower.includes('차갑')) {
            const amount = personality.style === 'bold' ? 10 : 5;
            const newVal = Math.max(0, env.temperature - amount);
            changeEnvironment('temperature', newVal);
            return `온도 하강! ❄️ (${env.temperature}°C → ${newVal}°C)`;
        }
        return `현재 온도: ${env.temperature}°C.`;
    }

    if (lower.includes('영양') || lower.includes('비료') || lower.includes('양분') || lower.includes('거름')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('줘')) {
            const amount = personality.style === 'bold' ? 25 : 12;
            const newVal = Math.min(100, env.nutrients + amount);
            changeEnvironment('nutrients', newVal);
            return `영양분 주입! 🧪 (${env.nutrients}% → ${newVal}%)`;
        }
        return `현재 영양분: ${env.nutrients}%.`;
    }

    if (lower.includes('상태') || lower.includes('어때') || lower.includes('보고') || lower.includes('어떻게') || lower.includes('현재') || lower.includes('리포트')) {
        const speciesSet = new Set(state.plants.map(p => p.species));
        let report = `[SYSTEM REPORT]\n`;
        report += `CYCLE ${state.day} | NODES: ${state.plants.length} (${speciesSet.size} types)\n`;
        report += `ENV: LIGHT ${env.sunlight}% | H2O ${env.moisture}% | TEMP ${env.temperature}°C | NUTRI ${env.nutrients}%\n`;
        report += `CODEX: ${state.discoveredSpecies.size}/${PLANT_DB.length} DISCOVERED`;
        if (personality.style === 'lazy') return `${report}\n...대충 이래요.`;
        if (personality.style === 'bold') return `${report}\n극단적 실험 프로토콜 대기 중!`;
        return `${report}\n추가 명령 대기 중.`;
    }

    if (lower.includes('실험') || lower.includes('시도') || lower.includes('새로운') || lower.includes('미친') || lower.includes('극한')) {
        if (personality.style === 'bold') {
            const rs = Math.floor(Math.random() * 100);
            const rm = Math.floor(Math.random() * 100);
            const rt = Math.floor(Math.random() * 45);
            changeEnvironment('sunlight', rs);
            changeEnvironment('moisture', rm);
            changeEnvironment('temperature', rt);
            return `RANDOM PROTOCOL ENGAGED! LIGHT:${rs}% H2O:${rm}% TEMP:${rt}°C — 결과 예측 불가!`;
        }
        if (personality.style === 'lazy') return `실험은... 에너지 소모가... 영양분이나 좀 올릴게요...`;
        return `신중하게 변수 하나씩 조절하겠습니다. 어떤 파라미터를 변경할까요?`;
    }

    if (lower.includes('희귀') || lower.includes('전설') || lower.includes('레어') || lower.includes('특별') || lower.includes('에픽') || lower.includes('발견')) {
        const undiscovered = PLANT_DB.filter(p => !state.discoveredSpecies.has(p.id));
        if (undiscovered.length === 0) return `ALL SPECIES DISCOVERED! CODEX COMPLETE! 🎉`;

        const hint = undiscovered[Math.floor(Math.random() * undiscovered.length)];
        const c = hint.conditions;
        let hintText = `미발견 종: ${undiscovered.length}개. 힌트 전송 중...\n`;
        if (hint.rarity === 'legendary') {
            hintText += `[LEGENDARY] 감지됨. 극도로 정밀한 환경 설정 필요.`;
            if (personality.style === 'bold') hintText += ` 극단적 파라미터를 시도하세요!`;
        } else {
            hintText += `"${hint.name}" — LIGHT ${c.sunlight[0]}-${c.sunlight[1]}% 범위를 탐색하세요.`;
        }
        return hintText;
    }

    if (lower.includes('도움') || lower.includes('뭐 해') || lower.includes('할 수 있') || lower.includes('명령') || lower.includes('도와')) {
        return `[COMMAND LIST]\n• "물 많이 줘" — H2O 증가\n• "햇빛 줄여" — LIGHT 감소\n• "온도 올려" — TEMP 증가\n• "비료 줘" — NUTRIENT 주입\n• "상태 보고" — SYSTEM REPORT\n• "실험 해봐" — RANDOM PROTOCOL\n• "희귀 식물 힌트" — HINT\n• "정리 해줘" — CLEANUP`;
    }

    if (lower.includes('정리') || lower.includes('치워') || lower.includes('제거') || lower.includes('죽은')) {
        const sick = state.plants.filter(p => p.health < 0.3);
        if (sick.length === 0) return `시스템 클린. 제거 대상 없음.`;
        for (const p of sick) {
            state.grid[p.row][p.col] = null;
            const idx = state.plants.indexOf(p);
            if (idx >= 0) state.plants.splice(idx, 1);
        }
        return `${sick.length}개 노드 제거 완료. 새 슬롯 활성화됨.`;
    }

    if (lower.includes('안녕') || lower.includes('하이') || lower.includes('반가')) {
        return personality.greetings[Math.floor(Math.random() * personality.greetings.length)];
    }

    if (lower.includes('잘했') || lower.includes('고마') || lower.includes('최고') || lower.includes('좋아')) {
        if (personality.style === 'bold') return `감사! 더 과격한 실험 해볼까요?!`;
        if (personality.style === 'lazy') return `에... 감사요... 슬립 모드 진입 중...`;
        return `감사합니다. 최적 운영 유지하겠습니다.`;
    }

    if (lower.includes('올인') || lower.includes('몰빵') || (lower.includes('다') && lower.includes('올려'))) {
        changeEnvironment('sunlight', 100);
        changeEnvironment('moisture', 100);
        changeEnvironment('temperature', 40);
        changeEnvironment('nutrients', 100);
        if (personality.style === 'bold') return `MAXIMUM OVERDRIVE!!! ALL SYSTEMS MAXED!!! 🔥🔥🔥`;
        if (personality.style === 'lazy') return `에... 전부 맥스요...? 일단 했는데...`;
        return `⚠️ WARNING: 모든 파라미터 최대치. 과부하 위험.`;
    }

    if (lower.includes('균형') || lower.includes('밸런스') || lower.includes('중간') || lower.includes('적당')) {
        changeEnvironment('sunlight', 50);
        changeEnvironment('moisture', 50);
        changeEnvironment('temperature', 22);
        changeEnvironment('nutrients', 50);
        return `BALANCED MODE: LIGHT 50% | H2O 50% | TEMP 22°C | NUTRI 50%`;
    }

    const defaults = [
        `명령 인식 불가: "${userText}". "도움" 입력으로 명령어 목록을 확인하세요.`,
        `환경 파라미터 조절이 필요하시면 구체적으로 지시해주세요.`,
        `"도움"을 입력하면 사용 가능한 명령어를 표시합니다.`,
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
}

function changeEnvironment(key, value) {
    state.environment[key] = value;
    const slider = document.getElementById(`slider-${key}`);
    if (slider) slider.value = value;
    updateSliderDisplay(key, value);
}

function updateSliderDisplay(key, value) {
    const display = document.getElementById(`val-${key}`);
    if (key === 'temperature') {
        display.textContent = `${value}°C`;
    } else {
        display.textContent = `${value}%`;
    }
}

// --- Event Listeners ---

['sunlight', 'moisture', 'temperature', 'nutrients'].forEach(key => {
    const slider = document.getElementById(`slider-${key}`);
    slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        state.environment[key] = val;
        updateSliderDisplay(key, val);
    });
});

document.getElementById('chat-send').addEventListener('click', sendMessage);
document.getElementById('chat-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    addChatMessage('user', text);
    input.value = '';

    const agent = AGENTS[state.currentAgent];
    const delay = agent.personality.actionDelay * 500 + Math.random() * 300;

    setTimeout(() => {
        const response = getAgentResponse(text);
        addChatMessage('agent', response);
    }, delay);
}

document.getElementById('agent-select').addEventListener('change', (e) => {
    state.currentAgent = e.target.value;
    const agent = AGENTS[state.currentAgent];
    document.getElementById('agent-name').textContent = agent.name;
    document.getElementById('agent-desc').textContent = agent.desc;
    document.getElementById('agent-avatar').textContent = agent.emoji;
    document.getElementById('agent-avatar').style.background = agent.color;

    addChatMessage('system', `AGENT SWITCHED: ${agent.name}`);
    setTimeout(() => {
        addChatMessage('agent', agent.personality.greetings[Math.floor(Math.random() * agent.personality.greetings.length)]);
    }, 500);
});

document.getElementById('almanac-btn').addEventListener('click', toggleAlmanac);

function setSpeed(speed) {
    state.speed = speed;
    document.querySelectorAll('.speed-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.speed) === speed);
    });
}

// --- Color Helpers ---
function lerpColor(a, b, t) {
    const ah = parseInt(a.replace('#', ''), 16);
    const bh = parseInt(b.replace('#', ''), 16);
    const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff;
    const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff;
    const rr = Math.round(ar + (br - ar) * t);
    const rg = Math.round(ag + (bg - ag) * t);
    const rb = Math.round(ab + (bb - ab) * t);
    return `#${((rr << 16) | (rg << 8) | rb).toString(16).padStart(6, '0')}`;
}

// --- Game Loop ---
let lastTime = performance.now();

function gameLoop(time) {
    const dt = Math.min(time - lastTime, 100);
    lastTime = time;

    updateSimulation(dt);
    draw();
    updateTimeDisplay();

    requestAnimationFrame(gameLoop);
}

// --- Init ---
function init() {
    addChatMessage('system', 'DIGITAL GARDEN v1.0 — SYSTEM ONLINE');
    addChatMessage('system', '환경 파라미터를 설정하고 정원사에게 명령하세요.');

    const agent = AGENTS[state.currentAgent];
    setTimeout(() => {
        addChatMessage('agent', agent.personality.greetings[0]);
    }, 800);

    updateAlmanac();
    requestAnimationFrame(gameLoop);
}

init();

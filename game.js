// =============================================
// 살아있는 정원 - Living Garden
// =============================================

// --- Plant Species Database ---
const PLANT_DB = [
    // Common plants (easy conditions)
    { id: 'dandelion', name: '민들레', rarity: 'common', emoji: '🌼',
      color: '#FFD700', petalColor: '#FFE44D', stemColor: '#4a8c3f',
      conditions: { sunlight: [30,80], moisture: [20,70], temperature: [10,35], nutrients: [10,60] },
      description: '어디서나 잘 자라는 강인한 꽃', growthRate: 1.2, maxSize: 0.8 },
    { id: 'clover', name: '클로버', rarity: 'common', emoji: '☘️',
      color: '#3CB371', petalColor: '#45c97a', stemColor: '#2e8b57',
      conditions: { sunlight: [20,60], moisture: [30,70], temperature: [10,30], nutrients: [20,50] },
      description: '행운의 상징, 작고 귀여운 풀', growthRate: 1.5, maxSize: 0.5 },
    { id: 'daisy', name: '데이지', rarity: 'common', emoji: '🌸',
      color: '#FFB6C1', petalColor: '#FFC0CB', stemColor: '#5a9e4b',
      conditions: { sunlight: [40,80], moisture: [30,60], temperature: [15,30], nutrients: [20,50] },
      description: '하얀 꽃잎이 사랑스러운 꽃', growthRate: 1.0, maxSize: 0.9 },
    { id: 'grass', name: '잔디', rarity: 'common', emoji: '🌿',
      color: '#6B8E23', petalColor: '#7CFC00', stemColor: '#556B2F',
      conditions: { sunlight: [20,90], moisture: [20,80], temperature: [5,35], nutrients: [10,70] },
      description: '기본적인 초록 잔디', growthRate: 2.0, maxSize: 0.4 },

    // Uncommon plants
    { id: 'sunflower', name: '해바라기', rarity: 'uncommon', emoji: '🌻',
      color: '#FFD700', petalColor: '#FFA500', stemColor: '#4a7a2e',
      conditions: { sunlight: [60,95], moisture: [30,60], temperature: [20,35], nutrients: [40,70] },
      description: '태양을 향해 자라는 큰 꽃', growthRate: 0.8, maxSize: 1.4 },
    { id: 'tulip', name: '튤립', rarity: 'uncommon', emoji: '🌷',
      color: '#FF6347', petalColor: '#FF4500', stemColor: '#3d8b37',
      conditions: { sunlight: [40,70], moisture: [40,65], temperature: [12,25], nutrients: [40,65] },
      description: '우아한 컵 모양의 꽃', growthRate: 0.7, maxSize: 1.0 },
    { id: 'mushroom', name: '버섯', rarity: 'uncommon', emoji: '🍄',
      color: '#CD853F', petalColor: '#DEB887', stemColor: '#F5F5DC',
      conditions: { sunlight: [5,30], moisture: [60,95], temperature: [15,28], nutrients: [30,70] },
      description: '어둡고 습한 곳을 좋아하는 균류', growthRate: 1.3, maxSize: 0.7 },
    { id: 'fern', name: '고사리', rarity: 'uncommon', emoji: '🌿',
      color: '#228B22', petalColor: '#32CD32', stemColor: '#006400',
      conditions: { sunlight: [10,40], moisture: [50,85], temperature: [15,30], nutrients: [30,60] },
      description: '그늘에서 우아하게 펼쳐지는 잎', growthRate: 0.9, maxSize: 1.0 },
    { id: 'lavender', name: '라벤더', rarity: 'uncommon', emoji: '💜',
      color: '#9370DB', petalColor: '#BA55D3', stemColor: '#6B8E23',
      conditions: { sunlight: [50,85], moisture: [15,40], temperature: [18,32], nutrients: [20,45] },
      description: '향긋한 보라색 허브', growthRate: 0.8, maxSize: 0.9 },
    { id: 'cactus', name: '선인장', rarity: 'uncommon', emoji: '🌵',
      color: '#2E8B57', petalColor: '#3CB371', stemColor: '#228B22',
      conditions: { sunlight: [70,100], moisture: [0,25], temperature: [25,45], nutrients: [5,30] },
      description: '건조한 환경의 왕', growthRate: 0.4, maxSize: 1.2 },

    // Rare plants
    { id: 'orchid', name: '난초', rarity: 'rare', emoji: '🌺',
      color: '#DA70D6', petalColor: '#EE82EE', stemColor: '#4a7a2e',
      conditions: { sunlight: [30,55], moisture: [50,75], temperature: [18,28], nutrients: [40,65] },
      description: '섬세하고 고귀한 열대 꽃', growthRate: 0.5, maxSize: 1.1 },
    { id: 'rose', name: '장미', rarity: 'rare', emoji: '🌹',
      color: '#DC143C', petalColor: '#FF1493', stemColor: '#2d5a27',
      conditions: { sunlight: [45,75], moisture: [40,65], temperature: [15,28], nutrients: [50,75] },
      description: '가시 속에 숨은 아름다움', growthRate: 0.6, maxSize: 1.2 },
    { id: 'bamboo', name: '대나무', rarity: 'rare', emoji: '🎋',
      color: '#6B8E23', petalColor: '#9ACD32', stemColor: '#556B2F',
      conditions: { sunlight: [40,70], moisture: [55,80], temperature: [18,32], nutrients: [45,70] },
      description: '빠르게 자라는 동양의 상징', growthRate: 1.8, maxSize: 1.6 },
    { id: 'bonsai', name: '분재', rarity: 'rare', emoji: '🌳',
      color: '#556B2F', petalColor: '#6B8E23', stemColor: '#8B4513',
      conditions: { sunlight: [35,60], moisture: [35,55], temperature: [15,25], nutrients: [35,55] },
      description: '작지만 거대한 존재감', growthRate: 0.2, maxSize: 1.3 },

    // Epic plants
    { id: 'venus', name: '파리지옥', rarity: 'epic', emoji: '🪴',
      color: '#32CD32', petalColor: '#FF4500', stemColor: '#228B22',
      conditions: { sunlight: [50,75], moisture: [65,90], temperature: [20,30], nutrients: [10,30] },
      description: '벌레를 잡아먹는 식충식물', growthRate: 0.4, maxSize: 1.0 },
    { id: 'cherry_blossom', name: '벚꽃', rarity: 'epic', emoji: '🌸',
      color: '#FFB7C5', petalColor: '#FFC0CB', stemColor: '#8B4513',
      conditions: { sunlight: [45,70], moisture: [40,60], temperature: [10,20], nutrients: [40,60] },
      description: '봄의 상징, 흩날리는 꽃잎', growthRate: 0.3, maxSize: 1.8 },
    { id: 'lotus', name: '연꽃', rarity: 'epic', emoji: '🪷',
      color: '#FFB6C1', petalColor: '#FF69B4', stemColor: '#2E8B57',
      conditions: { sunlight: [50,75], moisture: [80,100], temperature: [22,35], nutrients: [30,55] },
      description: '진흙 속에서 피어나는 고결함', growthRate: 0.5, maxSize: 1.3 },
    { id: 'wisteria', name: '등나무', rarity: 'epic', emoji: '💜',
      color: '#8A2BE2', petalColor: '#9932CC', stemColor: '#654321',
      conditions: { sunlight: [40,65], moisture: [45,70], temperature: [15,28], nutrients: [45,65] },
      description: '보라빛 꽃이 폭포처럼 흐르는', growthRate: 0.4, maxSize: 1.7 },

    // Legendary plants
    { id: 'world_tree', name: '세계수', rarity: 'legendary', emoji: '🌳',
      color: '#FFD700', petalColor: '#ADFF2F', stemColor: '#8B6914',
      conditions: { sunlight: [45,55], moisture: [45,55], temperature: [20,25], nutrients: [45,55] },
      description: '완벽한 균형에서만 탄생하는 전설의 나무', growthRate: 0.1, maxSize: 2.5 },
    { id: 'crystal_flower', name: '수정꽃', rarity: 'legendary', emoji: '💎',
      color: '#E0FFFF', petalColor: '#87CEFA', stemColor: '#B0C4DE',
      conditions: { sunlight: [80,100], moisture: [0,15], temperature: [0,10], nutrients: [60,80] },
      description: '극한 환경에서 결정화된 신비한 꽃', growthRate: 0.05, maxSize: 1.5 },
    { id: 'moonflower', name: '달빛꽃', rarity: 'legendary', emoji: '🌙',
      color: '#F0F8FF', petalColor: '#E6E6FA', stemColor: '#4682B4',
      conditions: { sunlight: [0,10], moisture: [40,60], temperature: [5,15], nutrients: [50,70] },
      description: '어둠 속에서만 빛나는 전설의 꽃', growthRate: 0.08, maxSize: 1.4 },
    { id: 'rainbow_bloom', name: '무지개꽃', rarity: 'legendary', emoji: '🌈',
      color: '#FF0000', petalColor: '#FF69B4', stemColor: '#228B22',
      conditions: { sunlight: [48,52], moisture: [70,80], temperature: [20,25], nutrients: [48,52] },
      description: '일곱 빛깔로 빛나는 기적의 꽃', growthRate: 0.06, maxSize: 1.6 },
    { id: 'ghost_orchid', name: '유령란', rarity: 'legendary', emoji: '👻',
      color: '#F8F8FF', petalColor: '#FFFAFA', stemColor: '#DCDCDC',
      conditions: { sunlight: [5,15], moisture: [70,90], temperature: [18,24], nutrients: [55,75] },
      description: '투명하게 빛나는 유령 같은 난초', growthRate: 0.07, maxSize: 1.2 },
];

const RARITY_COLORS = {
    common: '#aaaaaa',
    uncommon: '#55bb55',
    rare: '#5599ff',
    epic: '#bb55ff',
    legendary: '#ffaa00'
};

const RARITY_NAMES = {
    common: '일반',
    uncommon: '비일반',
    rare: '희귀',
    epic: '영웅',
    legendary: '전설'
};

// --- Agent Personalities ---
const AGENTS = {
    careful: {
        name: '꼼꼼이',
        emoji: '🌿',
        color: '#2d5a27',
        desc: '신중하고 꼼꼼한 정원사',
        personality: {
            greetings: [
                '안녕하세요, 사장님! 오늘도 정원이 잘 자라고 있네요.',
                '정원 상태를 꼼꼼히 살펴봤어요. 보고드릴게요!',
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
        color: '#8b3a3a',
        desc: '실험적이고 과감한 정원사',
        personality: {
            greetings: [
                '오! 사장님! 오늘은 좀 미친 실험 해봐도 됩니다?!',
                '새로운 거 시도하고 싶어서 손이 근질근질해요!',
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
        color: '#5a5a3a',
        desc: '자유로운 영혼의 정원사',
        personality: {
            greetings: [
                '음... 아 네, 왔어요... 정원 괜찮은 것 같은데요?',
                '하아... 오늘 날씨 좋네요. 정원도 뭐 그럭저럭...',
            ],
            style: 'lazy',
            actionDelay: 1.5,
            discoveryBonus: 1.0,
            experimentRisk: 0.05,
            mistakeRate: 0.3,
        }
    }
};

// --- Game State ---
const state = {
    day: 1,
    timeOfDay: 0, // 0-1 (0=dawn, 0.25=noon, 0.5=dusk, 0.75=midnight)
    speed: 1,
    environment: {
        sunlight: 50,
        moisture: 50,
        temperature: 22,
        nutrients: 50,
    },
    plants: [], // { species, x, y, growth, health, age }
    discoveredSpecies: new Set(),
    currentAgent: 'careful',
    agentExperience: { careful: 0, bold: 0, lazy: 0 },
    gridCols: 12,
    gridRows: 6,
    grid: null, // 2D array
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

function getGroundY() {
    return canvas.height * 0.55;
}

function getCellSize() {
    const groundY = getGroundY();
    const gardenHeight = canvas.height - groundY;
    const gardenWidth = canvas.width;
    const cellW = gardenWidth / state.gridCols;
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

function drawSky() {
    const t = state.timeOfDay;
    let skyTop, skyBottom;

    if (t < 0.25) { // dawn to noon
        const f = t / 0.25;
        skyTop = lerpColor('#1a1a3e', '#4a90d9', f);
        skyBottom = lerpColor('#2a2a4e', '#87CEEB', f);
    } else if (t < 0.5) { // noon to dusk
        const f = (t - 0.25) / 0.25;
        skyTop = lerpColor('#4a90d9', '#ff7744', f);
        skyBottom = lerpColor('#87CEEB', '#ffaa66', f);
    } else if (t < 0.75) { // dusk to midnight
        const f = (t - 0.5) / 0.25;
        skyTop = lerpColor('#ff7744', '#0a0a2e', f);
        skyBottom = lerpColor('#ffaa66', '#1a1a3e', f);
    } else { // midnight to dawn
        const f = (t - 0.75) / 0.25;
        skyTop = lerpColor('#0a0a2e', '#1a1a3e', f);
        skyBottom = lerpColor('#1a1a3e', '#2a2a4e', f);
    }

    const grad = ctx.createLinearGradient(0, 0, 0, getGroundY());
    grad.addColorStop(0, skyTop);
    grad.addColorStop(1, skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, getGroundY());

    // Sun or Moon
    if (t > 0.05 && t < 0.55) {
        const sunProgress = (t - 0.05) / 0.5;
        const sunX = canvas.width * 0.1 + canvas.width * 0.8 * sunProgress;
        const sunY = getGroundY() * 0.2 + Math.sin(sunProgress * Math.PI) * (-getGroundY() * 0.5 + getGroundY() * 0.3);
        const actualSunY = getGroundY() * 0.6 - Math.sin(sunProgress * Math.PI) * getGroundY() * 0.4;

        ctx.beginPath();
        ctx.arc(sunX, actualSunY, 25, 0, Math.PI * 2);
        ctx.fillStyle = '#FFD700';
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 30;
        ctx.fill();
        ctx.shadowBlur = 0;
    } else if (t > 0.55 || t < 0.05) {
        const moonT = t > 0.55 ? (t - 0.55) / 0.5 : (t + 0.45) / 0.5;
        const moonX = canvas.width * 0.1 + canvas.width * 0.8 * moonT;
        const moonY = getGroundY() * 0.6 - Math.sin(moonT * Math.PI) * getGroundY() * 0.4;

        ctx.beginPath();
        ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#F0F0FF';
        ctx.shadowColor = '#F0F0FF';
        ctx.shadowBlur = 20;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function drawGround() {
    const groundY = getGroundY();
    const cell = getCellSize();

    // Base ground
    const grad = ctx.createLinearGradient(0, groundY, 0, canvas.height);
    grad.addColorStop(0, '#5a8f3c');
    grad.addColorStop(0.3, '#4a7a2e');
    grad.addColorStop(1, '#3a6420');
    ctx.fillStyle = grad;
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    // Grid lines (subtle)
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let c = 0; c <= state.gridCols; c++) {
        const x = c * cell.w;
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let r = 0; r <= state.gridRows; r++) {
        const y = groundY + r * cell.h;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Soil patches based on moisture
    const moisture = state.environment.moisture / 100;
    for (let r = 0; r < state.gridRows; r++) {
        for (let c = 0; c < state.gridCols; c++) {
            const pos = getCellPos(r, c);
            const soilDark = Math.random() * 0.05 + moisture * 0.15;
            ctx.fillStyle = `rgba(30, 20, 10, ${soilDark})`;
            ctx.fillRect(pos.x - cell.w/2 + 2, pos.y - cell.h/2 + 2, cell.w - 4, cell.h - 4);
        }
    }
}

function drawPlantSVG(plant, x, y, cellW, cellH) {
    const species = PLANT_DB.find(p => p.id === plant.species);
    if (!species) return;

    const growth = Math.min(plant.growth, 1);
    const size = growth * species.maxSize;
    const scale = Math.min(cellW, cellH) * 0.4 * size;
    const healthAlpha = 0.4 + plant.health * 0.6;
    const wobble = Math.sin(Date.now() / 1000 + x + y) * 2 * growth;

    ctx.save();
    ctx.translate(x + wobble * 0.3, y);
    ctx.globalAlpha = healthAlpha;

    // Stem
    const stemH = scale * 1.2;
    ctx.strokeStyle = species.stemColor;
    ctx.lineWidth = 2 + growth * 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(wobble, -stemH * 0.5, wobble * 0.5, -stemH);
    ctx.stroke();

    // Leaves (if growth > 0.3)
    if (growth > 0.3) {
        const leafSize = scale * 0.4;
        for (let i = 0; i < Math.floor(growth * 4); i++) {
            const ly = -stemH * (0.3 + i * 0.2);
            const side = i % 2 === 0 ? 1 : -1;
            ctx.fillStyle = species.color;
            ctx.beginPath();
            ctx.ellipse(wobble * (1 - i*0.2) * 0.5 + side * leafSize * 0.5, ly,
                        leafSize, leafSize * 0.4, side * 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Flower/top (if growth > 0.6)
    if (growth > 0.6) {
        const topY = -stemH;
        const flowerSize = scale * 0.5 * (growth - 0.4);

        if (species.rarity === 'legendary') {
            // Glowing effect for legendary
            ctx.shadowColor = species.petalColor;
            ctx.shadowBlur = 15 + Math.sin(Date.now() / 500) * 5;
        }

        // Petals
        const petalCount = species.rarity === 'common' ? 5 : species.rarity === 'uncommon' ? 6 : 8;
        for (let p = 0; p < petalCount; p++) {
            const angle = (p / petalCount) * Math.PI * 2 + Date.now() / 3000;
            const px = Math.cos(angle) * flowerSize;
            const py = Math.sin(angle) * flowerSize + topY;
            ctx.fillStyle = species.petalColor;
            ctx.beginPath();
            ctx.ellipse(wobble * 0.5 + px, py, flowerSize * 0.5, flowerSize * 0.3, angle, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center
        ctx.fillStyle = species.color;
        ctx.beginPath();
        ctx.arc(wobble * 0.5, topY, flowerSize * 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
    }

    // Health indicator (if low)
    if (plant.health < 0.4) {
        ctx.fillStyle = `rgba(255, 100, 50, ${0.6 - plant.health})`;
        ctx.font = `${12 + scale * 0.3}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('⚠', 0, -stemH - 15);
    }

    ctx.restore();
}

function drawPlants() {
    for (const plant of state.plants) {
        const pos = getCellPos(plant.row, plant.col);
        const cell = getCellSize();
        drawPlantSVG(plant, pos.x, pos.y + cell.h * 0.3, cell.w, cell.h);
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
        ctx.fillStyle = notif.color || '#fff';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(notif.text, notif.x, y);
        ctx.globalAlpha = 1;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSky();
    drawGround();
    drawPlants();
    drawNotifications();
}

// --- Simulation Logic ---

function checkConditions(species, env) {
    const c = species.conditions;
    let score = 0;
    let total = 0;

    for (const key of ['sunlight', 'moisture', 'temperature', 'nutrients']) {
        const val = key === 'temperature' ? env[key] : env[key];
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
    // Find empty cells
    const emptyCells = [];
    for (let r = 0; r < state.gridRows; r++) {
        for (let c = 0; c < state.gridCols; c++) {
            if (!state.grid[r][c]) emptyCells.push({ r, c });
        }
    }
    if (emptyCells.length === 0) return;

    // Check which species could grow in current conditions
    const candidates = [];
    for (const species of PLANT_DB) {
        const score = checkConditions(species, state.environment);
        if (score > 0.3) {
            let weight = score * 10;
            // Rarity affects spawn chance
            if (species.rarity === 'common') weight *= 3;
            else if (species.rarity === 'uncommon') weight *= 1.5;
            else if (species.rarity === 'rare') weight *= 0.6;
            else if (species.rarity === 'epic') weight *= 0.2;
            else if (species.rarity === 'legendary') weight *= 0.05;

            candidates.push({ species, weight, score });
        }
    }

    if (candidates.length === 0) return;

    // Weighted random selection
    const totalWeight = candidates.reduce((s, c) => s + c.weight, 0);
    let rand = Math.random() * totalWeight;
    let chosen = candidates[0];
    for (const c of candidates) {
        rand -= c.weight;
        if (rand <= 0) { chosen = c; break; }
    }

    // Pick random empty cell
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

    // Discovery check
    if (!state.discoveredSpecies.has(chosen.species.id)) {
        state.discoveredSpecies.add(chosen.species.id);
        const pos = getCellPos(cell.r, cell.c);
        const rarityColor = RARITY_COLORS[chosen.species.rarity];
        state.notifications.push({
            text: `✨ 새 발견! ${chosen.species.name} (${RARITY_NAMES[chosen.species.rarity]})`,
            x: pos.x,
            y: pos.y - 20,
            color: rarityColor,
            time: Date.now()
        });
        addChatMessage('system', `✨ 새로운 종 발견: ${chosen.species.emoji} ${chosen.species.name} [${RARITY_NAMES[chosen.species.rarity]}]`);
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

        // Growth
        if (score > 0) {
            plant.growth = Math.min(1, plant.growth + species.growthRate * score * dt * 0.01);
        }

        // Health
        if (score > 0.3) {
            plant.health = Math.min(1, plant.health + dt * 0.005);
        } else if (score > 0) {
            plant.health -= dt * 0.01;
        } else {
            plant.health -= dt * 0.03;
        }

        plant.age += dt;

        // Competition - nearby plants reduce health if overcrowded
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

        // Death
        if (plant.health <= 0) {
            const pos = getCellPos(plant.row, plant.col);
            state.notifications.push({
                text: `💀 ${species.name} 시들음`,
                x: pos.x, y: pos.y - 20,
                color: '#ff6666',
                time: Date.now()
            });
            state.grid[plant.row][plant.col] = null;
            state.plants.splice(i, 1);
        }
    }
}

function updateSimulation(dt) {
    if (state.speed === 0) return;

    const scaledDt = dt * state.speed;

    // Time progression
    state.timeOfDay += scaledDt * 0.0003;
    if (state.timeOfDay >= 1) {
        state.timeOfDay -= 1;
        state.day++;
        updateTimeDisplay();
    }

    // Spawn new plants periodically
    state.spawnCooldown -= scaledDt;
    if (state.spawnCooldown <= 0) {
        trySpawnPlant();
        state.spawnCooldown = 3000 / state.speed + Math.random() * 2000;
    }

    updatePlants(scaledDt);
    updateStats();
}

// --- UI Updates ---

function updateTimeDisplay() {
    const t = state.timeOfDay;
    let period;
    if (t < 0.2) period = '새벽';
    else if (t < 0.35) period = '아침';
    else if (t < 0.5) period = '낮';
    else if (t < 0.65) period = '오후';
    else if (t < 0.8) period = '저녁';
    else period = '밤';

    document.getElementById('time-display').textContent = `🌱 ${state.day}일차 - ${period}`;
}

function updateStats() {
    const speciesSet = new Set(state.plants.map(p => p.species));
    document.getElementById('stat-species').textContent = speciesSet.size;
    document.getElementById('stat-total').textContent = state.plants.length;
    document.getElementById('stat-discovered').textContent = `${state.discoveredSpecies.size} / ${PLANT_DB.length}`;

    // Balance calculation
    const counts = {};
    state.plants.forEach(p => { counts[p.species] = (counts[p.species] || 0) + 1; });
    const values = Object.values(counts);
    let balance = '안정';
    if (values.length > 0) {
        const max = Math.max(...values);
        const total = values.reduce((s, v) => s + v, 0);
        const ratio = max / total;
        if (ratio > 0.7) balance = '⚠️ 독점';
        else if (ratio > 0.5) balance = '불균형';
        else if (values.length >= 3) balance = '🌿 다양';
        else balance = '안정';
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
            <div class="almanac-plant-icon" style="font-size: 28px; text-align: center;">${discovered ? species.emoji : '❓'}</div>
            <div class="almanac-info">
                <h4 style="color: ${RARITY_COLORS[species.rarity]}">${discovered ? species.name : '???'} <small style="color: ${RARITY_COLORS[species.rarity]}">[${RARITY_NAMES[species.rarity]}]</small></h4>
                <p>${discovered ? species.description : '아직 발견하지 못한 종입니다...'}</p>
                ${discovered ? `<p style="color: #666; font-size: 10px;">☀${species.conditions.sunlight[0]}-${species.conditions.sunlight[1]}% 💧${species.conditions.moisture[0]}-${species.conditions.moisture[1]}% 🌡${species.conditions.temperature[0]}-${species.conditions.temperature[1]}°C</p>` : ''}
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

    // --- Natural Language Command Parsing ---

    // Water / moisture
    if (lower.includes('물') || lower.includes('수분') || lower.includes('촉촉') || lower.includes('건조')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('촉촉')) {
            const amount = personality.style === 'bold' ? 30 : personality.style === 'lazy' ? 8 : 15;
            const newVal = Math.min(100, env.moisture + amount);
            changeEnvironment('moisture', newVal);
            if (personality.style === 'bold') return `물을 콸콸 줬어요! 💧 (수분 ${env.moisture}% → ${newVal}%) 버섯이 좋아할지도?!`;
            if (personality.style === 'lazy') return `음... 물 좀 줬어요. (수분 ${env.moisture}% → ${newVal}%) 적당하겠죠 뭐...`;
            return `수분을 조심스럽게 올렸어요. (${env.moisture}% → ${newVal}%) 현재 식물들 상태를 보면서 조절할게요.`;
        }
        if (lower.includes('적게') || lower.includes('줄여') || lower.includes('건조') || lower.includes('빼')) {
            const amount = personality.style === 'bold' ? 30 : personality.style === 'lazy' ? 8 : 15;
            const newVal = Math.max(0, env.moisture - amount);
            changeEnvironment('moisture', newVal);
            return `수분을 낮췄어요. (${env.moisture}% → ${newVal}%) 건조한 환경을 좋아하는 식물이 나올 수도 있어요.`;
        }
        return `현재 수분은 ${env.moisture}%예요. 올릴까요, 내릴까요?`;
    }

    // Sunlight
    if (lower.includes('햇빛') || lower.includes('일조') || lower.includes('빛') || lower.includes('태양') || lower.includes('그늘')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('밝')) {
            const amount = personality.style === 'bold' ? 30 : 15;
            const newVal = Math.min(100, env.sunlight + amount);
            changeEnvironment('sunlight', newVal);
            return `일조량을 올렸어요! ☀️ (${env.sunlight}% → ${newVal}%) 해바라기가 좋아할 거예요.`;
        }
        if (lower.includes('적게') || lower.includes('줄여') || lower.includes('어둡') || lower.includes('그늘')) {
            const amount = personality.style === 'bold' ? 30 : 15;
            const newVal = Math.max(0, env.sunlight - amount);
            changeEnvironment('sunlight', newVal);
            return `일조량을 줄였어요. 🌑 (${env.sunlight}% → ${newVal}%) 버섯이나 고사리한테 좋을 거예요.`;
        }
        return `현재 일조량은 ${env.sunlight}%예요.`;
    }

    // Temperature
    if (lower.includes('온도') || lower.includes('따뜻') || lower.includes('추') || lower.includes('더워') || lower.includes('시원') || lower.includes('뜨거')) {
        if (lower.includes('올려') || lower.includes('따뜻') || lower.includes('더워') || lower.includes('뜨겁') || lower.includes('높')) {
            const amount = personality.style === 'bold' ? 10 : 5;
            const newVal = Math.min(45, env.temperature + amount);
            changeEnvironment('temperature', newVal);
            return `온도를 올렸어요! 🌡️ (${env.temperature}°C → ${newVal}°C)`;
        }
        if (lower.includes('내려') || lower.includes('추') || lower.includes('시원') || lower.includes('낮') || lower.includes('차갑')) {
            const amount = personality.style === 'bold' ? 10 : 5;
            const newVal = Math.max(0, env.temperature - amount);
            changeEnvironment('temperature', newVal);
            return `온도를 낮췄어요! ❄️ (${env.temperature}°C → ${newVal}°C)`;
        }
        return `현재 온도는 ${env.temperature}°C예요.`;
    }

    // Nutrients
    if (lower.includes('영양') || lower.includes('비료') || lower.includes('양분') || lower.includes('거름')) {
        if (lower.includes('많이') || lower.includes('더') || lower.includes('올려') || lower.includes('줘')) {
            const amount = personality.style === 'bold' ? 25 : 12;
            const newVal = Math.min(100, env.nutrients + amount);
            changeEnvironment('nutrients', newVal);
            return `영양분을 추가했어요! 🧪 (${env.nutrients}% → ${newVal}%)`;
        }
        return `현재 영양분은 ${env.nutrients}%예요.`;
    }

    // Status report
    if (lower.includes('상태') || lower.includes('어때') || lower.includes('보고') || lower.includes('어떻게') || lower.includes('현재') || lower.includes('리포트')) {
        const speciesSet = new Set(state.plants.map(p => p.species));
        let report = `📊 현재 정원 리포트:\n`;
        report += `• ${state.day}일차, 식물 ${state.plants.length}그루 (${speciesSet.size}종)\n`;
        report += `• 환경: ☀${env.sunlight}% 💧${env.moisture}% 🌡${env.temperature}°C 🧪${env.nutrients}%\n`;
        report += `• 도감: ${state.discoveredSpecies.size}/${PLANT_DB.length}종 발견`;

        if (personality.style === 'lazy') return `음... ${report}\n대충 이래요.`;
        if (personality.style === 'bold') return `${report}\n더 미친 조합 시도해볼까요?!`;
        return `${report}\n필요한 조치가 있으면 말씀해주세요.`;
    }

    // Experiment / try something new
    if (lower.includes('실험') || lower.includes('시도') || lower.includes('새로운') || lower.includes('미친') || lower.includes('극한')) {
        if (personality.style === 'bold') {
            const randomSunlight = Math.floor(Math.random() * 100);
            const randomMoisture = Math.floor(Math.random() * 100);
            const randomTemp = Math.floor(Math.random() * 45);
            changeEnvironment('sunlight', randomSunlight);
            changeEnvironment('moisture', randomMoisture);
            changeEnvironment('temperature', randomTemp);
            return `좋아요!! 전부 랜덤으로 바꿨어요! ☀${randomSunlight}% 💧${randomMoisture}% 🌡${randomTemp}°C 뭐가 나올지 기대되네요!!!`;
        }
        if (personality.style === 'lazy') return `실험은... 귀찮은데... 그냥 영양분이나 좀 올려볼게요.`;
        return `신중하게 한 가지씩 바꿔볼게요. 어떤 환경을 바꿔볼까요?`;
    }

    // Rare plants / discovery
    if (lower.includes('희귀') || lower.includes('전설') || lower.includes('레어') || lower.includes('특별') || lower.includes('에픽') || lower.includes('발견')) {
        const undiscovered = PLANT_DB.filter(p => !state.discoveredSpecies.has(p.id));
        if (undiscovered.length === 0) return `모든 종을 발견했어요! 대단해요! 🎉`;

        const hint = undiscovered[Math.floor(Math.random() * undiscovered.length)];
        const c = hint.conditions;
        let hintText = `아직 ${undiscovered.length}종을 못 찾았어요. 힌트를 드리자면...\n`;
        if (hint.rarity === 'legendary') {
            hintText += `전설급 식물이 있는데... 아주 특별한 조건이 필요해요. `;
            if (personality.style === 'bold') hintText += `극단적인 환경을 시도해보세요!`;
            else hintText += `조건 범위가 매우 좁아요. 정밀하게 조절해보세요.`;
        } else {
            hintText += `"${hint.name}"이(가) 아직인데, `;
            hintText += `☀${c.sunlight[0]}-${c.sunlight[1]}% 근처를 노려보세요.`;
        }
        return hintText;
    }

    // Help
    if (lower.includes('도움') || lower.includes('뭐 해') || lower.includes('할 수 있') || lower.includes('명령') || lower.includes('도와')) {
        return `제가 할 수 있는 것들이에요:\n• "물 많이 줘" - 수분 조절\n• "햇빛 줄여" - 일조량 조절\n• "온도 올려" - 온도 조절\n• "비료 줘" - 영양분 추가\n• "상태 보고" - 정원 리포트\n• "실험 해봐" - 환경 실험\n• "희귀 식물 힌트" - 발견 힌트\n• "정리 해줘" - 죽은 식물 정리\n• 또는 자유롭게 말씀해주세요!`;
    }

    // Cleanup
    if (lower.includes('정리') || lower.includes('치워') || lower.includes('제거') || lower.includes('죽은')) {
        const sick = state.plants.filter(p => p.health < 0.3);
        if (sick.length === 0) return `정원이 깨끗해요! 정리할 게 없어요.`;

        for (const p of sick) {
            state.grid[p.row][p.col] = null;
            const idx = state.plants.indexOf(p);
            if (idx >= 0) state.plants.splice(idx, 1);
        }
        return `약한 식물 ${sick.length}그루를 정리했어요. 새 식물이 자랄 공간이 생겼네요!`;
    }

    // Focus on specific area
    if (lower.includes('집중') || lower.includes('쪽') || lower.includes('구역')) {
        return `정원 전체를 균일하게 관리하고 있어요. 특정 환경을 원하시면 슬라이더를 조절하거나 저한테 말씀해주세요!`;
    }

    // Greeting
    if (lower.includes('안녕') || lower.includes('하이') || lower.includes('반가')) {
        const greetings = personality.greetings;
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // Compliment
    if (lower.includes('잘했') || lower.includes('고마') || lower.includes('최고') || lower.includes('좋아')) {
        if (personality.style === 'bold') return `감사합니다! 더 대담한 거 해볼까요?! 🔥`;
        if (personality.style === 'lazy') return `에헤... 감사요... 😴`;
        return `감사합니다! 사장님 정원을 위해 최선을 다할게요! 🌿`;
    }

    // All-in / extreme
    if (lower.includes('올인') || lower.includes('몰빵') || lower.includes('다') && lower.includes('올려')) {
        changeEnvironment('sunlight', 100);
        changeEnvironment('moisture', 100);
        changeEnvironment('temperature', 40);
        changeEnvironment('nutrients', 100);
        if (personality.style === 'bold') return `좋아요!!! 전부 맥스!!! ☀💧🌡🧪 미쳤다!!! 🔥🔥🔥`;
        if (personality.style === 'lazy') return `에... 이거 괜찮을까요...? 일단 하긴 했는데...`;
        return `⚠️ 모든 수치를 최대로 올렸어요. 극한 환경이라 많은 식물이 힘들어할 수 있어요...`;
    }

    // Balance
    if (lower.includes('균형') || lower.includes('밸런스') || lower.includes('중간') || lower.includes('적당')) {
        changeEnvironment('sunlight', 50);
        changeEnvironment('moisture', 50);
        changeEnvironment('temperature', 22);
        changeEnvironment('nutrients', 50);
        return `모든 환경을 중간 값으로 맞췄어요. ☀50% 💧50% 🌡22°C 🧪50% 균형 잡힌 환경이에요!`;
    }

    // Default
    const defaults = [
        `음, "${userText}"... 환경 조절이 필요하시면 구체적으로 말씀해주세요!`,
        `이해했어요. 정원에 변화를 주고 싶으시면 "물 더 줘"나 "햇빛 줄여" 같이 말해주세요!`,
        `네! "도움" 이라고 치시면 제가 할 수 있는 것들을 보여드릴게요.`,
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
}

function changeEnvironment(key, value) {
    state.environment[key] = value;
    // Update slider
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

// Sliders
['sunlight', 'moisture', 'temperature', 'nutrients'].forEach(key => {
    const slider = document.getElementById(`slider-${key}`);
    slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        state.environment[key] = val;
        updateSliderDisplay(key, val);
    });
});

// Chat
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

    // Agent responds with delay based on personality
    const agent = AGENTS[state.currentAgent];
    const delay = agent.personality.actionDelay * 500 + Math.random() * 300;

    setTimeout(() => {
        const response = getAgentResponse(text);
        addChatMessage('agent', response);
    }, delay);
}

// Agent selection
document.getElementById('agent-select').addEventListener('change', (e) => {
    state.currentAgent = e.target.value;
    const agent = AGENTS[state.currentAgent];
    document.getElementById('agent-name').textContent = agent.name;
    document.getElementById('agent-desc').textContent = agent.desc;
    document.getElementById('agent-avatar').textContent = agent.emoji;
    document.getElementById('agent-avatar').style.background = agent.color;

    addChatMessage('system', `정원사가 ${agent.name}(으)로 바뀌었어요!`);
    setTimeout(() => {
        const greetings = agent.personality.greetings;
        addChatMessage('agent', greetings[Math.floor(Math.random() * greetings.length)]);
    }, 500);
});

// Almanac
document.getElementById('almanac-btn').addEventListener('click', toggleAlmanac);

// Speed controls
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
    addChatMessage('system', '🌱 살아있는 정원에 오신 것을 환영합니다!');
    addChatMessage('system', '환경을 설정하고 정원사에게 지시를 내려보세요.');

    const agent = AGENTS[state.currentAgent];
    setTimeout(() => {
        addChatMessage('agent', agent.personality.greetings[0]);
    }, 800);

    updateAlmanac();
    requestAnimationFrame(gameLoop);
}

init();

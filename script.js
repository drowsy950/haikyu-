// ==========================================
// 1. 卡池資料庫 (共 69 張，總機率剛好 100%)
// ==========================================
const cardData = [
    // --- UR 等級 ---
    { id: "UR01", rarity: "UR", name: "日向 翔陽", img: "img/UR01.webp", className: "card-ur", chance: 0.16, cardNumber: "HV-P01-002", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "UR02", rarity: "UR", name: "影山 飛雄", img: "img/UR02.webp", className: "card-ur", chance: 0.16, cardNumber: "HV-P01-006", type: "Character", school: "烏野·1年", position: "S"},
    { id: "UR03", rarity: "UR", name: "孤爪 研磨", img: "img/UR03.webp", className: "card-ur", chance: 0.17, cardNumber: "HV-P01-018", type: "Character", school: "音駒·2年", position: "S"},
    { id: "UR04", rarity: "UR", name: "黒尾 鉄朗", img: "img/UR04.webp", className: "card-ur", chance: 0.17, cardNumber: "HV-P01-021", type: "Character", school: "音駒·3年", position: "MB"},
    { id: "UR05", rarity: "UR", name: "及川 徹", img: "img/UR05.webp", className: "card-ur", chance: 0.17, cardNumber: "HV-P01-033", type: "Character", school: "青葉城西·3年", position: "S"},
    { id: "UR06", rarity: "UR", name: "木兎 光太郎", img: "img/UR06.webp", className: "card-ur", chance: 0.17, cardNumber: "HV-P01-043", type: "Character", school: "梟谷·3年", position: "WS"},

    // --- SSR 等級 ---
    { id: "SSR01", rarity: "SSR", name: "月島 蛍", img: "img/SSR01.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-008", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "SSR02", rarity: "SSR", name: "月島 蛍", img: "img/SSR02.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-008", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "SSR03", rarity: "SSR", name: "夜久 衛輔", img: "img/SSR03.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-023", type: "Character", school: "音駒·3年", position: "Li"},
    { id: "SSR04", rarity: "SSR", name: "夜久 衛輔", img: "img/SSR04.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-023", type: "Character", school: "音駒·3年", position: "Li"},
    { id: "SSR05", rarity: "SSR", name: "岩泉 一", img: "img/SSR05.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-035", type: "Character", school: "青葉城西·3年", position: "WS"},
    { id: "SSR06", rarity: "SSR", name: "岩泉 一", img: "img/SSR06.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-035", type: "Character", school: "青葉城西·3年", position: "WS"},
    { id: "SSR07", rarity: "SSR", name: "赤葦 京治", img: "img/SSR07.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-045", type: "Character", school: "梟谷·2年", position: "S"},
    { id: "SSR08", rarity: "SSR", name: "赤葦 京治", img: "img/SSR08.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-045", type: "Character", school: "梟谷·2年", position: "S"},
    { id: "SSR09", rarity: "SSR", name: "牛島 若利", img: "img/SSR09.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-056", type: "Character", school: "白鳥沢·3年", position: "WS"},
    { id: "SSR10", rarity: "SSR", name: "牛島 若利", img: "img/SSR10.webp", className: "card-ssr", chance: 0.4, cardNumber: "HV-P01-056", type: "Character", school: "白鳥沢·3年", position: "WS"},

    // --- SR 等級 ---
    { id: "SR01", rarity: "SR", name: "1stテンポの同時多発位置差攻撃", img: "img/SR01.webp", className: "card-sr", chance: 1, cardNumber: "HV-P01-083", type: "Event", school: "音駒", position: "-"},
    { id: "SR02", rarity: "SR", name: '"指揮者"が代われば "音"が変わる', img: "img/SR02.webp", className: "card-sr", chance: 1, cardNumber: "HV-P01-086", type: "Event", school: "青葉城西", position: "-"},
    { id: "SR03", rarity: "SR", name: '—"その瞬間"が 有るか、 無いかだ', img: "img/SR03.webp", className: "card-sr", chance: 1, cardNumber: "HV-P01-090", type: "Event", school: "梟谷", position: "-"},
    { id: "SR04", rarity: "SR", name: "今年は面白くなりそうだな", img: "img/SR04.webp", className: "card-sr", chance: 1, cardNumber: "HV-P01-092", type: "Event", school: "-", position: "-"},
    { id: "SR05", rarity: "SR", name: "誰だろうと受けて立つ", img: "img/SR05.webp", className: "card-sr", chance: 1, cardNumber: "HV-P01-093", type: "Event", school: "-", position: "-"},
    { id: "SR06", rarity: "SR", name: "澤村 大地", img: "img/SR06.webp", className: "card-sr", chance: 1, cardNumber: "HV-D01-008", type: "Character", school: "烏野·3年", position: "WS"},
    { id: "SR07", rarity: "SR", name: "菅原 孝支", img: "img/SR07.webp", className: "card-sr", chance: 1, cardNumber: "HV-D01-009", type: "Character", school: "烏野·3年", position: "S"},
    { id: "SR08", rarity: "SR", name: "東峰 旭", img: "img/SR08.webp", className: "card-sr", chance: 1, cardNumber: "HV-D01-010", type: "Character", school: "烏野·3年", position: "WS"},
    { id: "SR09", rarity: "SR", name: "日向 翔陽", img: "img/SR09.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-002", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "SR10", rarity: "SR", name: "影山 飛雄", img: "img/SR10.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-004", type: "Character", school: "烏野·1年", position: "S"},
    { id: "SR11", rarity: "SR", name: "月島 蛍", img: "img/SR11.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-005", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "SR12", rarity: "SR", name: "山口 忠", img: "img/SR12.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-006", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "SR13", rarity: "SR", name: "西谷 夕", img: "img/SR13.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-007", type: "Character", school: "烏野·2年", position: "Li"},
    { id: "SR14", rarity: "SR", name: "田中 龍之介", img: "img/SR14.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-008", type: "Character", school: "烏野·2年", position: "WS"},
    { id: "SR15", rarity: "SR", name: "縁下 力", img: "img/SR15.webp", className: "card-sr", chance: 1, cardNumber: "HVBP-009", type: "Character", school: "烏野·2年", position: "WS"},

    // --- R 等級 ---
    { id: "R01", rarity: "R", name: "孤爪 研磨", img: "img/R01.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D02-001", type: "Character", school: "音駒·2年", position: "S"},
    { id: "R02", rarity: "R", name: "黒尾 鉄朗", img: "img/R02.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D02-002", type: "Character", school: "音駒·3年", position: "MB"},
    { id: "R03", rarity: "R", name: "夜久 衛輔", img: "img/R03.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D02-003", type: "Character", school: "音駒·3年", position: "Li"},
    { id: "R04", rarity: "R", name: "灰羽 リエーフ", img: "img/R04.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D02-004", type: "Character", school: "音駒·1年", position: "MB"},
    { id: "R05", rarity: "R", name: "日向 翔陽", img: "img/R05.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D01-001", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "R06", rarity: "R", name: "影山 飛雄", img: "img/R06.webp", className: "card-r", chance: 1.67, cardNumber: "HV-D01-002", type: "Character", school: "烏野·1年", position: "S"},
    { id: "R07", rarity: "R", name: "日向 翔陽", img: "img/R07.webp", className: "card-r", chance: 1.67, cardNumber: "HV-PR-003", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "R08", rarity: "R", name: "影山 飛雄", img: "img/R08.webp", className: "card-r", chance: 1.67, cardNumber: "HV-PR-004", type: "Character", school: "烏野·1年", position: "S"},
    { id: "R09", rarity: "R", name: "青根 高伸", img: "img/R09.webp", className: "card-r", chance: 1.67, cardNumber: "HV-P01-054", type: "Character", school: "伊達工業·2年", position: "MB"},
    { id: "R10", rarity: "R", name: "二口 堅治", img: "img/R10.webp", className: "card-r", chance: 1.67, cardNumber: "HV-P01-055", type: "Character", school: "伊達工業·2年", position: "WS"},
    { id: "R11", rarity: "R", name: "天童 覚", img: "img/R11.webp", className: "card-r", chance: 1.67, cardNumber: "HV-P01-057", type: "Character", school: "白鳥沢·3年", position: "MB"},
    { id: "R12", rarity: "R", name: "五色 工", img: "img/R12.webp", className: "card-r", chance: 1.67, cardNumber: "HV-P01-058", type: "Character", school: "白鳥沢·1年", position: "WS"},
    { id: "R13", rarity: "R", name: "照島 遊児", img: "img/R13.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-061", type: "Character", school: "条善寺·2年", position: "WS"},
    { id: "R14", rarity: "R", name: "中島 猛", img: "img/R14.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-062", type: "Character", school: "和久谷南·3年", position: "WS"},
    { id: "R15", rarity: "R", name: "宮 侑", img: "img/R15.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-063", type: "Character", school: "稲荷崎·2年", position: "S"},
    { id: "R16", rarity: "R", name: "宮 治", img: "img/R16.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-064", type: "Character", school: "稲荷崎·2年", position: "WS"},
    { id: "R17", rarity: "R", name: "北 信介", img: "img/R17.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-065", type: "Character", school: "稲荷崎·3年", position: "WS"},
    { id: "R18", rarity: "R", name: "十和田 良樹", img: "img/R18.webp", className: "card-r", chance: 1.66, cardNumber: "HV-P01-059", type: "Character", school: "扇南·2年", position: "WS"},

    // --- N 等級 ---
    { id: "N01", rarity: "N", name: "牛島・五色", img: "img/N01.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-018", type: "Character", school: "白鳥沢·3年, 白鳥沢·1年", position: "WS"},
    { id: "N02", rarity: "N", name: "金田一・国見", img: "img/N02.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-017", type: "Character", school: "青葉城西·1年", position: "MB,WS"},
    { id: "N03", rarity: "N", name: "月島・山口", img: "img/N03.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-016", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "N04", rarity: "N", name: "及川・岩泉", img: "img/N04.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-015", type: "Character", school: "北川第一中·3年", position: "S,WS"},
    { id: "N05", rarity: "N", name: "孤爪・黒尾", img: "img/N05.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-014", type: "Character", school: "音駒·2年, 音駒·3年", position: "S,MB"},
    { id: "N06", rarity: "N", name: "木兎・赤葦", img: "img/N06.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-013", type: "Character", school: "梟谷·3年, 梟谷·2年", position: "WS,S"},
    { id: "N07", rarity: "N", name: "日向・影山", img: "img/N07.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-012", type: "Character", school: "烏野·1年", position: "MB,S"},
    { id: "N08", rarity: "N", name: "及川・岩泉", img: "img/N08.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-009", type: "Character", school: "青葉城西·3年", position: "S,WS"},
    { id: "N09", rarity: "N", name: "日向 翔陽", img: "img/N09.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-010", type: "Character", school: "烏野·1年", position: "MB"},
    { id: "N10", rarity: "N", name: "孤爪 研磨", img: "img/N10.webp", className: "card-n", chance: 2.5, cardNumber: "HV-PR-011", type: "Character", school: "音駒·2年", position: "S"},
    { id: "N11", rarity: "N", name: "大将 優", img: "img/N11.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-071", type: "Character", school: "戸美·3年", position: "WS"},
    { id: "N12", rarity: "N", name: "二口 堅治", img: "img/N12.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-055", type: "Character", school: "伊達工業·2年", position: "WS"},
    { id: "N13", rarity: "N", name: "青根 高伸", img: "img/N13.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-054", type: "Character", school: "伊達工業·2年", position: "MB"},
    { id: "N14", rarity: "N", name: "木葉 秋紀", img: "img/N14.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-048", type: "Character", school: "梟谷·3年", position: "WS"},
    { id: "N15", rarity: "N", name: "福永 招平", img: "img/N15.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-029", type: "Character", school: "音駒·2年", position: "WS"},
    { id: "N16", rarity: "N", name: "海 信行", img: "img/N16.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-027", type: "Character", school: "音駒·3年", position: "WS"},
    { id: "N17", rarity: "N", name: "菅原 孝支", img: "img/N17.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-015", type: "Character", school: "烏野·3年", position: "S"},
    { id: "N18", rarity: "N", name: "澤村 大地", img: "img/N18.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-014", type: "Character", school: "烏野·3年", position: "WS"},
    { id: "N19", rarity: "N", name: "田中 龍之介", img: "img/N19.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-012", type: "Character", school: "烏野·2年", position: "WS"},
    { id: "N20", rarity: "N", name: "西谷 夕", img: "img/N20.webp", className: "card-n", chance: 2.5, cardNumber: "HV-P01-011", type: "Character", school: "烏野·2年", position: "Li"}
];


// ==========================================
// 2. 存檔與背包系統 (自動讀取 LocalStorage)
// ==========================================
let userInventory = JSON.parse(localStorage.getItem('haikyuuInventory')) || {};

function saveInventory() {
    localStorage.setItem('haikyuuInventory', JSON.stringify(userInventory));
}

function addCardToInventory(cardId) {
    if (userInventory[cardId]) {
        userInventory[cardId]++;
    } else {
        userInventory[cardId] = 1;
    }
    saveInventory();
}


// ==========================================
// 3. 核心抽卡引擎
// ==========================================
function getRandomCard() {
    let rand = Math.random() * 100;
    let cumulativeChance = 0;
    for (let card of cardData) {
        cumulativeChance += card.chance;
        if (rand <= cumulativeChance) return card;
    }
    return cardData[cardData.length - 1]; 
}


// ==========================================
// 4. 渲染引擎 (包含發牌與 3D 卡背)
// ==========================================
function renderCards(cardsArray) {
    const displayArea = document.getElementById('display-area');
    const actionBar = document.getElementById('action-bar');

    if (cardsArray.length > 1) {
        actionBar.style.display = 'block';
    } else {
        actionBar.style.display = 'none';
    }

    let htmlContent = "";

    cardsArray.forEach((card, index) => {
        let delay = index * 0.1; 
        
        htmlContent += `
            <div class="card-container ${card.className}" style="animation-delay: ${delay}s" onclick="handleCardClick(this, '${card.id}')">
                <div class="card-inner">
                    <div class="card-back">
                        <img src="img/back.png" alt="卡背" onerror="this.src='https://via.placeholder.com/150x220/222222/FFFFFF?text=卡背'">
                    </div>
                    <div class="card-front">
                        <div class="rarity-badge">${card.rarity}</div>
                        <img src="${card.img}" alt="${card.name}" onerror="this.src='https://via.placeholder.com/150x120?text=圖片錯誤'">
                        <div class="card-name">${card.name}</div>
                    </div>
                </div>
            </div>
        `;
    });

    displayArea.innerHTML = htmlContent;
}


// ==========================================
// 5. 點擊卡片與翻牌邏輯
// ==========================================
function handleCardClick(cardElement, cardId) {
    if (!cardElement.classList.contains('flipped')) {
        cardElement.classList.add('flipped');
    } else {
        showCardDetail(cardId);
    }
}

function flipAll() {
    const unflippedCards = document.querySelectorAll('.card-container:not(.flipped)');
    unflippedCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('flipped');
        }, index * 100); 
    });
    document.getElementById('action-bar').style.display = 'none';
}


// ==========================================
// 6. 按鈕功能 (單抽 / 十連抽)
// ==========================================
function drawOne() { 
    const resultCard = getRandomCard();
    addCardToInventory(resultCard.id);
    renderCards([resultCard]); 
}

function drawTen() {
    const results = [];
    for (let i = 0; i < 10; i++) {
        const card = getRandomCard();
        results.push(card);
        addCardToInventory(card.id);
    }
    renderCards(results); 
}


// ==========================================
// 7. 彈出視窗功能：卡牌圖鑑 (查詢系統)
// ==========================================
function openSearchModal() {
    document.getElementById('search-modal').style.display = 'flex';
    filterCards(); // 打開時預設顯示全部
}

function closeSearchModal() {
    document.getElementById('search-modal').style.display = 'none';
}

function filterCards() {
    // 取得所有篩選器的值
    const keyword = document.getElementById('filter-keyword').value.toLowerCase();
    const rarity = document.getElementById('filter-rarity').value;
    const type = document.getElementById('filter-type').value.toLowerCase();
    const school = document.getElementById('filter-school').value;
    const grade = document.getElementById('filter-grade').value;
    const position = document.getElementById('filter-position').value;

    // 進行過濾
    const results = cardData.filter(card => {
        // 1. 關鍵字搜尋 (配對名稱或卡片編號)
        const matchKeyword = card.name.toLowerCase().includes(keyword) || 
                             (card.cardNumber && card.cardNumber.toLowerCase().includes(keyword));
        
        // 2. 稀有度
        const matchRarity = rarity === "ALL" || card.rarity === rarity;
        
        // 3. 類型 (統一轉小寫比對)
        const matchType = type === "ALL" || (card.type && card.type.toLowerCase() === type);
        
        // 4. 學校 (處理字串包含即可，因為原資料含有如 "烏野·1年")
        // 特別處理条善寺/條善寺可能的繁簡問題
        const matchSchool = school === "ALL" || 
                            (card.school && (card.school.includes(school) || (school === "条善寺" && card.school.includes("條善寺"))));
        
        // 5. 年級
        const matchGrade = grade === "ALL" || (card.school && card.school.includes(grade));
        
        // 6. 場上位置
        const matchPosition = position === "ALL" || (card.position && card.position.includes(position));

        return matchKeyword && matchRarity && matchType && matchSchool && matchGrade && matchPosition;
    });

    // 渲染過濾結果
    const resultList = document.getElementById('search-result-list');
    document.getElementById('search-count').innerText = results.length;
    
    let htmlContent = "";
    if (results.length === 0) {
        htmlContent = `<p style="width: 100%; text-align: center; color: #888; padding: 20px;">找不到符合條件的卡片</p>`;
    } else {
        for (let card of results) {
            htmlContent += `
                <li class="pool-card-item" onclick="showCardDetail('${card.id}')">
                    <img src="${card.img}" alt="${card.name}" onerror="this.src='https://via.placeholder.com/45x65?text=圖'">
                    <div class="pool-card-info">
                        <span class="pool-card-name">${card.name}</span>
                        <span style="font-size: 0.8rem; color: #666;">${card.cardNumber || ''} | ${card.school || ''}</span>
                    </div>
                </li>`;
        }
    }
    resultList.innerHTML = htmlContent;
}


// ==========================================
// 8. 彈出視窗功能：卡池一覽 
// ==========================================
function showPool() {
    const poolList = document.getElementById('pool-list');
    const rarities = ["UR", "SSR", "SR", "R", "N"];
    let htmlContent = "<h2>卡池一覽與機率</h2>";
    
    for (let rarity of rarities) {
        const cardsInTier = cardData.filter(card => card.rarity === rarity);
        if (cardsInTier.length > 0) {
            const totalChance = cardsInTier.reduce((sum, card) => sum + card.chance, 0).toFixed(2);
            htmlContent += `
                <div class="pool-tier">
                    <h3 style="color: var(--${rarity.toLowerCase()}-color, #333)">${rarity} 級 (總機率: ${totalChance}%)</h3>
                    <ul>`;
            for (let card of cardsInTier) {
                htmlContent += `
                    <li class="pool-card-item" onclick="showCardDetail('${card.id}')">
                        <img src="${card.img}" alt="${card.name}" onerror="this.src='https://via.placeholder.com/45x65?text=圖'">
                        <div class="pool-card-info">
                            <span class="pool-card-name">${card.name}</span>
                            <span class="pool-card-chance">機率: ${card.chance}%</span>
                        </div>
                    </li>`;
            }
            htmlContent += `</ul></div>`;
        }
    }
    poolList.innerHTML = htmlContent;
    document.getElementById('pool-modal').style.display = 'flex';
}
function closePool() { document.getElementById('pool-modal').style.display = 'none'; }


// ==========================================
// 9. 彈出視窗功能：卡牌背包 
// ==========================================
function showInventory() {
    const inventoryList = document.getElementById('inventory-list');
    const rarities = ["UR", "SSR", "SR", "R", "N"];
    
    let totalOwnedTypes = Object.keys(userInventory).length;
    let totalCards = cardData.length;
    let totalCardCount = Object.values(userInventory).reduce((sum, count) => sum + count, 0);
    
    let htmlContent = `
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 20px; border-bottom: 2px solid #eee; padding-bottom: 10px;">
            <div>
                <h2 style="margin: 0 0 10px 0;">卡牌背包</h2>
                <p style="margin: 0; color: #666; font-weight: bold;">
                    圖鑑收集率: ${totalOwnedTypes} / ${totalCards} | 總共收藏了 ${totalCardCount} 張卡片
                </p>
            </div>
            <button onclick="clearInventory()" class="clear-btn">清空背包</button>
        </div>
    `;
    
    if (totalOwnedTypes === 0) {
        htmlContent += `<p style="text-align:center; color:#888; font-size:1.1rem; padding: 30px;">背包空空如也，快點擊上方的按鈕抽卡吧！</p>`;
    } else {
        for (let rarity of rarities) {
            const ownedCardsInTier = cardData.filter(card => card.rarity === rarity && userInventory[card.id]);
            
            if (ownedCardsInTier.length > 0) {
                htmlContent += `
                    <div class="pool-tier">
                        <h3 style="color: var(--${rarity.toLowerCase()}-color, #333)">${rarity} 級</h3>
                        <ul>`;
                        
                for (let card of ownedCardsInTier) {
                    let count = userInventory[card.id]; 
                    let stackHtml = '<div class="card-stack-container">';
                    let visualCount = Math.min(count, 3);
                    
                    for (let i = 1; i <= visualCount; i++) {
                        stackHtml += `
                            <img src="${card.img}" 
                                 class="stacked-card card-${i}" 
                                 alt="${card.name}" 
                                 onerror="this.src='https://via.placeholder.com/45x65?text=圖'">
                        `;
                    }
                    stackHtml += '</div>';

                    htmlContent += `
                        <li class="pool-card-item" onclick="showCardDetail('${card.id}')">
                            ${stackHtml}
                            <div class="pool-card-info">
                                <span class="pool-card-name">${card.name}</span>
                                <span class="inventory-count-badge badge-${rarity.toLowerCase()}">擁有: ${count} 張</span>
                            </div>
                        </li>`;
                }
                htmlContent += `</ul></div>`;
            }
        }
    }
    
    inventoryList.innerHTML = htmlContent;
    document.getElementById('inventory-modal').style.display = 'flex';
}
function closeInventory() { document.getElementById('inventory-modal').style.display = 'none'; }


// ==========================================
// 10. 彈出視窗功能：卡牌詳情
// ==========================================
function showCardDetail(cardId) {
    const card = cardData.find(c => c.id === cardId);
    if (card) {
        document.getElementById('detail-img').src = card.img;
        document.getElementById('detail-name').innerText = card.name;
        document.getElementById('detail-id').innerText = card.cardNumber || "無資料";
        document.getElementById('detail-type').innerText = card.type || "無資料";
        document.getElementById('detail-rarity').innerText = card.rarity;
        document.getElementById('detail-school').innerText = card.school || "無資料";
        document.getElementById('detail-position').innerText = card.position || "無資料";

        const imgBox = document.getElementById('detail-img-box');
        imgBox.className = 'detail-img-box'; 
        imgBox.classList.add(`bg-${card.rarity.toLowerCase()}`);

        document.getElementById('detail-modal').style.display = 'flex';
    }
}
function closeDetail() { document.getElementById('detail-modal').style.display = 'none'; }


// ==========================================
// 11. 斷捨離：清空背包功能
// ==========================================
function clearInventory() {
    if (confirm("確定要清空所有辛苦抽到的卡片嗎？這個動作無法復原喔！")) {
        localStorage.removeItem('haikyuuInventory'); 
        userInventory = {}; 
        showInventory(); 
    }
}
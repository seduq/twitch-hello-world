// Banco de cenários com diferenças entre imagens reais e AI
const SCENARIOS = [
    {
        theme: 'Retrato de Pessoa',
        realImage: 'A',
        differences: [
            { icon: '👁️', text: 'Imagem B: Íris dos olhos com padrões irreais e muito simétricos' },
            { icon: '✋', text: 'Imagem B: Dedos com proporções estranhas, 6 dedos na mão esquerda' },
            { icon: '💇', text: 'Imagem B: Cabelo com textura artificial e mechas "derretidas"' },
            { icon: '👂', text: 'Imagem B: Orelhas com anatomia inconsistente' },
            { icon: '🦷', text: 'Imagem B: Dentes perfeitamente uniformes de forma não natural' }
        ]
    },
    {
        theme: 'Paisagem Urbana',
        realImage: 'B',
        differences: [
            { icon: '🏢', text: 'Imagem A: Janelas de prédios com padrões impossíveis' },
            { icon: '🚗', text: 'Imagem A: Carros com logos de marcas inexistentes e distorcidos' },
            { icon: '📝', text: 'Imagem A: Placas de rua com texto ilegível e sem sentido' },
            { icon: '🌳', text: 'Imagem A: Árvores com simetria perfeita não natural' },
            { icon: '💡', text: 'Imagem A: Postes de luz fundindo com o fundo' }
        ]
    },
    {
        theme: 'Restaurante',
        realImage: 'A',
        differences: [
            { icon: '🍕', text: 'Imagem B: Comida com texturas "derretidas" e irreais' },
            { icon: '🍴', text: 'Imagem B: Talheres com formatos geometricamente impossíveis' },
            { icon: '🪑', text: 'Imagem B: Cadeiras ao fundo com pernas desproporcionais' },
            { icon: '📋', text: 'Imagem B: Menu com texto completamente ilegível' },
            { icon: '👥', text: 'Imagem B: Pessoas ao fundo com rostos borrados e distorcidos' }
        ]
    },
    {
        theme: 'Animais',
        realImage: 'B',
        differences: [
            { icon: '🐾', text: 'Imagem A: Patas com número incorreto de dedos (5 em vez de 4)' },
            { icon: '👀', text: 'Imagem A: Olhos com reflexos inconsistentes' },
            { icon: '🦴', text: 'Imagem A: Anatomia das articulações incorreta' },
            { icon: '🎨', text: 'Imagem A: Pelagem com padrões repetitivos artificiais' },
            { icon: '🌿', text: 'Imagem A: Vegetação ao fundo fundindo com o animal' }
        ]
    },
    {
        theme: 'Evento Social',
        realImage: 'A',
        differences: [
            { icon: '👔', text: 'Imagem B: Roupas com estampas que não fazem sentido' },
            { icon: '💍', text: 'Imagem B: Joias com formas geometricamente impossíveis' },
            { icon: '🖼️', text: 'Imagem B: Quadros na parede com imagens distorcidas' },
            { icon: '✋', text: 'Imagem B: Mãos entrelaçadas com dedos extras' },
            { icon: '🎭', text: 'Imagem B: Expressões faciais ligeiramente não naturais' }
        ]
    },
    {
        theme: 'Escritório',
        realImage: 'B',
        differences: [
            { icon: '⌨️', text: 'Imagem A: Teclado com teclas fundidas e sem letras legíveis' },
            { icon: '🖱️', text: 'Imagem A: Mouse com formato anatomicamente estranho' },
            { icon: '📱', text: 'Imagem A: Tela do celular com interface impossível' },
            { icon: '📚', text: 'Imagem A: Lombadas de livros com texto ilegível' },
            { icon: '🪴', text: 'Imagem A: Planta com folhas em padrões não naturais' }
        ]
    },
    {
        theme: 'Mercado',
        realImage: 'A',
        differences: [
            { icon: '🏷️', text: 'Imagem B: Etiquetas de preço com números distorcidos' },
            { icon: '🥫', text: 'Imagem B: Produtos com logos de marcas inexistentes' },
            { icon: '🛒', text: 'Imagem B: Carrinho de compras com estrutura impossível' },
            { icon: '💰', text: 'Imagem B: Cédulas de dinheiro com valores sem sentido' },
            { icon: '👤', text: 'Imagem B: Funcionários ao fundo com uniformes fundidos' }
        ]
    },
    {
        theme: 'Praia',
        realImage: 'B',
        differences: [
            { icon: '🌊', text: 'Imagem A: Ondas com movimento não natural e padrões repetitivos' },
            { icon: '⛱️', text: 'Imagem A: Guarda-sol com sombra em direção errada' },
            { icon: '🏖️', text: 'Imagem A: Areia com textura artificial e uniforme demais' },
            { icon: '⛵', text: 'Imagem A: Barco ao longe com proporções impossíveis' },
            { icon: '👙', text: 'Imagem A: Pessoas com trajes de banho fundindo com a pele' }
        ]
    }
];

// Variáveis do jogo
let currentRound = 0;
let score = 0;
let currentScenario;
let gameActive = true;

// Elementos DOM
const imagesContainer = document.getElementById('imagesContainer');
const differencesSection = document.getElementById('differencesSection');
const differencesList = document.getElementById('differencesList');
const resultSection = document.getElementById('resultSection');
const resultCard = document.getElementById('resultCard');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');
const realImageSpan = document.getElementById('realImage');
const aiImageSpan = document.getElementById('aiImage');
const selectABtn = document.getElementById('selectA');
const selectBBtn = document.getElementById('selectB');
const nextBtn = document.getElementById('nextBtn');
const scoreElement = document.getElementById('score');
const roundElement = document.getElementById('round');
const imageA = document.getElementById('imageA');
const imageB = document.getElementById('imageB');

// Inicializar jogo
function initGame() {
    score = 0;
    currentRound = 0;
    updateDisplay();
    loadNextRound();
}

// Carregar próxima rodada
function loadNextRound() {
    if (currentRound >= SCENARIOS.length) {
        endGame();
        return;
    }
    
    gameActive = true;
    currentScenario = SCENARIOS[currentRound];
    currentRound++;
    
    // Resetar UI
    differencesSection.style.display = 'none';
    resultSection.style.display = 'none';
    selectABtn.disabled = false;
    selectBBtn.disabled = false;
    
    // Atualizar tema das imagens
    updateImageTheme();
    updateDisplay();
}

// Atualizar tema das imagens (visual placeholder)
function updateImageTheme() {
    const themeColors = [
        ['#667eea', '#764ba2', '#f093fb'],
        ['#4facfe', '#00f2fe', '#43e97b'],
        ['#fa709a', '#fee140', '#30cfd0'],
        ['#a8edea', '#fed6e3', '#fbc2eb'],
        ['#ffecd2', '#fcb69f', '#ff9a9e'],
        ['#96fbc4', '#f9f586', '#ffeaa7'],
        ['#89f7fe', '#66a6ff', '#6dd5ed'],
        ['#fccb90', '#d57eeb', '#e0c3fc']
    ];
    
    const colors = themeColors[currentRound % themeColors.length];
    
    imageA.style.background = `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`;
    imageB.style.background = `linear-gradient(135deg, ${colors[2]} 0%, ${colors[1]} 50%, ${colors[0]} 100%)`;
}

// Atualizar display
function updateDisplay() {
    scoreElement.textContent = score;
    roundElement.textContent = currentRound;
}

// Lidar com seleção
function handleSelection(selectedImage) {
    if (!gameActive) return;
    
    gameActive = false;
    selectABtn.disabled = true;
    selectBBtn.disabled = true;
    
    // Mostrar diferenças
    showDifferences();
    
    // Verificar resposta
    const aiImage = currentScenario.realImage === 'A' ? 'B' : 'A';
    const isCorrect = selectedImage === aiImage;
    
    if (isCorrect) {
        score += 10;
        updateDisplay();
    }
    
    // Mostrar resultado
    setTimeout(() => {
        showResult(isCorrect, aiImage);
    }, 1000);
}

// Mostrar diferenças
function showDifferences() {
    differencesList.innerHTML = '';
    
    currentScenario.differences.forEach((diff, index) => {
        setTimeout(() => {
            const diffItem = document.createElement('div');
            diffItem.className = 'difference-item';
            diffItem.innerHTML = `
                <span class="difference-icon">${diff.icon}</span>
                <span>${diff.text}</span>
            `;
            differencesList.appendChild(diffItem);
        }, index * 200);
    });
    
    differencesSection.style.display = 'block';
}

// Mostrar resultado
function showResult(isCorrect, aiImage) {
    resultSection.style.display = 'block';
    
    if (isCorrect) {
        resultCard.className = 'result-card correct';
        resultTitle.textContent = '✅ Correto!';
        resultText.textContent = 'Você identificou corretamente a imagem gerada por IA!';
    } else {
        resultCard.className = 'result-card incorrect';
        resultTitle.textContent = '❌ Incorreto!';
        resultText.textContent = 'Você não identificou a imagem de IA desta vez.';
    }
    
    realImageSpan.textContent = `Imagem ${currentScenario.realImage} (${currentScenario.theme})`;
    aiImageSpan.textContent = `Imagem ${aiImage}`;
    
    // Scroll suave para o resultado
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Finalizar jogo
function endGame() {
    resultSection.style.display = 'block';
    resultCard.className = 'result-card correct';
    resultTitle.textContent = '🎊 Jogo Concluído!';
    resultText.textContent = `Você completou todas as rodadas!\n\nPontuação Final: ${score}/${SCENARIOS.length * 10} pontos`;
    
    realImageSpan.parentElement.style.display = 'none';
    aiImageSpan.parentElement.style.display = 'none';
    
    nextBtn.textContent = '🔄 Jogar Novamente';
    nextBtn.onclick = () => {
        realImageSpan.parentElement.style.display = 'block';
        aiImageSpan.parentElement.style.display = 'block';
        nextBtn.textContent = 'Próxima Rodada →';
        nextBtn.onclick = loadNextRound;
        initGame();
    };
    
    imagesContainer.style.display = 'none';
    differencesSection.style.display = 'none';
}

// Event listeners
selectABtn.addEventListener('click', () => handleSelection('A'));
selectBBtn.addEventListener('click', () => handleSelection('B'));
nextBtn.addEventListener('click', loadNextRound);

// Iniciar jogo
initGame();

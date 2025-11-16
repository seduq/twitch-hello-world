// Variáveis do jogo
const GRID_SIZE = 4;
let board = [];
let initialBoard = [];
let moves = 0;
let bestScore = localStorage.getItem('lightsOutBest') || null;
let gameActive = false;

// Elementos DOM
const boardElement = document.getElementById('board');
const movesElement = document.getElementById('moves');
const bestScoreElement = document.getElementById('bestScore');
const messageElement = document.getElementById('message');
const gameOverElement = document.getElementById('gameOver');
const victoryTextElement = document.getElementById('victoryText');
const newGameBtn = document.getElementById('newGameBtn');
const resetBtn = document.getElementById('resetBtn');

// Inicializar jogo
function initGame() {
    moves = 0;
    gameActive = true;
    gameOverElement.style.display = 'none';
    messageElement.textContent = '';
    
    // Criar tabuleiro resolvível
    createSolvableBoard();
    
    // Salvar estado inicial
    initialBoard = board.map(row => [...row]);
    
    // Renderizar
    renderBoard();
    updateMoves();
    updateBestScore();
}

// Criar tabuleiro resolvível (começar com tudo apagado e fazer cliques aleatórios)
function createSolvableBoard() {
    // Inicializar tudo apagado
    board = Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(false));
    
    // Fazer entre 5-10 cliques aleatórios para criar um puzzle
    const numClicks = Math.floor(Math.random() * 6) + 5;
    const clicks = new Set();
    
    while (clicks.size < numClicks) {
        const row = Math.floor(Math.random() * GRID_SIZE);
        const col = Math.floor(Math.random() * GRID_SIZE);
        const key = `${row},${col}`;
        
        if (!clicks.has(key)) {
            clicks.add(key);
            toggleLights(row, col, false); // false = não contar como movimento
        }
    }
}

// Renderizar tabuleiro
function renderBoard() {
    boardElement.innerHTML = '';
    
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const light = document.createElement('div');
            light.className = `light ${board[row][col] ? 'on' : 'off'}`;
            light.dataset.row = row;
            light.dataset.col = col;
            
            light.addEventListener('click', () => handleClick(row, col));
            
            boardElement.appendChild(light);
        }
    }
}

// Lidar com clique
function handleClick(row, col) {
    if (!gameActive) return;
    
    toggleLights(row, col, true);
    renderBoard();
    
    // Adicionar efeito flash
    const clickedLight = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    clickedLight.classList.add('flash');
    setTimeout(() => clickedLight.classList.remove('flash'), 300);
    
    // Verificar vitória
    if (checkWin()) {
        winGame();
    }
}

// Alternar luzes
function toggleLights(row, col, countMove = true) {
    if (countMove) {
        moves++;
        updateMoves();
    }
    
    // Alternar a luz clicada
    board[row][col] = !board[row][col];
    
    // Alternar vizinhos (cima, baixo, esquerda, direita)
    const neighbors = [
        [row - 1, col], // cima
        [row + 1, col], // baixo
        [row, col - 1], // esquerda
        [row, col + 1]  // direita
    ];
    
    neighbors.forEach(([r, c]) => {
        if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
            board[r][c] = !board[r][c];
        }
    });
}

// Verificar vitória
function checkWin() {
    return board.every(row => row.every(light => !light));
}

// Ganhar jogo
function winGame() {
    gameActive = false;
    
    setTimeout(() => {
        gameOverElement.style.display = 'block';
        
        let message = `Você apagou todas as luzes em ${moves} movimento(s)!`;
        
        // Verificar se é novo recorde
        if (!bestScore || moves < bestScore) {
            bestScore = moves;
            localStorage.setItem('lightsOutBest', bestScore);
            message += ' 🏆 Novo recorde!';
            updateBestScore();
        }
        
        victoryTextElement.textContent = message;
    }, 500);
}

// Atualizar contador de movimentos
function updateMoves() {
    movesElement.textContent = moves;
}

// Atualizar melhor pontuação
function updateBestScore() {
    bestScoreElement.textContent = bestScore || '---';
}

// Resetar para estado inicial
function resetGame() {
    if (!gameActive) return;
    
    moves = 0;
    board = initialBoard.map(row => [...row]);
    gameActive = true;
    gameOverElement.style.display = 'none';
    
    renderBoard();
    updateMoves();
    
    messageElement.textContent = 'Tabuleiro resetado!';
    setTimeout(() => {
        messageElement.textContent = '';
    }, 2000);
}

// Event listeners
newGameBtn.addEventListener('click', initGame);
resetBtn.addEventListener('click', resetGame);

// Iniciar o jogo
updateBestScore();
initGame();

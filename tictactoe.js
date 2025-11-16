// Variáveis do jogo
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X'; // Jogador é sempre X
let gameActive = true;
let scores = {
    player: 0,
    ai: 0,
    draw: 0
};

// Elementos do DOM
const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const playerScore = document.getElementById('playerScore');
const aiScore = document.getElementById('aiScore');
const drawScore = document.getElementById('drawScore');

// Combinações vencedoras
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6]             // Diagonais
];

// Inicializar o jogo
function initGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
    
    status.textContent = 'Sua vez! Escolha uma posição.';
    status.className = 'status';
    
    updateScoreDisplay();
}

// Atualizar placar
function updateScoreDisplay() {
    playerScore.textContent = scores.player;
    aiScore.textContent = scores.ai;
    drawScore.textContent = scores.draw;
}

// Verificar vitória
function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], pattern };
        }
    }
    
    if (!board.includes('')) {
        return { winner: 'draw' };
    }
    
    return null;
}

// Destacar células vencedoras
function highlightWinner(pattern) {
    pattern.forEach(index => {
        cells[index].classList.add('winner-cell');
    });
}

// Jogada do jogador
function playerMove(index) {
    if (!gameActive || board[index] !== '' || currentPlayer !== 'X') {
        return;
    }
    
    makeMove(index, 'X');
    
    const result = checkWinner();
    if (result) {
        endGame(result);
        return;
    }
    
    currentPlayer = 'O';
    status.textContent = 'IA está pensando...';
    
    // IA joga após um pequeno delay
    setTimeout(() => {
        aiMove();
    }, 500);
}

// Fazer uma jogada
function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add('taken', player.toLowerCase());
}

// IA faz sua jogada (estratégia simples)
function aiMove() {
    if (!gameActive) return;
    
    // Estratégia da IA:
    // 1. Tentar ganhar
    // 2. Bloquear jogador
    // 3. Pegar o centro se disponível
    // 4. Pegar um canto
    // 5. Pegar qualquer espaço
    
    let move = findWinningMove('O') || 
               findWinningMove('X') || 
               (board[4] === '' ? 4 : null) ||
               findCornerMove() ||
               findEmptyCell();
    
    if (move !== null) {
        makeMove(move, 'O');
        
        const result = checkWinner();
        if (result) {
            endGame(result);
            return;
        }
        
        currentPlayer = 'X';
        status.textContent = 'Sua vez!';
    }
}

// Encontrar jogada vencedora
function findWinningMove(player) {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        const values = [board[a], board[b], board[c]];
        
        if (values.filter(v => v === player).length === 2 && values.includes('')) {
            if (board[a] === '') return a;
            if (board[b] === '') return b;
            if (board[c] === '') return c;
        }
    }
    return null;
}

// Encontrar canto vazio
function findCornerMove() {
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => board[i] === '');
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }
    return null;
}

// Encontrar qualquer célula vazia
function findEmptyCell() {
    const emptyCells = board.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
    if (emptyCells.length > 0) {
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }
    return null;
}

// Terminar o jogo
function endGame(result) {
    gameActive = false;
    
    if (result.winner === 'X') {
        status.textContent = '🎉 Você venceu!';
        status.className = 'status winner';
        scores.player++;
        highlightWinner(result.pattern);
    } else if (result.winner === 'O') {
        status.textContent = '🤖 A IA venceu!';
        status.className = 'status loser';
        scores.ai++;
        highlightWinner(result.pattern);
    } else {
        status.textContent = '🤝 Empate!';
        status.className = 'status draw';
        scores.draw++;
    }
    
    updateScoreDisplay();
}

// Event listeners
cells.forEach((cell, index) => {
    cell.addEventListener('click', () => playerMove(index));
});

restartBtn.addEventListener('click', initGame);

// Iniciar o jogo
initGame();

// Variáveis do jogo
let secretNumber;
let lives;
let gameActive;

// Elementos do DOM
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');
const hint = document.getElementById('hint');
const hearts = document.getElementById('hearts');
const gameSection = document.getElementById('gameSection');
const gameOver = document.getElementById('gameOver');
const gameOverMessage = document.getElementById('gameOverMessage');
const gameOverText = document.getElementById('gameOverText');
const restartBtn = document.getElementById('restartBtn');

// Inicializar o jogo
function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    lives = 5;
    gameActive = true;
    
    // Resetar UI
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    feedback.textContent = '';
    feedback.className = 'feedback';
    hint.textContent = '';
    gameSection.style.display = 'block';
    gameOver.style.display = 'none';
    
    // Renderizar corações
    renderHearts();
    
    console.log('Número secreto:', secretNumber); // Para debug
}

// Renderizar corações de vida
function renderHearts() {
    hearts.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = '❤️';
        if (i >= lives) {
            heart.classList.add('lost');
        }
        hearts.appendChild(heart);
    }
}

// Processar palpite
function processGuess() {
    if (!gameActive) return;
    
    const guess = parseInt(guessInput.value);
    
    // Validação
    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedback.textContent = '⚠️ Digite um número entre 1 e 100!';
        feedback.className = 'feedback wrong';
        return;
    }
    
    // Verificar se acertou
    if (guess === secretNumber) {
        winGame();
        return;
    }
    
    // Perdeu uma vida
    lives--;
    renderHearts();
    
    // Dar dica
    if (guess < secretNumber) {
        feedback.textContent = '📈 Muito baixo!';
        hint.textContent = 'A IA sugere: tente um número maior.';
    } else {
        feedback.textContent = '📉 Muito alto!';
        hint.textContent = 'A IA sugere: tente um número menor.';
    }
    feedback.className = 'feedback wrong';
    
    // Verificar se perdeu
    if (lives === 0) {
        loseGame();
    }
    
    // Limpar input
    guessInput.value = '';
    guessInput.focus();
}

// Ganhou o jogo
function winGame() {
    gameActive = false;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    
    feedback.textContent = '🎉 PARABÉNS!';
    feedback.className = 'feedback correct';
    hint.textContent = `Você acertou o número ${secretNumber}!`;
    
    gameSection.style.display = 'none';
    gameOver.style.display = 'block';
    gameOver.className = 'game-over victory';
    gameOverMessage.textContent = '🏆 VITÓRIA!';
    gameOverText.textContent = `Você derrotou a IA e descobriu o número secreto ${secretNumber} com ${lives} vida(s) restante(s)!`;
}

// Perdeu o jogo
function loseGame() {
    gameActive = false;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    
    feedback.textContent = '💔 Game Over!';
    feedback.className = 'feedback wrong';
    hint.textContent = '';
    
    gameSection.style.display = 'none';
    gameOver.style.display = 'block';
    gameOver.className = 'game-over';
    gameOverMessage.textContent = '😔 VOCÊ PERDEU!';
    gameOverText.textContent = `A IA venceu! O número secreto era ${secretNumber}. Tente novamente!`;
}

// Event listeners
submitBtn.addEventListener('click', processGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        processGuess();
    }
});

restartBtn.addEventListener('click', initGame);

// Iniciar o jogo ao carregar
initGame();

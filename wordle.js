// Banco de palavras de programação e matemática
const WORDS = [
    { word: 'ARRAY', definition: 'Estrutura de dados que armazena elementos em sequência' },
    { word: 'PROXY', definition: 'Objeto que controla o acesso a outro objeto' },
    { word: 'ASYNC', definition: 'Operação que executa de forma assíncrona' },
    { word: 'CLASS', definition: 'Template para criar objetos em POO' },
    { word: 'REGEX', definition: 'Expressão regular para busca de padrões em strings' },
    { word: 'STACK', definition: 'Estrutura de dados LIFO (Last In, First Out)' },
    { word: 'QUEUE', definition: 'Estrutura de dados FIFO (First In, First Out)' },
    { word: 'CACHE', definition: 'Armazenamento temporário para acesso rápido' },
    { word: 'TOKEN', definition: 'Unidade léxica em análise de código' },
    { word: 'PARSE', definition: 'Analisar e interpretar código ou dados' },
    { word: 'FLOAT', definition: 'Tipo de dado para números decimais' },
    { word: 'PRIME', definition: 'Número divisível apenas por 1 e por ele mesmo' },
    { word: 'PIXEL', definition: 'Menor unidade de uma imagem digital' },
    { word: 'GRAPH', definition: 'Estrutura de nós conectados por arestas' },
    { word: 'CYCLE', definition: 'Caminho que retorna ao ponto inicial em um grafo' },
    { word: 'DELTA', definition: 'Diferença ou variação entre valores' },
    { word: 'RADIX', definition: 'Base numérica de um sistema (binário, decimal, etc)' },
    { word: 'HELIX', definition: 'Forma espiral tridimensional' },
    { word: 'LAMBDA', definition: 'Função anônima em programação funcional' },
    { word: 'MUTEX', definition: 'Mecanismo de sincronização em programação concorrente' },
    { word: 'TUPLE', definition: 'Coleção ordenada e imutável de elementos' },
    { word: 'TRAIT', definition: 'Conjunto de métodos que define comportamento' },
    { word: 'UNION', definition: 'Tipo que pode conter valores de diferentes tipos' },
    { word: 'SCOPE', definition: 'Contexto de visibilidade de variáveis' },
    { word: 'MERGE', definition: 'Combinar duas ou mais estruturas de dados' },
    { word: 'CLONE', definition: 'Criar cópia de um objeto' },
    { word: 'LOOP', definition: 'Estrutura de repetição em programação' },
    { word: 'NODE', definition: 'Elemento individual em uma estrutura de dados' },
    { word: 'HASH', definition: 'Função que mapeia dados para valores fixos' },
    { word: 'ZERO', definition: 'Elemento neutro da adição' }
];

// Variáveis do jogo
let currentWord;
let currentDefinition;
let currentRow = 0;
let currentTile = 0;
let gameActive = true;
let currentGuess = '';

// Elementos DOM
const board = document.getElementById('board');
const keyboard = document.getElementById('keyboard');
const message = document.getElementById('message');
const gameOver = document.getElementById('gameOver');
const gameOverTitle = document.getElementById('gameOverTitle');
const gameOverText = document.getElementById('gameOverText');
const definition = document.getElementById('definition');
const restartBtn = document.getElementById('restartBtn');
const wordLength = document.getElementById('wordLength');
const attempts = document.getElementById('attempts');

// Inicializar jogo
function initGame() {
    // Escolher palavra aleatória
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    currentWord = WORDS[randomIndex].word;
    currentDefinition = WORDS[randomIndex].definition;
    
    currentRow = 0;
    currentTile = 0;
    gameActive = true;
    currentGuess = '';
    
    // Limpar interface
    message.textContent = '';
    message.className = 'message';
    gameOver.style.display = 'none';
    wordLength.textContent = currentWord.length;
    attempts.textContent = '0';
    
    // Criar tabuleiro
    createBoard();
    
    // Resetar teclado
    resetKeyboard();
    
    console.log('Palavra secreta:', currentWord); // Para debug
}

// Criar tabuleiro
function createBoard() {
    board.innerHTML = '';
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.className = 'row';
        for (let j = 0; j < currentWord.length; j++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.setAttribute('data-row', i);
            tile.setAttribute('data-col', j);
            row.appendChild(tile);
        }
        board.appendChild(row);
    }
}

// Resetar cores do teclado
function resetKeyboard() {
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => {
        key.classList.remove('correct', 'present', 'absent');
    });
}

// Adicionar letra
function addLetter(letter) {
    if (currentTile < currentWord.length && gameActive) {
        const tile = document.querySelector(`[data-row="${currentRow}"][data-col="${currentTile}"]`);
        tile.textContent = letter;
        tile.classList.add('filled');
        currentGuess += letter;
        currentTile++;
    }
}

// Remover letra
function deleteLetter() {
    if (currentTile > 0 && gameActive) {
        currentTile--;
        const tile = document.querySelector(`[data-row="${currentRow}"][data-col="${currentTile}"]`);
        tile.textContent = '';
        tile.classList.remove('filled');
        currentGuess = currentGuess.slice(0, -1);
    }
}

// Submeter palpite
function submitGuess() {
    if (!gameActive) return;
    
    if (currentTile !== currentWord.length) {
        showMessage(`Digite uma palavra de ${currentWord.length} letras!`, 'error');
        return;
    }
    
    // Verificar palavra
    checkGuess();
    
    // Atualizar tentativas
    attempts.textContent = currentRow + 1;
    
    // Verificar vitória
    if (currentGuess === currentWord) {
        winGame();
        return;
    }
    
    // Próxima linha
    currentRow++;
    currentTile = 0;
    currentGuess = '';
    
    // Verificar derrota
    if (currentRow >= 6) {
        loseGame();
    }
}

// Verificar palpite
function checkGuess() {
    const guess = currentGuess;
    const letterCount = {};
    
    // Contar letras na palavra correta
    for (let letter of currentWord) {
        letterCount[letter] = (letterCount[letter] || 0) + 1;
    }
    
    // Primeiro passo: marcar corretas
    for (let i = 0; i < currentWord.length; i++) {
        const tile = document.querySelector(`[data-row="${currentRow}"][data-col="${i}"]`);
        const letter = guess[i];
        
        if (letter === currentWord[i]) {
            tile.classList.add('correct');
            updateKeyboard(letter, 'correct');
            letterCount[letter]--;
        }
    }
    
    // Segundo passo: marcar presentes e ausentes
    for (let i = 0; i < currentWord.length; i++) {
        const tile = document.querySelector(`[data-row="${currentRow}"][data-col="${i}"]`);
        const letter = guess[i];
        
        if (tile.classList.contains('correct')) continue;
        
        if (currentWord.includes(letter) && letterCount[letter] > 0) {
            tile.classList.add('present');
            updateKeyboard(letter, 'present');
            letterCount[letter]--;
        } else {
            tile.classList.add('absent');
            updateKeyboard(letter, 'absent');
        }
    }
}

// Atualizar cor do teclado
function updateKeyboard(letter, status) {
    const key = document.querySelector(`[data-key="${letter}"]`);
    if (!key) return;
    
    // Não sobrescrever 'correct' com 'present' ou 'absent'
    if (key.classList.contains('correct')) return;
    if (status === 'present' && key.classList.contains('absent')) {
        key.classList.remove('absent');
    }
    
    key.classList.add(status);
}

// Mostrar mensagem
function showMessage(text, type = '') {
    message.textContent = text;
    message.className = `message ${type}`;
    
    setTimeout(() => {
        message.textContent = '';
        message.className = 'message';
    }, 2000);
}

// Ganhar jogo
function winGame() {
    gameActive = false;
    
    setTimeout(() => {
        gameOver.style.display = 'block';
        gameOver.className = 'game-over victory';
        gameOverTitle.textContent = '🎉 PARABÉNS!';
        gameOverText.textContent = `Você acertou em ${currentRow + 1} tentativa(s)!`;
        definition.textContent = `"${currentWord}" - ${currentDefinition}`;
    }, 1500);
}

// Perder jogo
function loseGame() {
    gameActive = false;
    
    setTimeout(() => {
        gameOver.style.display = 'block';
        gameOver.className = 'game-over';
        gameOverTitle.textContent = '😔 Game Over!';
        gameOverText.textContent = `A palavra era: ${currentWord}`;
        definition.textContent = currentDefinition;
    }, 1500);
}

// Event listeners - Teclado virtual
keyboard.addEventListener('click', (e) => {
    if (!e.target.classList.contains('key')) return;
    
    const key = e.target.getAttribute('data-key');
    
    if (key === 'ENTER') {
        submitGuess();
    } else if (key === 'BACKSPACE') {
        deleteLetter();
    } else {
        addLetter(key);
    }
});

// Event listeners - Teclado físico
document.addEventListener('keydown', (e) => {
    if (!gameActive) return;
    
    const key = e.key.toUpperCase();
    
    if (key === 'ENTER') {
        submitGuess();
    } else if (key === 'BACKSPACE') {
        deleteLetter();
    } else if (/^[A-Z]$/.test(key)) {
        addLetter(key);
    }
});

// Botão reiniciar
restartBtn.addEventListener('click', initGame);

// Iniciar o jogo
initGame();

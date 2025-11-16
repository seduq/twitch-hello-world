// Contador inicial
let counter = 0;

// Elementos do DOM
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');

// Função para incrementar o contador
function incrementCounter() {
    counter++;
    counterValue.textContent = counter;
    
    // Adiciona animação
    counterValue.classList.add('animate');
    setTimeout(() => {
        counterValue.classList.remove('animate');
    }, 200);
}

// Event listener para o botão
incrementBtn.addEventListener('click', incrementCounter);

const cubeContainer = document.getElementById('cube-container');
let isPaused = false;

// Função para pausar a animação do cubo
function pauseAnimation() {
    cubeContainer.style.animationPlayState = 'paused';
    isPaused = true;
}

// Função para continuar a animação do cubo
function playAnimation() {
    cubeContainer.style.animationPlayState = 'running';
    isPaused = false;
}

// Corrigindo o nome da função para corresponder ao HTML
function resetCube() {
    // Hack para reiniciar a animação
    // Clona o elemento para remover a animação e adiciona-o novamente
    const newCubeContainer = cubeContainer.cloneNode(true);
    cubeContainer.parentNode.replaceChild(newCubeContainer, cubeContainer);
    // Para que as referências voltem a funcionar, atualizamos a variável
    cubeContainer = newCubeContainer;
    isPaused = false;
}

// Adicionando interação de clique aos quadrados
document.querySelectorAll('.square').forEach(square => {
    square.addEventListener('click', function() {
        this.style.transform = 'scale(0.8) rotateZ(180deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotateZ(0deg)';
        }, 300);
    });
});

// Adicionando controles de teclado
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case '.':
            event.preventDefault();
            if (isPaused) {
                playAnimation();
            } else {
                pauseAnimation();
            }
            break;
        case 'r':
        case 'R':
            resetCube();
            break;
    }
});

// Adicionando evento de clique para girar 360 graus
document.getElementById('rotateButton').addEventListener('click', function() {
    // Vamos criar uma nova lógica para girar o cubo 360 graus sob demanda
    // Essa é uma forma mais complexa, mas mais precisa.
    // Primeiro, removemos a animação infinita para não haver conflito.
    cubeContainer.style.animation = 'none';

    // Aplicamos a rotação de 360 graus
    cubeContainer.style.transform = `rotateX(360deg) rotateY(360deg)`;

    // Depois de 1 segundo (tempo para a rotação), reiniciamos a animação infinita
    setTimeout(() => {
        cubeContainer.style.transform = ''; // Limpa a rotação manual
        playAnimation(); // Retorna à animação automática
    }, 1000);
});
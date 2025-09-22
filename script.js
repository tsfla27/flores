document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('flower-container');
    if (!container) return;

    // Define un tamaño de cuadrícula base y lo ajusta para pantallas pequeñas
    let flowerGridSize = 100; 
    if (window.innerWidth < 768) { // Breakpoint para tablets y móviles
        flowerGridSize = 60;
    }

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Calcula cuántas filas y columnas de flores se necesitan
    const cols = Math.ceil(screenWidth / flowerGridSize);
    const rows = Math.ceil(screenHeight / flowerGridSize);

    // Encuentra el punto central de la pantalla
    const centerX = screenWidth / 2;
    const centerY = screenHeight / 2;

    const totalFlowers = cols * rows;

    // Itera para crear cada flor
    for (let i = 0; i < totalFlowers; i++) {
        const row = Math.floor(i / cols);
        const col = i % cols;

        // Calcula la posición (x, y) de la flor en la cuadrícula
        const x = col * flowerGridSize + flowerGridSize / 2;
        const y = row * flowerGridSize + flowerGridSize / 2;

        // Calcula la distancia desde la posición de la flor hasta el centro
        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // El retraso de la animación es proporcional a la distancia.
        // Las flores más lejanas tendrán un mayor retraso.
        const delay = distance * 0.008; // Puedes ajustar este valor para cambiar la velocidad

        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.style.left = `${x}px`;
        flower.style.top = `${y}px`;
        flower.style.animationDelay = `${delay}s`;

        // Crea la estructura interna de la flor (pétalos y centro)
        flower.innerHTML = `
            <div class="flower-head">
                <div class="petal p1"></div>
                <div class="petal p2"></div>
                <div class="petal p3"></div>
                <div class="petal p4"></div>
                <div class="petal p5"></div>
                <div class="petal p6"></div>
                <div class="center"></div>
            </div>
        `;

        container.appendChild(flower);
    }
});

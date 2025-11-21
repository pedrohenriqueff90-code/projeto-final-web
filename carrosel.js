// ========================================
// CARROSSEL - JAVASCRIPT COMPLETO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Selecionar elementos do DOM
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    // Variáveis de controle
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoPlayInterval;

    // ========================================
    // FUNÇÃO: Criar Indicadores (bolinhas)
    // ========================================
    function createIndicators() {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('indicator-dot');
            
            // Primeiro indicador começa ativo
            if (i === 0) {
                dot.classList.add('active');
            }
            
            // Adicionar evento de clique
            dot.addEventListener('click', () => goToSlide(i));
            
            // Adicionar ao container
            indicatorsContainer.appendChild(dot);
        }
    }

    // ========================================
    // FUNÇÃO: Atualizar Slide Visível
    // ========================================
    function updateSlide() {
        // Atualizar slides
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index === currentSlide) {
                slide.classList.add('active');
            }
        });

        // Atualizar indicadores
        const dots = document.querySelectorAll('.indicator-dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentSlide) {
                dot.classList.add('active');
            }
        });
    }

    // ========================================
    // FUNÇÃO: Ir para Slide Específico
    // ========================================
    function goToSlide(slideNumber) {
        currentSlide = slideNumber;
        updateSlide();
    }

    // ========================================
    // FUNÇÃO: Próximo Slide
    // ========================================
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlide();
    }

    // ========================================
    // FUNÇÃO: Slide Anterior
    // ========================================
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlide();
    }

    // ========================================
    // EVENT LISTENERS: Botões de Navegação
    // ========================================
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // ========================================
    // AUTO-PLAY: Trocar slide a cada 5 segundos
    // ========================================
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // ========================================
    // PAUSAR AUTO-PLAY ao passar o mouse
    // ========================================
    const carouselContainer = document.querySelector('.carousel-container');
    
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            stopAutoPlay();
        });

        carouselContainer.addEventListener('mouseleave', () => {
            startAutoPlay();
        });
    }

    // ========================================
    // NAVEGAÇÃO POR TECLADO (setas)
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        }
        if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // ========================================
    // INICIALIZAÇÃO
    // ========================================
    createIndicators();
    startAutoPlay();
    
});
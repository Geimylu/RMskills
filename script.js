document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LÓGICA DEL HEADER (TRANSPARENTE A SÓLIDO) ---
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled'); // Se vuelve oscuro y con desenfoque
        } else {
            header.classList.remove('scrolled'); // Vuelve a ser transparente
        }
    });


    // --- 2. LÓGICA DEL MENÚ MÓVIL (HAMBURGUESA) ---
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav-links-visible');
            
            // Cambiar el icono entre barras y X
            const icon = navToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Cerrar el menú al hacer clic en cualquier link (para ir a una sección)
        navLinksItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('nav-links-visible');
                const icon = navToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }


    // --- 3. LÓGICA DEL ACORDEÓN (FAQ) ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionContent = header.nextElementSibling;

            if (accordionItem.classList.contains('active')) {
                accordionItem.classList.remove('active');
                header.classList.remove('active');
                accordionContent.style.maxHeight = 0;
            } else {
                // Cerrar otros acordeones abiertos
                document.querySelectorAll('.accordion-item.active').forEach(openItem => {
                    openItem.classList.remove('active');
                    openItem.querySelector('.accordion-header').classList.remove('active');
                    openItem.querySelector('.accordion-content').style.maxHeight = 0;
                });
                // Abrir el actual
                accordionItem.classList.add('active');
                header.classList.add('active');
                accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
            }
        });
    });


    // --- 4. ANIMACIÓN AL HACER SCROLL ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => scrollObserver.observe(element));


    // --- 5. CARRUSEL AVANZADO ---
    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.carousel-button--right');
        const prevButton = document.querySelector('.carousel-button--left');
        const dotsNav = document.querySelector('.carousel-nav');
        
        // Crear puntos de navegación dinámicamente
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-indicator');
            if (index === 0) dot.classList.add('current-slide');
            dotsNav.appendChild(dot);
        });

        const dots = Array.from(dotsNav.children);

        const moveToSlide = (currentSlide, targetSlide) => {
            const amountToMove = targetSlide.offsetLeft - currentSlide.offsetLeft;
            const currentTransform = new WebKitCSSMatrix(getComputedStyle(track).transform).m41;
            track.style.transform = `translateX(${currentTransform - amountToMove}px)`;

            currentSlide.classList.remove('is-selected');
            targetSlide.classList.add('is-selected');
        };

        const updateDots = (currentDot, targetDot) => {
            currentDot.classList.remove('current-slide');
            targetDot.classList.add('current-slide');
        };

        nextButton.addEventListener('click', () => {
            const currentSlide = track.querySelector('.is-selected');
            const nextSlide = currentSlide.nextElementSibling || slides[0];
            const currentDot = dotsNav.querySelector('.current-slide');
            const nextDot = currentDot.nextElementSibling || dots[0];
            moveToSlide(currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            resetAutoplay();
        });

        prevButton.addEventListener('click', () => {
            const currentSlide = track.querySelector('.is-selected');
            const prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1];
            const currentDot = dotsNav.querySelector('.current-slide');
            const prevDot = currentDot.previousElementSibling || dots[dots.length - 1];
            moveToSlide(currentSlide, prevSlide);
            updateDots(currentDot, prevDot);
            resetAutoplay();
        });

        dotsNav.addEventListener('click', e => {
            const targetDot = e.target.closest('button');
            if (!targetDot) return;
            const currentSlide = track.querySelector('.is-selected');
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = dots.findIndex(dot => dot === targetDot);
            const targetSlide = slides[targetIndex];
            moveToSlide(currentSlide, targetSlide);
            updateDots(currentDot, targetDot);
            resetAutoplay();
        });

        const centerSlide = () => {
            const firstSlide = slides[0];
            const trackContainerWidth = track.parentElement.getBoundingClientRect().width;
            const slideWidth = firstSlide.getBoundingClientRect().width;
            const initialOffset = (trackContainerWidth - slideWidth) / 2;
            track.style.transform = `translateX(${initialOffset}px)`;
            slides.forEach(s => s.classList.remove('is-selected'));
            firstSlide.classList.add('is-selected');
        };
        
        centerSlide();
        window.addEventListener('resize', centerSlide);

        // Autoplay
        let autoplayInterval;
        const startAutoplay = () => {
            autoplayInterval = setInterval(() => {
                nextButton.click();
            }, 5000);
        };
        const resetAutoplay = () => {
            clearInterval(autoplayInterval);
            startAutoplay();
        };

        startAutoplay();
    }
});
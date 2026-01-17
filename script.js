document.addEventListener("DOMContentLoaded", () => {
    
    gsap.registerPlugin(ScrollTrigger);

    // 1. VÍDEOS EM LOOP
    document.querySelectorAll('video').forEach(video => {
        video.play().catch(() => {});
        video.addEventListener('ended', () => { video.currentTime = 0; video.play(); });
    });

    // 2. BOLINHAS LATERAIS E ANIMAÇÃO DE ENTRADA
    const dots = document.querySelectorAll('.dot');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                dots.forEach(dot => dot.classList.remove('active'));
                const id = entry.target.getAttribute('id');
                const activeDot = document.querySelector(`.dot[href="#${id}"]`);
                if(activeDot) activeDot.classList.add('active');

                // Anima o conteúdo da seção
                animateSectionContent(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.slide-section').forEach(section => observer.observe(section));

    function animateSectionContent(section) {
        // Animação padrão para os textos dos vídeos
        const content = section.querySelector(".content-overlay");
        if(content) {
            gsap.fromTo(content.children, 
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out", overwrite: true }
            );
        }

        // Animação específica para o novo rodapé (Formulário e Barra)
        if(section.id === 'contato') {
            gsap.fromTo(section.querySelectorAll('.animate-up'),
                { y: 80, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.3, ease: "power3.out", overwrite: true }
            );
        }
    }
});
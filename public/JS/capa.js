gsap.registerPlugin(ScrollTrigger);

const divDasAnimacoes = document.querySelectorAll('.animacao-pai');

divDasAnimacoes.forEach((divPai) => {
    const animacoes = divPai.querySelectorAll('.animacao');

    gsap.to(animacoes, {
        opacity: 1,
        x: 0,
        ease: 'power4.out',
        duration: 1.2,
        scrollTrigger: {
            trigger: divPai,
            start: 'top 70%',
            end: 'bottom center',
        }
    })

})
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

tl.from('.titulo-capa', {y: 50, opacity: 0, duration: 0.5})
    .from('.texto-capa', {x: 50, opacity: 0, duration: 0.5}, '-=0.15')
    .from('.btn-titulo-capa', {x: -60, opacity: 0, duration: 0.5}, '-=0.15')
    .from('.card-capa', {y: -10, opacity: 0, duration: 0.6, stagger: 0.15, clearProps: 'transform'}, '-=0.15');
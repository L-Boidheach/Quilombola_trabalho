document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Só aplica smooth scroll se for link interno (#algumaCoisa)
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
        // Descendo → esconder navbar
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Subindo → mostrar navbar
        navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

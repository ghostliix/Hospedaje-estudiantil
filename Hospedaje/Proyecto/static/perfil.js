const { createApp, ref, computed, onMounted, watch } = Vue;
createApp({
    delimiters: ['[[', ']]'],
    setup() {
        let lastScroll = 0;
        const handleScroll = () => {
            const header = document.querySelector(".header");
            let currentScroll = window.pageYOffset;

            if (currentScroll > lastScroll) {
                header.classList.add("oculto");
            } else {
                header.classList.remove("oculto");
            }
            lastScroll = currentScroll;
        };
        let observer;
        const activarAnimaciones = () => {
            const blocks = document.querySelectorAll('.block');
            blocks.forEach(block => {
                block.classList.remove('visible');
                observer.observe(block);
            });
        };
        const iniciarFondoInteractivo = () => {
            const interBubble = document.querySelector('.interactive');
            let curX = 0;
            let curY = 0;
            let tgX = 0;
            let tgY = 0;
            function move() {
                curX += (tgX - curX) / 20;
                curY += (tgY - curY) / 20;
                if (interBubble) {
                    interBubble.style.transform = `translate(${curX}px, ${curY}px)`;
                }
                requestAnimationFrame(move);
            }
            window.addEventListener('mousemove', (event) => {
                tgX = event.clientX;
                tgY = event.clientY;
            });
            move();
        };
        onMounted(() => {
            window.addEventListener("scroll", handleScroll);
            observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            });
            setTimeout(activarAnimaciones, 100);
            iniciarFondoInteractivo();
        });
    }
}).mount('#app');
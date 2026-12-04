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
        const albumSeleccionado = ref('Todos');
        const mostrarModal = ref(false);
        const modeloSeleccionado = ref(null);
        const albumesModelos = ref([
            'Todos',
            'CuartoCompartido',
            'Cuarto'
        ]);
        const fotos = ref([
            {
                url: '/static/3D/cuarto2.glb',
                titulo: 'Cuarto minimalista',
                descripcion: 'Es un cuarto de descanso, no cuenta con cocina ni baño.',
                album: 'Cuarto'
            },
            {
                url: '/static/3D/cuarto3.glb',
                titulo: 'Cuarto estudiantil',
                descripcion: 'Ideal para estudiantes de universidad',
                album: 'Cuarto'
            },
            {
                url: '/static/3D/cuarto1.glb',
                titulo: 'Cuarto compartido',
                descripcion: 'Espacio compartido para estudiantes, ideal para quienes buscan una vivienda económica.',
                album: 'CuartoCompartido'
            },
            {
                url: '/static/3D/cuarto5.glb',
                titulo: 'Cuarto pequeño',
                descripcion: 'se trata de un cuarto pequeño, ideal para una persona, cuenta con una cama individual y un escritorio.',
                album: 'Cuarto'
            },
            {
                url: '/static/3D/cuarto6.glb',
                titulo: 'Cuarto amueblado, ideal para estudiantes',
                descripcion: 'Este cuarto cuenta con una cama individual, un escritorio y un armario, ideal para estudiantes que buscan un lugar cómodo para estudiar y descansar.',
                album: 'Cuarto'
            }
            
        ]);
        const fotosFiltradas = computed(() => {
            if (albumSeleccionado.value === 'Todos') return fotos.value;
            return fotos.value.filter(f => f.album === albumSeleccionado.value);
        });
        const abrirModal = (foto) => {
            modeloSeleccionado.value = foto;
            mostrarModal.value = true;
        };
        const cerrarModal = () => {
            mostrarModal.value = false;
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
        watch(fotosFiltradas, () => {
            setTimeout(activarAnimaciones, 100);
        });
        return {
            albumSeleccionado,
            albumesModelos,
            fotosFiltradas,
            mostrarModal,
            modeloSeleccionado,
            abrirModal,
            cerrarModal
        };
    }
}).mount('#app');
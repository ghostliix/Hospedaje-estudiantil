document.addEventListener('DOMContentLoaded', () => {
    // 1. Carrusel
    const swiper = new Swiper('.mySwiper', {
        loop: document.querySelectorAll('.mySwiper .swiper-slide').length > 1,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });

    // 2. Mapa de referencia (Tula de Allende, Hidalgo)
    const mapa = L.map('mapaReferencia').setView([20.0525, -99.3422], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapa);

    const puntosDepartamentos = [
        { nombre: "Moderno departamento en Centro", coords: [20.0580, -99.3410] },
        { nombre: "Cuartos y depas en renta", coords: [20.0575, -99.3385] },
        { nombre: "Depa Infonavit", coords: [20.0515, -99.3405] },
        { nombre: "Renta Las Palmas", coords: [20.0485, -99.3400] },
        { nombre: "Zona Universidad Politécnica", coords: [20.0420, -99.3350] }
    ];

    const iconoRojo = L.divIcon({
        className: 'custom-pin',
        html: '<i class="fa-solid fa-location-dot" style="color: #e63946; font-size: 24px;"></i>',
        iconSize: [24, 24],
        iconAnchor: [12, 24]
    });

    puntosDepartamentos.forEach(depa => {
        L.marker(depa.coords, { icon: iconoRojo })
            .addTo(mapa)
            .bindPopup(`<b>${depa.nombre}</b>`);
    });

    // 3. Botón Presupuesto: abre y cierra el panel de filtro
    document.getElementById('btnPresupuesto').addEventListener('click', () => {
        const panel = document.getElementById('budgetPanel');
        panel.hidden = !panel.hidden;
    });

    // 4. Modal de detalles de la propiedad
    const modal = document.getElementById('modalDepa');

    document.querySelector('.mySwiper').addEventListener('click', e => {
        const tarjeta = e.target.closest('.depa-card[data-titulo]');
        if (!tarjeta) return;
        const d = tarjeta.dataset;

        document.getElementById('modalTitulo').textContent = d.titulo;
        document.getElementById('modalPrecio').textContent = `$${d.precio} / mes`;
        document.getElementById('modalTipoZona').textContent = `${d.tipo} · ${d.zona}`;
        document.getElementById('modalDescripcion').textContent = d.descripcion;
        document.getElementById('modalAutor').textContent =
            `Publicado por ${d.arrendador} el ${d.fecha}`;

        const img = document.getElementById('modalImagen');
        img.src = d.imagen || '';
        img.alt = d.titulo;
        img.style.display = d.imagen ? 'block' : 'none';

        modal.hidden = false;
    });

    function cerrarModal() { modal.hidden = true; }
    document.getElementById('modalCerrar').addEventListener('click', cerrarModal);
    modal.addEventListener('click', e => { if (e.target === modal) cerrarModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarModal(); });
});
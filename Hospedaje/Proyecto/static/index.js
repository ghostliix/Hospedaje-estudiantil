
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

    // 3. Botón Presupuesto
    document.getElementById('btnPresupuesto').addEventListener('click', () => {
        const panel = document.getElementById('budgetPanel');
        panel.hidden = !panel.hidden;
    });

    // 4. Modal de detalles de la propiedad
    const modal = document.getElementById('modalDepa');
    const btnGuardar = document.getElementById('modalGuardar');
    const btnSolicitar = document.getElementById('btnSolicitar');
    const mensajeSolicitud = document.getElementById('mensajeSolicitud');

    let idActual = null;
    let arrendadorActual = null;

    function pintarBoton(guardado) {
        btnGuardar.classList.toggle('activo', guardado);

        btnGuardar.querySelector('i').className =
            guardado ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

        btnGuardar.querySelector('span').textContent =
            guardado ? 'Guardada' : 'Guardar';
    }

    // Abrir modal al seleccionar una propiedad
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

        idActual = d.id;
        arrendadorActual = d.arrendador;

        pintarBoton(d.guardado === '1');

        // Preparar botón de solicitud
        mensajeSolicitud.textContent = '';

        btnSolicitar.disabled =
            arrendadorActual === document.body.dataset.usuario;

        btnSolicitar.innerHTML =
            '<i class="fa-solid fa-house-user"></i> Solicitar hospedaje';

        modal.hidden = false;
    });

    // Guardar o quitar de favoritos
    btnGuardar.addEventListener('click', async () => {

        if (!idActual) return;

        try {
            const r = await fetch(`/guardar_propiedad/${idActual}`, {
                method: 'POST'
            });

            const data = await r.json();

            if (!r.ok || !data.ok) {
                console.error('Error al guardar:', data);
                return;
            }

            pintarBoton(data.guardado);

            // Actualizar todas las copias de la tarjeta en Swiper
            document.querySelectorAll(`.depa-card[data-id="${idActual}"]`)
                .forEach(t => {
                    t.dataset.guardado = data.guardado ? '1' : '0';
                });

        } catch (err) {
            console.error('No se pudo guardar', err);
        }
    });

    // 5. Enviar solicitud de hospedaje
    btnSolicitar.addEventListener('click', async () => {

        if (!idActual) {
            console.error('No se encontró el ID de la propiedad');
            return;
        }

        btnSolicitar.disabled = true;

        mensajeSolicitud.textContent = 'Enviando solicitud...';
        mensajeSolicitud.style.color = '#555';

        try {
            const respuesta = await fetch(`/solicitar_hospedaje/${idActual}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            // Leer primero la respuesta como texto
            const texto = await respuesta.text();

            // Mostrar información en la consola
            console.log('Código HTTP:', respuesta.status);
            console.log('Respuesta del servidor:', texto);

            let data;

            try {
                data = JSON.parse(texto);
            } catch (error) {
                throw new Error(
                    'Flask no devolvió JSON válido. Revisa la terminal del servidor.'
                );
            }

            // Comprobar si la petición fue exitosa
            if (!respuesta.ok) {
                mensajeSolicitud.textContent =
                    data.mensaje || 'Error al enviar la solicitud.';

                mensajeSolicitud.style.color = 'red';

                btnSolicitar.disabled = false;

                return;
            }

            // Mostrar confirmación
            mensajeSolicitud.textContent = data.mensaje;
            mensajeSolicitud.style.color = 'green';

            btnSolicitar.innerHTML =
                '<i class="fa-solid fa-check"></i> Solicitud enviada';

        } catch (error) {

            console.error('Error al solicitar hospedaje:', error);

            mensajeSolicitud.textContent =
                'No se pudo enviar la solicitud.';

            mensajeSolicitud.style.color = 'red';

            btnSolicitar.disabled = false;
        }
    });

    // 6. Cerrar modal
    function cerrarModal() {
        modal.hidden = true;
    }

    document.getElementById('modalCerrar').addEventListener('click', cerrarModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) cerrarModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') cerrarModal();
    });

});

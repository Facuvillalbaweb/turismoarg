document.addEventListener('DOMContentLoaded', function() {
    const paqueteData = {
        // Nacionales
        'Bariloche': {
            imagen: 'images/Hero destinos nacionales/hero bariloche.jpeg',
            paquetes: [
                { nombre: 'Express', dias: 3, precio: 500, incluye: ['Alojamiento 3 estrellas', 'Traslados', 'Excursión Circuito Chico'] },
                { nombre: 'Aventura', dias: 5, precio: 800, incluye: ['Alojamiento 4 estrellas', 'Traslados', 'Circuito Chico', 'Cerro Catedral'] },
                { nombre: 'Completo', dias: 7, precio: 1200, incluye: ['Alojamiento 5 estrellas', 'Traslados', 'Todas las excursiones', 'Cena de bienvenida'] }
            ]
        },
        'El Calafate': {
            imagen: 'images/Hero destinos nacionales/hero calafate.jpg',
            paquetes: [
                { nombre: 'Glaciar', dias: 3, precio: 600, incluye: ['Alojamiento 3 estrellas', 'Traslados', 'Excursión Glaciar Perito Moreno'] },
                { nombre: 'Aventura Hielo', dias: 5, precio: 950, incluye: ['Alojamiento 4 estrellas', 'Traslados', 'Perito Moreno', 'Navegación'] },
                { nombre: 'Total', dias: 7, precio: 1400, incluye: ['Alojamiento 5 estrellas', 'Traslados', 'Todas las excursiones', 'Box lunch diario'] }
            ]
        },
        'Ushuaia': {
            imagen: 'images/Hero destinos nacionales/hero ushuaia.jpg',
            paquetes: [
                { nombre: 'Fin del Mundo', dias: 4, precio: 700, incluye: ['Alojamiento 3 estrellas', 'Traslados', 'Parque Nacional'] },
                { nombre: 'Aventura Austral', dias: 6, precio: 1100, incluye: ['Alojamiento 4 estrellas', 'Traslados', 'Parque Nacional', 'Navegación Beagle'] },
                { nombre: 'Experiencia Completa', dias: 8, precio: 1600, incluye: ['Alojamiento 5 estrellas', 'Traslados', 'Todas las excursiones', 'Cena show'] }
            ]
        },
         'Puerto Madryn': {
            imagen: 'images/Hero destinos nacionales/hero puerto madryn.jpg',
            paquetes: [
                { nombre: 'Ballenas', dias: 3, precio: 550, incluye: ['Alojamiento 3 estrellas', 'Traslados', 'Avistaje de ballenas'] },
                { nombre: 'Península Valdés', dias: 5, precio: 900, incluye: ['Alojamiento 4 estrellas', 'Traslados', 'Avistaje', 'Punta Tombo'] },
                { nombre: 'Completo', dias: 7, precio: 1300, incluye: ['Alojamiento 5 estrellas', 'Traslados', 'Todas las excursiones', 'Buceo'] }
            ]
        },
        'El Chaltén': {
            imagen: 'images/Hero destinos nacionales/hero el chalten.jpg',
            paquetes: [
                { nombre: 'Trekking Básico', dias: 3, precio: 450, incluye: ['Alojamiento 2 estrellas', 'Traslados', 'Guía de trekking'] },
                { nombre: 'Fitz Roy', dias: 5, precio: 750, incluye: ['Alojamiento 3 estrellas', 'Traslados', 'Trekking Fitz Roy', 'Viandas'] },
                { nombre: 'Aventura Total', dias: 7, precio: 1100, incluye: ['Alojamiento 4 estrellas', 'Traslados', 'Todos los trekkings', 'Equipo incluido'] }
            ]
        },
        // Internacionales
        'Chile': {
            imagen: 'images/Hero destinos internacionales/hero-chile.jpg',
            paquetes: [
                { nombre: 'Santiago y Viñas', dias: 4, precio: 750, incluye: ['Alojamiento 4 estrellas', 'City Tour', 'Visita a viñedos'] },
                { nombre: 'Atacama', dias: 5, precio: 1200, incluye: ['Alojamiento', 'Excursiones en Atacama', 'Traslados'] },
                { nombre: 'Patagonia Chilena', dias: 7, precio: 1800, incluye: ['Alojamiento', 'Trekking Torres del Paine', 'Navegación'] }
            ]
        },
        'Bolivia': {
            imagen: 'images/Hero destinos internacionales/hero bolivia.jpg',
            paquetes: [
                { nombre: 'Salar de Uyuni', dias: 3, precio: 650, incluye: ['Noches en hotel de sal', 'Tours en 4x4', 'Comidas'] },
                { nombre: 'Andino', dias: 7, precio: 1100, incluye: ['La Paz, Sucre, Potosí', 'Alojamiento', 'Traslados'] },
                { nombre: 'Completo', dias: 10, precio: 1500, incluye: ['Todo el circuito andino', 'Salar de Uyuni', 'Vuelos internos'] }
            ]
        },
        'Paraguay': {
            imagen: 'images/Hero destinos internacionales/hero paraguay.jpg',
            paquetes: [
                { nombre: 'Asunción Cultural', dias: 3, precio: 500, incluye: ['Alojamiento 4 estrellas', 'City tour', 'Cena show'] },
                { nombre: 'Ruta Jesuítica', dias: 5, precio: 850, incluye: ['Alojamiento', 'Visita a ruinas', 'Traslados'] },
                { nombre: 'Naturaleza', dias: 7, precio: 1200, incluye: ['Alojamiento', 'Excursión al Chaco', 'Saltos del Monday'] }
            ]
        },
        'Brasil': {
            imagen: 'images/Hero destinos internacionales/hero brasil.jpg',
            paquetes: [
                { nombre: 'Río de Janeiro', dias: 5, precio: 900, incluye: ['Alojamiento 4 estrellas', 'Cristo Redentor', 'Pan de Azúcar'] },
                { nombre: 'Playas del Norte', dias: 7, precio: 1300, incluye: ['Resort all-inclusive', 'Traslados', 'Paseos'] },
                { nombre: 'Iguazú', dias: 3, precio: 600, incluye: ['Alojamiento', 'Cataratas lado brasileño', 'Parque de las Aves'] }
            ]
        },
        'Uruguay': {
            imagen: 'images/Hero destinos internacionales/hero uruguay.jpg',
            paquetes: [
                { nombre: 'Montevideo y Playas', dias: 4, precio: 700, incluye: ['Alojamiento 4 estrellas', 'City tour', 'Día en Punta del Este'] },
                { nombre: 'Colonia Express', dias: 2, precio: 400, incluye: ['Alojamiento', 'Buquebus', 'Tour a pie'] },
                { nombre: 'Uruguay Natural', dias: 7, precio: 1100, incluye: ['Estancias turísticas', 'Cabalgatas', 'Comidas de campo'] }
            ]
        }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const destino = urlParams.get('destino');
    const data = paqueteData[destino];

    if (data) {
        document.getElementById('destino-titulo').textContent = `Paquetes para ${destino}`;
        const hero = document.getElementById('paquete-hero');
        hero.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${data.imagen}')`;

        const paquetesGrid = document.getElementById('paquetes-grid');
        const paqueteSelect = document.getElementById('paquete-select');
        
        data.paquetes.forEach(paquete => {
            const card = document.createElement('div');
            card.className = 'paquete-card';
            card.innerHTML = `
                <div class="paquete-card-header"><h3>${paquete.nombre} (${paquete.dias} días)</h3></div>
                <div class="paquete-card-body">
                    <div class="precio">$${paquete.precio} <span>/ persona</span></div>
                    <ul>
                        ${paquete.incluye.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                    <a href="#reserva" class="btn btn-secondary">Seleccionar</a>
                </div>
            `;
            paquetesGrid.appendChild(card);

            const option = document.createElement('option');
            option.value = paquete.nombre;
            option.textContent = `${paquete.nombre} - $${paquete.precio}`;
            paqueteSelect.appendChild(option);

            const selectButton = card.querySelector('.btn-secondary');
            selectButton.addEventListener('click', function(e) {
                e.preventDefault();
                paqueteSelect.value = paquete.nombre;
                const allButtons = document.querySelectorAll('.paquete-card .btn-secondary');
                allButtons.forEach(btn => btn.classList.remove('selected-package'));
                this.classList.add('selected-package');
            });
        });
    } else {
        document.getElementById('destino-titulo').textContent = 'Destino no encontrado';
    }
    
    const reservaForm = document.getElementById('reserva-form');
    reservaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(reservaForm);
        const nombre = formData.get('nombre');
        const paquete = formData.get('paquete');
        alert(`Gracias ${nombre}, tu reserva para el paquete "${paquete}" ha sido recibida. Te contactaremos pronto.`);
        reservaForm.reset();
    });
});
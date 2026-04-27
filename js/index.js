//Menu desplegable para personajes
const headers = document.querySelectorAll('.acordeon-header');

headers.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});

// Cargar noticias desde el JSON externo
let indiceActual = 0;

fetch('paginas_extra/noticias.json')
    .then(response => response.json())
    .then(data => {
        const contenedor = document.getElementById('contenedor-noticias');
        data.forEach(noticia => {
            const noticiaHTML = `
                            <div class="tarjeta-noticia">
                                <h4>${noticia.titulo}</h4>
                                <span class="fecha-noticia">${noticia.fecha}</span>
                                <p>${noticia.resumen}</p>
                            </div>
                        `;
            contenedor.innerHTML += noticiaHTML;
        });

        // Función para mover el carrusel
        setInterval(() => {
            indiceActual++;
            if (indiceActual >= data.length) {
                indiceActual = 0; // Reinicia al llegar al final
            }
            const desplazamiento = indiceActual * -100;
            contenedor.style.transform = `translateX(${desplazamiento}%)`;
        }, 4000);
    })
    .catch(error => console.error('Error:', error));


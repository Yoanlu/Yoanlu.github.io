const empresaLoc = [40.3230, -3.8674]; 

//Inicializar el mapa
const map = L.map('mapa').setView(empresaLoc, 15);

// Uso de OpenStreetMap para cargar el mapa
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Marcador que sale en el mapa, situado en la empresa
const marcadorEmpresa = L.marker(empresaLoc).addTo(map);
marcadorEmpresa.bindPopup('<b>Sede Master D Móstoles</b><br>C. Teruel, 28934 Móstoles, Madrid.').openPopup();

// Calculo de ruta
let controlRuta = null;
map.on('click', function(e) {
    const clienteLoc = e.latlng;

    if (controlRuta) {
        map.removeControl(controlRuta);
    }

    // Trazamos la ruta hasta la nueva sede en Móstoles
    controlRuta = L.Routing.control({
        waypoints: [
            L.latLng(clienteLoc), 
            L.latLng(empresaLoc)  
        ],
        language: 'es',
        routeWhileDragging: true,
        lineOptions: {
            styles: [{ color: '#5e1111', weight: 6, opacity: 0.8 }] // Mantenemos el rojo Baker
        },
        createMarker: function() { return null; } 
    }).addTo(map);
});
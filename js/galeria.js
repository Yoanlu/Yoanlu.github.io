//Datos de los personajes
const datosGaleria = {
    ethan: {
        titulo: "EXPEDIENTE: ETHAN WINTERS",
        descripcion: "Civil. Ethan Winters es el protagonista de nuestro juego, acude a Dulvey en busca de su mujer perdida, lo que no sabe es que ella \
        está infectada por un virus desconocido. Una vez consigue derrotar a su mujer infectada, Jack Baker le da una cálida bienvenida con un puñetazo \
        que lo deja inconsciente, solo para despertarse en una cena familiar con todos los Baker reunidos. Ethan, tendrá que poco a poco ir teniendo que derrotar \
        a todos los baker",
        imagenes: ["../img/ethan.jpg", "../img/ethan2.webp"]
    },
    jack: {
        titulo: "EXPEDIENTE: JACK BAKER",
        descripcion: "Patriarca de la familia. Altamente agresivo ante cualquier tipo de ser vivo, capacidad regenerativa absoluta, es capaz de curarse \
        cualquier herida solo con el paso del tiempo haciéndolo prácticamente inmune a cualquier tipo de daño físico. \
        Tiene una obsesión con formar una familia con 'Eveline' y piensa que Ethan va a impedirlo ya que le ve como la competencia",
        imagenes: ["../img/jack.jfif", "../img/jack2.webp"]
    },
    margarite: {
        titulo: "EXPEDIENTE: MARGARITE BAKER",
        descripcion: "Ama de casa, fue la primera en caer bajo los efectos del arma biológica, comportamiento 'pacífico' hasta que se cansa de ti \
        suele ir con un farolillo que la ayuda a controlar a sus insectos, los cuales harán caso a cualquier orden directa de Margarite. \
        Ella es la única que sabe dónde está guardada la cura contra los efectos del arma biológica",
        imagenes: ["../img/margarite.webp", "../img/margarite2.webp"]
    },
    lucas: {
        titulo: "EXPEDIENTE: LUCAS BAKER",
        descripcion: "Sociópata de pies a cabeza con varios trastornos mentales, se sabe que trabaja para personas externas aún por identificar, \
        también se conoce que estudia la bioarma, pero se desconoce el propósito de su estudio. Se alimenta del sufrimiento ajeno, ama torturar \
        a sus víctimas con retorcidos juegos, que incluso aunque parezcan tener una forma de superarlos, no se registra a ningún superviviente",
        imagenes: ["../img/lucas.webp", "../img/lucas2.jfif"]
    },
    zoe: {
        titulo: "EXPEDIENTE: ZOE BAKER",
        descripcion: "Parece ser la única que no ha sido afectada o ha sido capaz de resistir los efectos del arma biológica, no vive en la casa sino \
        en una caravana estacionada en el patio de la casa. Ha realizado varios intentos para escapar de la casa, todos fallidos, su única esperanza \
        es que Ethan consiga sacarla con vida de allí",
        imagenes: ["../img/zoe.webp", "../img/zoe2.webp"]
    },
    mia: {
        titulo: "EXPEDIENTE: MIA WINTERS",
        descripcion: "Civil. Esposa de Ethan Winters, viajaba en el barco que tuvo el accidente en Dulvey y lleva desaparecida desde entonces. \
        Algo extraño pasa en su cabeza, debido a que no es capaz de mantener su cordura y cuando esto ocurre, una especie de líquido negro \
        cae de su pelo y se vuelve hostil contra todo su alrededor",
        imagenes: ["../img/mia.webp","../img/mia2.webp"]
    }
};
//Abrir el recuadro del personaje para ver su información
function abrirModal(tipo) {
    const modal = document.getElementById('modalGaleria');
    const info = document.getElementById('info-modal');
    const data = datosGaleria[tipo];

    info.innerHTML = `
        <h2>${data.titulo}</h2>
        <p>${data.descripcion}</p>
        <div class="fotos-modal">
            ${data.imagenes.map(img => `<img src="${img}">`).join('')}
        </div>
    `;
    modal.style.display = "block";
}
//Cerrar el recuadro del personaje
function cerrarModal() {
    document.getElementById('modalGaleria').style.display = "none";
}
function validarContacto(event) {
    event.preventDefault();
    
    let esValido = true;
    
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    //Validar nombre
    const nombre = document.getElementById('nombre').value;
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (nombre.length === 0 || nombre.length > 15 || !regexLetras.test(nombre)) {
        document.getElementById('error-nombre').textContent = "Nombre inválido (máx 15 letras).";
        esValido = false;
    }

    //Validar apellidos
    const apellidos = document.getElementById('apellidos').value;
    if (apellidos.length === 0 || apellidos.length > 40 || !regexLetras.test(apellidos)) {
        document.getElementById('error-apellidos').textContent = "Apellidos inválidos (máx 40 letras).";
        esValido = false;
    }

    //Validar telef
    const telefono = document.getElementById('telefono').value;
    const regexNumeros = /^[0-9]+$/;
    if (telefono.length !== 9 || !regexNumeros.test(telefono)) {
        document.getElementById('error-telefono').textContent = "Debe contener exactamente 9 dígitos numéricos.";
        esValido = false;
    }

    //Validar Email
    const email = document.getElementById('email').value;
    const regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!regexEmail.test(email)) {
        document.getElementById('error-email').textContent = "Formato de correo no válido.";
        esValido = false;
    }
    
    return esValido;
}

function calcularPresupuesto() {
    const base = parseFloat(document.getElementById('producto').value) || 0;
    const plazo = parseInt(document.getElementById('plazo').value) || 0;
    
    //Suma extras seleccionados
    let totalExtras = 0;
    document.querySelectorAll('.extra:checked').forEach(extra => {
        totalExtras += parseFloat(extra.value);
    });

    let subtotal = base + totalExtras;

    //Aplicar aumento por plazo
    if (plazo > 6) {
        subtotal *= 0.90; 
    }

    document.getElementById('total').textContent = subtotal.toLocaleString('es-ES');
}
//Validación final con el motor gráfico y las condiciones
function validarTodo(event) {
    const contactoValido = validarContacto(event);
    
    const condiciones = document.getElementById('condiciones').checked;
    const producto = document.getElementById('producto').value;

    if (!contactoValido) return false;

    if (producto == "0") {
        alert("Por favor, selecciona una versión del motor gráfico.");
        return false;
    }

    if (!condiciones) {
        document.getElementById('error-condiciones').textContent = "Debes aceptar las condiciones.";
        return false;
    }

    alert("Propuesta enviada");
    return true;
}

function resetearPresupuesto() {
    document.getElementById('total').textContent = "0";
    document.querySelectorAll('.error').forEach(e => e.textContent = "");
}
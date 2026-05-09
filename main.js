// =======================
// VARIABLES
// =======================
const formulario = document.getElementById('miFormulario');

const campoNombre = document.getElementById('name');
const inputFecha = document.getElementById('fecha');
const inputCP = document.getElementById('cp');
const inputSaldo = document.getElementById('saldo');
const inputDNI = document.getElementById('dni');
const campoEmail = document.getElementById('email');
const campoIBAN = document.getElementById('cuenta');

const mensajeError = document.getElementById('mensajeError');
const mensajeEdad = document.getElementById('mensajeEdad');
const mensajeDNI = document.getElementById('mensajeDNI');
const mensajeCP = document.getElementById('mensajeCP');


// =======================
// VALIDACIÓN NOMBRE
// =======================
function validarNombre() {
    const valor = campoNombre.value.trim();
    if (valor === "") return false;

    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;
    return regex.test(valor);
}


// =======================
// VALIDACIÓN EDAD
// =======================
function validarEdad() {
    if (!inputFecha.value) return false;

    const fechaNacimiento = new Date(inputFecha.value);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const diferenciaMeses = hoy.getMonth() - fechaNacimiento.getMonth();

    if (
        diferenciaMeses < 0 ||
        (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getDate())
    ) {
        edad--;
    }

    return edad >= 18;
}


// =======================
// VALIDACIÓN CP (TIEMPO REAL)
// =======================
inputCP.addEventListener('input', function () {

    let limpio = inputCP.value.replace(/[^0-9]/g, '');
    inputCP.value = limpio;

    if (limpio.length > 0 && limpio.length !== 5) {
        mensajeCP.textContent = "Debe tener 5 dígitos";
        mensajeCP.style.display = "block";
    } else {
        mensajeCP.style.display = "none";
    }
});

function validarCP() {
    if (inputCP.value.trim() === "") return false;

    if (!/^[0-9]{5}$/.test(inputCP.value)) {
        mensajeCP.textContent = "Código postal inválido";
        mensajeCP.style.display = "block";
        return false;
    }

    mensajeCP.style.display = "none";
    return true;
}


// =======================
// VALIDACIÓN EMAIL
// =======================
function validarEmail() {
    const email = campoEmail.value.trim();

    if (email === "") return false;

    const patron = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return patron.test(email);
}


// =======================
// VALIDACIÓN DNI
// =======================
function validarDNI() {
    const dni = inputDNI.value.toUpperCase().trim();

    if (dni === "") return false;

    const formato = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/;
    if (!formato.test(dni)) return false;

    const numero = dni.substring(0, 8);
    const letra = dni.substring(8);
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    return letras.charAt(numero % 23) === letra;
}


// =======================
// VALIDACIÓN IBAN
// =======================
function validarIBAN(iban) {

    let limpio = iban.replace(/\s+/g, '').toUpperCase();

    if (limpio === "") return false;
    if (limpio.length < 15) return false;

    let reordenado = limpio.substring(4) + limpio.substring(0, 4);

    let numerico = "";

    for (let i = 0; i < reordenado.length; i++) {

        let codigo = reordenado.charCodeAt(i);

        if (codigo >= 65 && codigo <= 90) {
            numerico += (codigo - 55);
        } else {
            numerico += reordenado[i];
        }
    }

    return BigInt(numerico) % 97n === 1n;
}


// =======================
// VALIDACIÓN SALDO (INPUT)
// =======================
inputSaldo.addEventListener('input', function (e) {

    let valor = e.target.value.replace(/[^0-9.]/g, '');
    const puntos = valor.split('.').length - 1;

    if (puntos > 1) {
        valor = valor.slice(0, -1);
    }

    e.target.value = valor ? valor + " €" : "";
});


// =======================
// SUBMIT FINAL
// =======================
formulario.addEventListener('submit', function (e) {

    let valido = true;

    // limpiar mensajes
    mensajeError.textContent = "";
    mensajeEdad.textContent = "";
    mensajeDNI.textContent = "";

    // NOMBRE
    if (!validarNombre()) {
        mensajeError.textContent = "Nombre inválido";
        valido = false;
    }

    // EDAD
    if (!validarEdad()) {
        mensajeEdad.textContent = "Debes ser mayor de 18 años";
        valido = false;
    }

    // CP
    if (!validarCP()) {
        valido = false;
    }

    // EMAIL
    if (!validarEmail()) {
        mensajeError.textContent = "Email inválido";
        valido = false;
    }

    // DNI
    if (!validarDNI()) {
        mensajeDNI.textContent = "DNI obligatorio o incorrecto";
        mensajeDNI.style.color = "red";
        valido = false;
    } else {
        mensajeDNI.textContent = "DNI válido";
        mensajeDNI.style.color = "green";
    }

    // IBAN
    if (!validarIBAN(campoIBAN.value)) {
        mensajeError.textContent = "IBAN obligatorio o incorrecto";
        valido = false;
    }

    // BLOQUEO FINAL
    if (!valido) {
        e.preventDefault();
    }

});
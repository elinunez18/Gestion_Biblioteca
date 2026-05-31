
var books = [];


function addBook() {

  var input = document.getElementById('book-input');
  var titulo = input.value.trim(); 

  if (titulo === '') {
    alert('Escribe un título antes de añadir.');
    return; 
  }

  var yaExiste = false;
  for (var i = 0; i < books.length; i++) {
    if (books[i].toLowerCase() === titulo.toLowerCase()) {
      yaExiste = true;
      break; 
    }
  }

  if (yaExiste) {
    alert('Este libro ya está en el catálogo. No se puede duplicar.');
    return;
  }

  books.push(titulo);

  mostrarLibros();

  input.value = '';
  input.focus();
}

function mostrarLibros() {

  var ul = document.getElementById('book-list');
  var contador = document.getElementById('book-count');

  
  ul.innerHTML = '';

  for (var i = 0; i < books.length; i++) {
    var li = document.createElement('li');
    li.textContent = books[i];
    ul.appendChild(li);
  }

  contador.textContent = books.length + ' libros en el catálogo';
}


var members = [];


function validarSocioNum() {
  var input = document.getElementById('socio-num');
  var error = document.getElementById('err-socio-num');
  var valor = input.value.trim();

  if (valor === '') {
    error.textContent = 'El número de socio no puede quedar vacío.';
    input.className = 'invalido';
    return false; 
  }

  error.textContent = '';
  input.className = 'valido';
  return true; 
}

function validarNombre() {
  var input = document.getElementById('nombre');
  var error = document.getElementById('err-nombre');
  var valor = input.value.trim();

  if (valor === '') {
    error.textContent = 'El nombre no puede quedar vacío.';
    input.className = 'invalido';
    return false;
  }

  error.textContent = '';
  input.className = 'valido';
  return true;
}

function validarApellido() {
  var input = document.getElementById('apellido');
  var error = document.getElementById('err-apellido');
  var valor = input.value.trim();

  if (valor === '') {
    error.textContent = 'El apellido no puede quedar vacío.';
    input.className = 'invalido';
    return false;
  }

  error.textContent = '';
  input.className = 'valido';
  return true;
}

function validarEdad() {
  var input = document.getElementById('edad');
  var error = document.getElementById('err-edad');
  var valor = input.value.trim();

  if (valor === '') {
    error.textContent = 'La edad no puede quedar vacía.';
    input.className = 'invalido';
    return false;
  }

  var numero = parseInt(valor); 
  if (numero < 12 || numero > 90) {
    error.textContent = 'La edad debe estar entre 12 y 90 años.';
    input.className = 'invalido';
    return false;
  }

  error.textContent = '';
  input.className = 'valido';
  return true;
}

function validarLibros() {
  var input = document.getElementById('libros');
  var error = document.getElementById('err-libros');
  var valor = input.value.trim();

  if (valor === '') {
    error.textContent = 'El número de libros no puede quedar vacío.';
    input.className = 'invalido';
    return false;
  }

  var numero = parseInt(valor);
  if (numero < 1 || numero > 8) {
    error.textContent = 'Debe ser un número entre 1 y 8.';
    input.className = 'invalido';
    return false;
  }

  error.textContent = '';
  input.className = 'valido';
  return true;
}


document.getElementById('socio-num').addEventListener('blur', validarSocioNum);
document.getElementById('nombre').addEventListener('blur', validarNombre);
document.getElementById('apellido').addEventListener('blur', validarApellido);
document.getElementById('edad').addEventListener('blur', validarEdad);
document.getElementById('libros').addEventListener('blur', validarLibros);


// ── Registrar socio (botón Aceptar) ──
function registrarmiembro() {


  var ok1 = validarSocioNum();
  var ok2 = validarNombre();
  var ok3 = validarApellido();
  var ok4 = validarEdad();
  var ok5 = validarLibros();

  
  var errores = [];
  if (!ok1) errores.push('El campo número de socio no puede quedar vacío.');
  if (!ok2) errores.push('El campo nombre no puede quedar vacío.');
  if (!ok3) errores.push('El campo apellido no puede quedar vacío.');
  if (!ok4) errores.push('El campo edad no puede quedar vacío o es inválido.');
  if (!ok5) errores.push('El campo libros prestados no puede quedar vacío o es inválido.');

  var errorBox = document.getElementById('error-box');
  var errorList = document.getElementById('error-list');

  
  if (errores.length > 0) {
    errorBox.style.display = 'block';
    errorList.innerHTML = '';
    for (var i = 0; i < errores.length; i++) {
      var li = document.createElement('li');
      li.textContent = errores[i];
      errorList.appendChild(li);
    }
    return;
  }

  
  errorBox.style.display = 'none';

 
  var socio = {
    num:      document.getElementById('socio-num').value.trim(),
    nombre:   document.getElementById('nombre').value.trim(),
    apellido: document.getElementById('apellido').value.trim(),
    edad:     parseInt(document.getElementById('edad').value),
    libros:   parseInt(document.getElementById('libros').value)
  };

  
  members.push(socio);

 
  mostrarSocios();

  
  actualizarEstadisticas();

  
  limpiarFormulario();

  alert('Socio "' + socio.nombre + ' ' + socio.apellido + '" registrado correctamente.');
}


function mostrarSocios() {
  var ul = document.getElementById('member-list');
  ul.innerHTML = '';

  for (var i = 0; i < members.length; i++) {
    var li = document.createElement('li');
    li.textContent = members[i].nombre + ' ' + members[i].apellido;
    ul.appendChild(li);
  }
}


function actualizarEstadisticas() {
  var total = members.length;

  // Sumamos todas las edades
  var sumaEdades = 0;
  var sumaLibros = 0;
  for (var i = 0; i < members.length; i++) {
    sumaEdades += members[i].edad;
    sumaLibros += members[i].libros;
  }

  var promedio = (sumaEdades / total).toFixed(1); // toFixed(1) = 1 decimal

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-avg').textContent   = promedio;
  document.getElementById('stat-books').textContent = sumaLibros;
}

function limpiarFormulario() {
  document.getElementById('socio-num').value = '';
  document.getElementById('nombre').value    = '';
  document.getElementById('apellido').value  = '';
  document.getElementById('edad').value      = '';
  document.getElementById('libros').value    = '';

 
  var inputs = document.querySelectorAll('#seccion-socios input');
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].className = '';
  }
}
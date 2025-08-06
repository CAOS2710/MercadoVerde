/*Slider Anuncios/Imagenes*/

document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll(".slide");
    let currentIndex = 0;
  
    setInterval(() => {
      slides[currentIndex].style.transform = "translateX(-100%)";
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].style.transform = "translateX(0)";
    }, 5000);
});

/*Cargar Tabs en Index*/
  
function cargarpaginaPerfil (url,targetId){

    fetch(url)
      .then(response => response.text())
      .then(data => {
        document.getElementById(targetId).innerHTML = data;
      })
      .catch(error => console.error('Error:', error));
}
  
cargarpaginaPerfil('perfilUsuarioAdmin.html', 'insertJS');

function cargarpaginaSolicitud (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaSolicitud('solicitudesAdmin.html', 'insertJS');


function cargarpaginaRep (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaRep('reporteriaAdmin.html', 'insertJS');

function cargarpaginaRepMens(url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaRepMens('reporteriaMensual.html', 'encuadreReport');

function cargarpaginaRepSem(url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaRepSem('reporteriaSemanal.html', 'encuadreReport');

function cargarpaginaSoliciPend(url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
  }

  cargarpaginaSoliciPend('solicitudPendientes.html', 'encuadreSolicitudes');

function cargarpaginaSoliciPas(url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaSoliciPas('solicitudPasadas.html', 'encuadreSolicitudes');

function cargarpaginaHome (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaHome('homeAdmin.html', 'insertJS');

function cargarpaginProductosAdmin (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginProductosAdmin('productosAdmin.html', 'insertJS');

function cargarpaginaListaProductos (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaListaProductos('productsAdmin.html', 'insertJS');

function cargarpaginaItem (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaItem('itemAdmin.html', 'insertJS');

function cargarpaginaItem2 (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaItem2('item2Admin.html', 'insertJS');

function cargarpaginaCatAdmin (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaCatAdmin('catalogoAdmin.html', 'insertJS');

function cargarpaginaCatTramos (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaCatTramos('tramosAdmin.html', 'insertJS');


/*Notificaciones*/

function notificacion() {
  document.getElementById("btnNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.add("open");
  });
  
  document.getElementById("closeNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.remove("open");
  });
}

/*Reportes*/

function buscarReporteSemanal() {
  var entradaFechaEmp = document.getElementById("reporteFechaEmp");
  var entradaFechaTer = document.getElementById("reporteFechaTer");

  var fechaEmp = entradaFechaEmp.value;
  var fechaTer = entradaFechaTer.value;

  var rangoFechasVar = `<p style="font-size:20px; margin-left:25%; margin-top:1%; margin-bottom:5%;">Fechas de Reporte: ` + fechaEmp + " al " + fechaTer; + `</p>`;

  if (fechaEmp<=fechaTer){

  var BusquedaSemanal = `<i class="fa-solid fa-file-arrow-down" style="font-size:60px; margin-left:25%; margin-top:5%; cursor:pointer;"></i> 
  <p style="font-size:20px; margin-left:25%; margin-top:1%;">Descargar Reporte</p>`;

  document.getElementById("reporteBusqueda").innerHTML = BusquedaSemanal + rangoFechasVar;
  }
  else {
    var busquedaFalso = `<i class="fa-sharp fa-regular fa-circle-xmark" style="font-size:60px; margin-left:25%; margin-top:5%;"></i> 
    <p style="font-size:20px; margin-left:25%; margin-top:1%;">El rango dado no es válido. La Fecha de Inicio no debe superar a la Fecha Final.</p>`;

    document.getElementById("reporteBusqueda").innerHTML = busquedaFalso + rangoFechasVar;
  }
}

function buscarReporteMensual() {
  var mesEntrada = document.getElementById("mesConsultado");

  var mesBuscado = mesEntrada.value;

  var mesVar = `<p style="font-size:20px; margin-left:25%; margin-top:1%; margin-bottom:5%;">El Mes consultado es ` + mesBuscado + `</p>`;

  var BusquedaMensual = `<i class="fa-solid fa-file-arrow-down" style="font-size:60px; margin-left:25%; margin-top:5%; cursor:pointer;"></i> 
  <p style="font-size:20px; margin-left:25%; margin-top:1%;">Descargar Reporte</p>`;

  document.getElementById("reporteBusqueda").innerHTML = BusquedaMensual + mesVar;
}

/*Solicitudes*/

function diplayDetalles1() {
  const toggleButton = document.getElementById('displayAbajoHist1');
  const targetElement = document.getElementById('accordion1');
  
  toggleButton.addEventListener('click', function() {
    if (targetElement.style.display === 'block') {
      targetElement.style.display = 'none';
    } else {
      targetElement.style.display = 'block';
    }
  });
}
  
function diplayDetalles2() {
  const toggleButton = document.getElementById('displayAbajoHist2');
  const targetElement = document.getElementById('accordion2');
  
  toggleButton.addEventListener('click', function() {
    if (targetElement.style.display === 'block') {
      targetElement.style.display = 'none';
    } else {
      targetElement.style.display = 'block';
    }
  });
}

function diplayDetalles3() {
  const toggleButton = document.getElementById('displayAbajoHist3');
  const targetElement = document.getElementById('accordion3');
  
  toggleButton.addEventListener('click', function() {
    if (targetElement.style.display === 'block') {
      targetElement.style.display = 'none';
    } else {
      targetElement.style.display = 'block';
    }
  });
}
  
function diplayDetalles4() {
  const toggleButton = document.getElementById('displayAbajoHist4');
  const targetElement = document.getElementById('accordion4');
  
  toggleButton.addEventListener('click', function() {
    if (targetElement.style.display === 'block') {
      targetElement.style.display = 'none';
    } else {
      targetElement.style.display = 'block';
    }
  });
}

/*Productos*/

function botonDeBaja() {
  const botonBaja = document.getElementById("butonDarBaja");
  const backIcon = document.getElementById("iconoGoBack");

function addIcon() {
var escribeIcono = `<i class="fa-solid fa-rotate-left" id=iconGoBack style="display:flex; margin-left:1%; margin-bottom:2%; cursor:pointer" onclick="revertButtonChanges()"></i>`
var escribeSpan = `<span style="display:flex; font-size:10px">Reactiva el Producto</span>`;

document.getElementById("iconoGoBack").innerHTML = escribeIcono + escribeSpan;
}

function removeIcon() {
  const icon = botonBaja.querySelector('.iconGoBack');
  if (icon) {
    icon.remove();
  }
}

botonBaja.addEventListener('click', function() {
  if (!botonBaja.disabled) {
    botonBaja.textContent = 'Producto de Baja';
    botonBaja.disabled = true;
    addIcon();
  }
});
}



function removeIcon2() {
  const backIcon = document.getElementById("iconoGoBack");
  var escribeIcono = `<i class="fa-solid fa-rotate-left" id=iconGoBack style="display:flex; float: right; margin-left:1%; margin-bottom:2%; cursor:pointer" onclick="revertButtonChanges()"></i>`
  var escribeSpan = `<span>Reactiva el Producto</span>`;

  document.getElementById("iconoGoBack").innerHTML = '';

}

function revertButtonChanges () {
  const botonBaja = document.getElementById("butonDarBaja");
  botonBaja.textContent = 'Dar de Baja al Producto';
  botonBaja.disabled = false;
  removeIcon2();
}

/*Catalogo*/

function botonesAnadirRemover() {
  var botonesRemoverAnadir = document.getElementById("insertRemoveAddButtons");
  var dibujarBotonRemover = `<i class="fa-sharp fa-solid fa-circle-minus" style="cursor:pointer;"></i><span style="font-size:10px; padding-left:1%; padding-right:5%; cursor:pointer;">Quitar Categoría</span>`;
  var dibujarBotonAnadir = `<i class="fa-sharp fa-solid fa-circle-plus" style="padding-left:20%; cursor:pointer;"></i><span style="font-size:10px; padding-left:1%; padding-right:5%; cursor:pointer;">Añadir Categoría</span>`;
  var dibujarBotonCerrar = `<i class="fa-solid fa-circle-xmark" style="cursor:pointer;" onclick="revertirEditor()"></i><span style="font-size:10px; padding-left:1%; padding-right:5%; cursor:pointer;">Cerrar Editor</span>`;

  document.getElementById("insertRemoveAddButtons").innerHTML = dibujarBotonAnadir + dibujarBotonRemover + dibujarBotonCerrar;

}

function cerrarEditor() {

  document.getElementById("insertRemoveAddButtons").innerHTML = '';
}

function revertirEditor() {
  var botonesRemoverAnadir = document.getElementById("insertRemoveAddButtons");
  cerrarEditor()
}
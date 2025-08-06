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

function cargarpaginaCat (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaCat('producto.html', 'insertJS');

function cargarpaginaHome (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaHome('homeCliente.html', 'insertJS');

function cargarpaginaHist (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaHist('/historialCompra/historialCompra.html', 'insertJS');

function cargarpaginaPerfil (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaPerfil('perfilUsuario.html', 'insertJS');

function cargarpaginaCarritoComp (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaCarritoComp('carrito.html', 'insertJS');

function cargarpaginaPago (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaPago('payment.html', 'insertJS');

function cargarpaginaListaProductos (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaListaProductos('products.html', 'insertJS');

function cargarpaginaItem (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaItem('item.html', 'insertJS');

function cargarpaginaItem2 (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaItem2('item2.html', 'insertJS');

/*Carrito de Compras*/

function carrito() {
document.getElementById("btnCarrito").addEventListener("click", function() {
  document.getElementById("cart").classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", function() {
  document.getElementById("cart").classList.remove("open");
});
}

function carritoClose() {
  document.getElementById("cart").classList.remove("open");
}

/*Notificaciones*/

function notificacion() {
  document.getElementById("btnNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.add("open");
  });
  
  document.getElementById("closeNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.remove("open");
  });
  }
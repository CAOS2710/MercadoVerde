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

cargarpaginaPerfil('perfilUsuarioVend.html', 'insertJS');

function cargarpaginaOrd (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaOrd('ordenesVend.html', 'insertJS');

function cargarpaginaOrdAct (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaOrdAct ('ordenesActivas.html', 'ordenes');

function cargarpaginaOrdPas (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaOrdPas ('ordenesPasadas.html', 'ordenes');

function cargarpaginaHome (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaHome('homeVend.html', 'insertJS');

function cargarpaginaRep (url,targetId){

  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

cargarpaginaRep('reporteVentas.html', 'insertJS');


/*Notificaciones*/

function notificacion() {
  document.getElementById("btnNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.add("open");
  });
  
  document.getElementById("closeNotif").addEventListener("click", function() {
    document.getElementById("notif").classList.remove("open");
  });
}

/*Ordenes*/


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
document.addEventListener("scroll",function(){
    var logoHeader = document.getElementById("logoHeader");
    var scrollPosition = window.scrollY;
    var btnRegistro = document.getElementById("btnRegistro");
    var btnLogin = document.getElementById("btnLogin");

    if(scrollPosition > 80){
        logoHeader.style.width = "10%";
        logoHeader.style.height = "10%";
        logoHeader.style.right = "0";
        logoHeader.style.left = "0";
        logoHeader.style.top = "0";
        btnLogin.style.top = "7%";
        btnRegistro.style.top = "7%";
    }
    else{
        logoHeader.style.width = "40%";
        logoHeader.style.height = "40%";
        logoHeader.style.right = "25%";
        logoHeader.style.left = "28%";
        logoHeader.style.top = "5px";
        btnLogin.style.top = "5%";
        btnRegistro.style.top = "5%";
    }
});
document.addEventListener("scroll",function(){
    var logoHeader = document.getElementById("logoHeader");
    var scrollPosition = window.scrollY;
    var btnRegistro = document.getElementById("btnRegistro");
    var btnLogin = document.getElementById("btnLogin");
    var logoHeader = document.getElementById("logoHeader")

    if(scrollPosition > 80){
        logoHeader.style.width = "10%";
        logoHeader.style.height = "10%";
        logoHeader.style.right = "0";
        logoHeader.style.left = "0";
        logoHeader.style.top = "0";
        btnLogin.style.top = "7%";
        btnRegistro.style.top = "7%";
        logoHeader.style.cursor = "auto";
    }
    else{
        logoHeader.style.width = "40%";
        logoHeader.style.height = "40%";
        logoHeader.style.left = "30%";
        logoHeader.style.top = "5px";
        btnLogin.style.top = "5%";
        btnRegistro.style.top = "5%";
        logoHeader.style.cursor = "pointer";
    }
});

function redirijeLogin() {
    window.location.href = 'landinglogin2.html';
}

function redirijeRegistro() {
    window.location.href = 'landingregistro.html';
}

function redirijeLanding() {
    window.location.href = 'landing.html';
}

function redirijePassReset() {
    window.location.href = 'landingpassReset.html';
}

/*Validaciones*/

function soloNum1() {
    document.getElementById("casillaUser").addEventListener("input", function(event) {
        let value = this.value;
        let newValue = value.replace(/\D/g, '');
        this.value = newValue;
    })
};

function soloNum2() {
    document.getElementById("casillaCed").addEventListener("input", function(event) {
        let value = this.value;
        let newValue = value.replace(/\D/g, '');
        this.value = newValue;
    })
};

function soloNum3() {
    document.getElementById("casillaTel").addEventListener("input", function(event) {
        let value = this.value;
        let newValue = value.replace(/\D/g, '');
        this.value = newValue;
    })
};


function soloText1() {
    document.getElementById("casillaNom").addEventListener("input", function(event) {
        let value = this.value;
        let newValue = value.replace(/[^a-zA-Z]/g, '');
        this.value = newValue;
    });
};

function soloText2() {
    document.getElementById("casillaApe").addEventListener("input", function(event) {
        let value = this.value;
        let newValue = value.replace(/[^a-zA-Z]/g, '');
        this.value = newValue;
    });
};

function revisaPassCoincide() {
    let password = document.getElementById("casillaPass").value;
    let confirmPassword = document.getElementById("casillaPassConfirm").value;
    let passwordMatchMessage = document.getElementById("passCoincide");

    if (password !== confirmPassword) {
        passwordMatchMessage.style.display = "inline";
    } else {
        passwordMatchMessage.style.display = "none";
    }
}

/*function caracterNoValido() {
    document.getElementById("numberInput").addEventListener("input", function(event) {
        let value = this.value;
        let containsInvalidCharacter = /[^0-9]/.test(value);
        let invalidCharacterMessage = document.getElementById("invalidCharacter");
        if (containsInvalidCharacter) {
            invalidCharacterMessage.style.display = "inline";
        } else {
            invalidCharacterMessage.style.display = "none";
        }
    })
};*/

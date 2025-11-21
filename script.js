let correos = [
 {texto:"Actualice su contraseña aquí: http://seguridad-falsa.com", tipo:"phishing"},
 {texto:"Recordatorio de matrícula disponible en la plataforma oficial.", tipo:"legit"}
];
let actual = 0;

function login(){
 document.getElementById("simulador").style.display="block";
 mostrarCorreo();
}

function mostrarCorreo(){
 document.getElementById("correo").innerText = correos[actual].texto;
}

function marcar(t){
 let r = document.getElementById("resultado");
 if(t === correos[actual].tipo){ r.innerText = "Correcto"; }
 else{ r.innerText = "Incorrecto"; }
}

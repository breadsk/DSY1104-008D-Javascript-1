
//const btnEnviar = window.document.querySelector("#btnEnviar");
const btnEnviar = document.getElementById("btnEnviar");
btnEnviar.addEventListener("click",(e)=> {
    e.preventDefault();
    
    let nombre = document.getElementById("txtNombre").value;
    let lblErrorNombre = document.getElementById("lblErrorNombre")
    lblErrorNombre.innerHTML = "";

    if(nombre === ""){
        lblErrorNombre.innerHTML = "Nombre debe ser obligatorio";
        lblErrorNombre.style.color = "red";
        lblErrorNombre.style.fontWeight = "bold";
        return;
    }
    
    console.log("Datos guardados con exito");

})


// Realizar un código para ejecutar una función callback después 2 segundos 
const callback = (callback) =>{
    console.log("iniciando...");
    setTimeout(() => {
        console.log("completado");
        callback();
    }, 2000);
}
const miFuncion=()=>{
    console.log("finalizado...");
}
callback(miFuncion);
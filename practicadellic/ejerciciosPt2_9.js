/* Proporcione un ejemplo para migrar una función con promesas a async/await */
const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("promesa resuelta");
    }, 1000);
});

promesa.then((resultado) => {
    console.log(resultado);
});
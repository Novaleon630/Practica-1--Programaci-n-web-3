//1. Crear una función que cuente cuántas veces aparece cada vocal en un texto y devuelva el resultado en un objeto. 
function contarvoc(texto) {
    let vocales = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i].toLowerCase();

        if(caracter==="a"){
            vocales.a++;
        }else{
            if(caracter==="e"){
                vocales.e++;
            }else{
                if(caracter==="i"){
                    vocales.i++;
                }else{
                    if(caracter==="o"){
                        vocales.o++;
                    }else{
                        if (caracter==="u") {
                            vocales.u++;
                        }
                    }
                }
            }
        }

    }
    return vocales;
}
console.log(contarvoc("murcielago"));
console.log("==============================================================");


//2.Crear una función que invierta el orden de las palabras en una frase. 
function mifuncion(cad) {
    let aux="";
    for(let i = cad.length-1; i >= 0; i--){
        aux = aux + cad[i];
    }
    return aux;
    
}
console.log(mifuncion("nivardo"));
console.log("==============================================================");

//3.Crear una función que reciba un arreglo de números y devuelva en un objeto a los pares e impares: 
const separarparesimpares = (arreglo) => ({
    pares: arreglo.filter(n => n % 2 === 0),
    impares: arreglo.filter(n => n % 2 !== 0)
});

let obj = separarparesimpares([1, 2, 3, 45, 5, 7, 8]);
console.log(obj.pares);
console.log(obj.impares);
console.log("==============================================================");

//4.Crear una función que reciba un arreglo de números y devuelva el número mayor y el menor, en un objeto. 
function encontrarmaymen(numeros){
    let mayor = numeros[0];
    let menor = numeros[0];
    for (let i = 0; i < numeros.length; i++) {
        if(numeros[i]>mayor){
            mayor=numeros[i];
        }else{
            if(numeros[i]<menor){
                menor=numeros[i]
            }
        }        
    }
    return {mayor, menor};
}
let obj2 = encontrarmaymen([1,5,23,7,9]);
console.log(obj2);

console.log("==============================================================");

//5.Crear una función que determine si una cadena es palíndromo (se lee igual al derecho y al revés).

const palindromo = (cad) =>{
    let aux=cad;
    let aux2="";
    for (let i = 0; i < cad.length; i++) {
        aux2 = aux2 + cad[cad.length-i-1];
    }
    if (aux === aux2) {
        return true;
    } else {
        return false;
    }
}
let band = palindromo("reconocer");
console.log(band);

console.log("==============================================================");
//6.Tomar los dos primeros elementos de un arreglo y almacenarlos en dos variables mediante desestructuración.
const arreglo=[4,5,6,7,89,90];
let [primero]=arreglo;
let [,segundo]=arreglo;
console.log(primero,segundo);
console.log("==============================================================");

//7. . Almacenar el resto de los elementos de un arreglo sin tomar en cuenta los dos primeros elementos de un arreglo, mediante desestructuración. 
const arreglo2=[2,3,4,5,6,7,5,2,3];

let[ , , ...resto]=arreglo2;
const r=resto;
console.log(r);
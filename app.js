// let colores = ["Rojo","Azul","Verde"];

// console.log(colores);
// colores.splice(2,0, "Rosado");
// console.log(colores);


// for(let i = 0; i < colores.length; i++){
//     if (colores[i] =='Azul'){
//         colores.splice(i,1);
//     }
//     console.log(colores[i]);
// }


// console.log(colores);

//A. Manipulación de arreglos
// punto a
// let verduras =["Tomate","Lechuga","Cebolla","Pimenton"];
// console.log(verduras);

// // punto b
// verduras.push("Apio");
// console.log(verduras);
// verduras.pop();
// console.log(verduras);
// verduras.unshift("Auyama");
// console.log(verduras);
// verduras.shift();
// console.log(verduras);

// // punto c
// console.log(verduras.length);
// console.log(verduras);

//B. Recorridos del arreglo
//punto a
// for (let i=0; i < verduras.length; i++){
//     console.log(`el indice es: ${i} y el valor es: `+ verduras[i]);
// }

// //punto b
// for (let verde of verduras){
//     console.log(verde);
// }

//C. Construcción y lectura de objetos
//punto a

import libreria from 'prompt-sync';
const prompt=libreria();

//punto a
// const lapicero={
//     marca: "",
//     color: "", 
//     tapa: "",
//     punta: "",
// };

// punto b
// console.log(Object.keys(lapicero));

// for (let key in lapicero){
//     console.log(key);
//     lapicero[key]=prompt(`Ingrese el valor de ${key} `);
// }
// console.log(lapicero);

// Arreglo de objetos (integración)
//punto a
let cuaderno,teclados,audifonos;
let inventario=[
    cuaderno=
    {
        hojas: 0,
        color: "",
        valor:0
    }, 
    teclados=
    {
        color: "",
        marca:"",
        valor: 0
    }, 
    audifonos={
        marca: "",
        color: "",
        valor:0,
        estado: ""
    }];

// punto b
const llenar=(inventario) =>{
    // prompt(`Ingrese algo para: ${inventario}`);
    for (const key in inventario){
        inventario[key]=prompt(`Ingrese el valor de ${key} `);
    }
    console.log(inventario);
    
}

for(let i=0; i<inventario.length; i++){
    llenar(inventario[i]);
}

console.log(inventario);

// punto b





// punto c

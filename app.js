// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Hay que tener en cuenta el tema de las variables arreglos funciones eventos objetos etc


const inputLista = document.getElementById("amigo");
const lista = [];
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado"); // corregido

function agregarAmigo(){

    if (inputLista.value.trim() === "") { 
        alert("Por favor, escribe un nombre antes de añadir.");
        return; 
    }

    lista.push(inputLista.value); 
    ulListaAmigos.innerHTML += `<li>${inputLista.value}</li>`;
};

function sortearAmigo(){
    const random = Math.floor(Math.random() * lista.length); // corregido
    const amigoSec = lista[random];
    ulResultado.innerHTML = `<li>El amigo secreto es: ${amigoSec}</li>`;
}
let db;
let formulario;

const paises = ["Boliva", "Ecuador","Peru","Chile"];

document.addEventListener("DOMContentLoaded",  () => {
     const request = window.indexedDB.open('UsuariosDB', 1);
     request.onerror = (error) =>{
                console.log("Erro al abrir la base de datos", error);
            };
    request.onsuccess = (event) => {
        db = event.target.result;
        console.log("La base de datos esta lista");
        llenarPais();
    };     
    request.onupgradeneeded = (event) => {
        console.log(event);
        db = event.target.result;
                console.log(db);
        const objetoUsuario = db.createObjectStore("usuario", {keyPath : "id", autoIncrement :true } );
        objetoUsuario.createIndex("nombre", "nombre", {unique: false});
        objetoUsuario.createIndex("correo", "correo", {unique: false});
        objetoUsuario.createIndex("edad", "edad", {unique: false});
        objetoUsuario.createIndex("pais", "pais", {unique: false});
        console.log("objeto creado", objetoUsuario);
    }
});

function llenarPais(){
    const selectPaises = document.getElementById("pais");
    console.log(paises);
    paises.forEach( p => {
        const opciones = document.createElement("option");
        opciones.value = p;
        opciones.textContent = p;
        selectPaises.appendChild(opciones);
    });
    console.log("llenado de paises");
}


// let db;
//         window.onload = function() {
//             const dbConnection = window.indexedDB.open('universidadUAB', 1);
//             dbConnection.onsuccess = () => {
//                 // db = dbConnection.result;
//                 db = e.target.result;
//                 console.log("Base de datos abierta", db);
//                 mostrarEstudiante();
//             }   
//             dbConnection.onerror = (error) =>{
//                 console.log(error);
//             }   
//             dbConnection.onupgradeneeded = (e) => {
//                 db = e.target.result;//elemento que nos devuelve
//                 console.log("Crear objetos de DB", db);
//                 const coleccionObjetos = db.createObjectStore('estudiantes', {
//                     keyPath: 'id', autoIncrement :true
//                 });
//                 coleccionObjetos.createIndex("facultad","facultad", {unique : false})

//             }
//         };
//         // Agregar estudiante
//         document.getElementById("formEstudiante").addEventListener("submit", function(e){
//             e.preventDefault();
//             const nombre = document.getElementById("nombreEstudiante").value;
//             const facultad = document.getElementById("facultadSelect").value;
//             const transacEstudiante = db.transaction("estudiantes","readwrite");
//             const objectEstudiante =  transacEstudiante.objectStore("estudiantes");
//             objectEstudiante.add ({nombre, facultad });
//             transacEstudiante.oncomplete = () => {
//                 e.target.reset();
//                 mostrarEstudiante();
//             };
//         });

//         function mostrarEstudiante (){
//             const tbody = document.querySelector("#tablaEstudiante tbody");
//             tbody.innerHTML ="";
//             const leerInfo = db.transaction("estudiantes","readonly");
//             const objectLectura = leerInfo.objectStore("estudiantes");
//             objectLectura.openCursor().onsuccess = function (e) {
//                 const cursor = e.target.result;
//                 if (cursor){
//                     const {nombre, facultad} = cursor.value;
//                     const fila = `<tr><td>${nombre}</td>  <td>${facultad}</td></tr>`;
//                     tbody.innerHTML += fila;
//                     cursor.continue();
//                 }
//             };
//         }
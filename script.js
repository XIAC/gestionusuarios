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
  
    };     
    request.onupgradeneeded = (event) => {
        db = event.target.result;
        const objetoUsuario = db.createObjectStore("usuario", {keyPath : "id", autoIncrement :true } );
        objetoUsuario.createIndex("nombre", "nombre", {unique: false});
        objetoUsuario.createIndex("correo", "correo", {unique: false});
        objetoUsuario.createIndex("edad", "edad", {unique: false});
        objetoUsuario.createIndex("pais", "pais", {unique: false});
        console.log("objeto creado", objetoUsuario);
    }
    llenarPais();
    formulario = document.getElementById("formularioUsuario");
    formulario.addEventListener("submit",agregarUsuario);

    document.getElementById("verdatos").addEventListener("click",mostrarUsuario );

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

function agregarUsuario(e){
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("email").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const pais = document.getElementById("pais").value.trim();
    if (!nombre || !correo || !edad || !pais) {
        return alert("Todos los campos son obligatorios");
    }
    const tUsuario = db.transaction("usuario","readwrite");
    const oUsuario =  tUsuario.objectStore("usuario");
    const usuario = {nombre, correo, edad, pais};
    const request = oUsuario.add(usuario);
    request.onerror = (error) =>{
                console.log("Error en la tabla usuario", error);
            };
    request.onsuccess = () => {
        console.log("Usuario Agregados");
        mostrarUsuario();
    };    
}

function mostrarUsuario() {
    const listaUsuarios = document.getElementById("lista");
    listaUsuarios.innerHTML = "";
    const lecturaUsuarios = db.transaction("usuario","readonly");
    const oListaUsuario =  lecturaUsuarios.objectStore("usuario");
    const request = oListaUsuario.openCursor();
    request.onsuccess = (event) => {
        const cursor = event.target.result;
        if (cursor) {
            const usuario = cursor.value;
            console.log("item",usuario);
            const div = document.createElement("div");
            div.classList.add("usuario");
            div.innerHTML = `
                <p><strong>Nombre:</strong> <i> ${usuario.nombre}</i> </p>
                <p><strong>Correo:</strong> <i> ${usuario.correo}</i> </p>
                <p><strong>Edad:</strong> <i> ${usuario.edad}</i> </p>
                <p><strong>Pais:</strong> <i> ${usuario.pais}</i> </p>
            `;
            listaUsuarios.appendChild(div);
            cursor.continue();
        }
    }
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
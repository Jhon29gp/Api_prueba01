/*fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    data.forEach(usuario => {
      console.log(usuario.name);
    });
  });*/

document.addEventListener("DOMContentLoaded", async function() {
    let usuarios = await obtenerUsuarios();
    let listaUsuarios = document.getElementById("listaUsuarios");

    usuarios.forEach(user => {
       let li = document.createElement("li");
       li.textContent = user.name;  
       listaUsuarios.appendChild(li);
    })

});

async function obtenerUsuarios() {

    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    let usuarios = await response.json();

    return usuarios;
}
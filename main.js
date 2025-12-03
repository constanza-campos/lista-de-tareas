//Variables vacias para almacenar las tareas y controlar el bucle
let tareas = [];
//Variable para controlar si el usuario quiere continuar agregando tareas (true/false) con el confirm
let continuar;

do {
    //Ingresar una tarea mediante prompt
    let nuevaTarea = prompt("Ingresa una tarea:");
    //Verificar que la 
    if (nuevaTarea !== null && nuevaTarea !== "") {
        //se guarda al final del array
        tareas.push(nuevaTarea);
    }

    //Preguntar si quiere agregar otra tarea
    continuar = confirm("¿Quieres agregar otra tarea?");


} while (continuar);
//Mostrar todas las tareas ingresadas con su posicion en el array (enumeradas)
for (let i = 0; i < tareas.length; i++) {
    //aqui el console log i + 1 coloca el numero de la tarea ya que el otro es el indice original en 0
    console.log((i + 1) + ". " + tareas[i]);
}
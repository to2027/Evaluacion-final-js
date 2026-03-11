// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
let grades = [9, 6, 7 , 8, 10, 5];
// 2. Crear un array llamado teachers con nombres de profesores.
let teachers = ["Kevin", "Analu", "Blanqui", "Keiry"];
// 3. Crear un array llamado subjects con materias.
let subjects = ["Ingles", "Informatica", "Matematicas", "Ciencias"];

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
let gradeInput = document.getElementById("gradeInput");
// output
let output = document.getElementById("output");
// showGradesBtn
let button1 = document.getElementById("showGradesBtn");
// averageBtn
let button2 = document.getElementById("averageBtn");
// searchGradeBtn
let button3 = document.getElementById("searchGradeBtn");
// teachersBtn
let button4 = document.getElementById("teachersBtn");
// bestGradeBtn
let button5 = document.getElementById("bestGradeBtn");

//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.
button1.onclick = function (){
// Pasos:
// limpiar output
output.textContent = ""
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output
for (let index = 0; index < grades.length; index++) {
    let div = document.createElement("div");
    output.textContent = grades + "," + " ";
    output.appendChild(div);
 }
}




//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.
button2.onclick = function (){
// Pasos:
// limpiar output
output.textContent = ""
// crear variable total = 0
let total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla
for (let i = 0; i < grades.length; i++) {
    output.textContent = total += grades[i]
    
    }
}

//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.
button3.onclick = function(){
// Pasos:
// limpiar output
output.textContent = ""
// obtener valor del input
let input = document.getElementById("input")
// crear variable found = false
let found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"
for (let i = 0; i < grades.length; i++) {
    output.textContent} = grades.value
     found = true
    if (grades.value === 9, 6, 7 , 8, 10, 5) {
        output.textContent = "Grade found"
    } else {
        output.textContent = "Grade not found"
    }
    
}
}

//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.
button4.onclick = function(){
// Pasos:
// limpiar output
output.textContent = ""
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"
for (let index = 0; index < teachers.length; index++) {
    let div = document.createElement("div")
    output.textContent = teachers[index] + subjects[index]
    output.appendChild(div);
}
}


//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.
button5.onclick = function(){
// Pasos:
// limpiar output
output.textContent = ""
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
let highest = grades[0]
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta
for (let i = 0; i < grades.length; i++) {
    if (grades[i] > highest) {
        highest = grades[i]     
    } 
    
    }
}
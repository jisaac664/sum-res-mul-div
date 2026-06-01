//Operaciones matematicas

//Division
function Dividir(a, b){
    if(b!= 0){
        return a/b;
    }
    else{
        return "No se puede dividir entre cero";
    }
}

//Multiplicar
const Multiplicar = (a,b) => a*b;

//Restar
const Restar = function(a,b){
    return a-b;
}

//Sumar
function Sumar (a,b){
    return a+b;
}

//Llamada a los botones
const btnSumar = document.getElementById("btnSumar"); //Llamanos a los botones por ID
const btnRestar = document.getElementById("btnRestar");
const btnMultiplicar = document.getElementById("btnMultiplicar");
const btnDividir = document.getElementById("btnDividir");

//Programacion (eventos de los botones)
btnSumar.addEventListener("click", function(){
    //Obtenemos los valores de los inputs
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    //Calculamos la respuesta llamando a la funcion
    const resultado = Sumar(num1, num2);
    alert("La respuesta es " + resultado);
});

btnRestar.addEventListener("click", function(){
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Restar(num1, num2);
    alert("La respuesta es " + resultado);
});

btnMultiplicar.addEventListener("click", function(){
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Multiplicar(num1, num2);
    alert("La respuesta es " + resultado);
});

btnDividir.addEventListener("click", function(){
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Dividir(num1, num2);
    alert("La respuesta es " + resultado);
});
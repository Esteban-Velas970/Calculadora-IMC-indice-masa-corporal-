document.getElementById("calcular").addEventListener("click", function() {
    let altura = parseFloat(document.getElementById("altura").value) / 100;
    let peso = parseFloat(document.getElementById("peso").value);
    let imc = peso / (altura * altura);
if (!altura || !peso ) {
    alert("Por favor, introduce todos los datos.");
   return; 

}

let estado ="";
if(imc < 18.5) {
    estado = "Bajo peso";
    resultado.classList.add("text-blue-500");
} else if(imc < 25) {
    estado = "Peso normal";
    resultado.classList.add("text-green-500");
} else if(imc < 30) {
    estado = "Sobrepeso";
    resultado.classList.add("text-yellow-500");
} else if (imc < 35) {
    estado = "Obesidad";
    resultado.classList.add("text-red-500");
}
    document.getElementById("resultado").value = imc.toFixed(2);

    console.log("click funcionando");

 });

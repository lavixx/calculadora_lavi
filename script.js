
const opcao = document.getElementById('opcao');
const convSelect = document.getElementById('convencao'); 
const inputsDiv = document.getElementById('inputs'); 
const resultado = document.getElementById('resultado');
const btnCalcular = document.getElementById('calculFar'); 


const spanOposto = document.getElementById('valor-oposto');
const spanAdjacente = document.getElementById('valor-adjacente');
const spanAngulo = document.getElementById('valor-angulo');
const spanHipotenusa = document.getElementById('valor-hipotenusa');

function atualizarVisualizacao() {
    
    const anguloInput = document.getElementById('angulo');
    const alturaInput = document.getElementById('altura');
    const distanciaInput = document.getElementById('distancia');
    const tipoCalculo = opcao.value;
    
    
    if(spanOposto) spanOposto.style.display = 'block';
    if(spanAdjacente) spanAdjacente.style.display = 'block';
    if(spanAngulo) spanAngulo.style.display = 'block';
    if(spanHipotenusa) spanHipotenusa.style.display = 'block';

    
    // Altura (Oposto)
    if (spanOposto) {
        const valor = alturaInput ? alturaInput.value.trim() : '';
        spanOposto.textContent = valor ? valor + ' m' : '?';
        if (tipoCalculo === 'altura') spanOposto.style.display = 'none'; 
    }

    // Distância (Adjacente)
    if (spanAdjacente) {
        const valor = distanciaInput ? distanciaInput.value.trim() : '';
        spanAdjacente.textContent = valor ? valor + ' m' : '?';
        if (tipoCalculo === 'distancia') spanAdjacente.style.display = 'none'; 
    }

    // Ângulo
    if (spanAngulo) {
        const valor = anguloInput ? anguloInput.value.trim() : '';
        spanAngulo.textContent = valor ? valor + '°' : '?';
        if (tipoCalculo === 'angulo') spanAngulo.style.display = 'none';
        else if (tipoCalculo !== 'angulo' && anguloInput == null) spanAngulo.style.display = 'none';
    }

    // Hipotenusa
    if (spanHipotenusa) {
       
        if (tipoCalculo === 'hipotenusa') {
            spanHipotenusa.textContent = '?';
        } else {
             spanHipotenusa.style.display = 'none';
        }
    }
}

function atualizarCampos() {
    const tipo = opcao.value;
    let campos = '';

    if (tipo === 'altura') {
        campos = `
            <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
            <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    } else if (tipo === 'distancia') {
        campos = `
            <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
            <input type="number" id="altura" placeholder="Altura (m)" step="any">
        `;
    } else if (tipo === 'angulo') {
        campos = `
            <input type="number" id="altura" placeholder="Altura (m)" step="any">
            <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    } else if (tipo === 'hipotenusa') {
        campos = `
            <input type="number" id="altura" placeholder="Altura (m)" step="any">
            <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    }

    inputsDiv.innerHTML = campos;
    resultado.innerHTML = '';
    
    const novosInputs = inputsDiv.querySelectorAll('input');
    
    novosInputs.forEach(input => {
        input.addEventListener('input', atualizarVisualizacao);
    });

    atualizarVisualizacao();
}


function calcular() {
    const tipo = opcao.value;
    const conv = convSelect.value;
    const angulo = parseFloat(document.getElementById('angulo')?.value);
    const altura = parseFloat(document.getElementById('altura')?.value);
    const distancia = parseFloat(document.getElementById('distancia')?.value);
    
    let res; 
    let valorCalculado = '';

    // Verifica se todos os campos necessários estão preenchidos
    if ((tipo === 'altura' && (isNaN(angulo) || isNaN(distancia))) ||
        (tipo === 'distancia' && (isNaN(angulo) || isNaN(altura))) ||
        (tipo === 'angulo' && (isNaN(altura) || isNaN(distancia))) ||
        (tipo === 'hipotenusa' && (isNaN(altura) || isNaN(distancia)))) {
        
        resultado.innerHTML = 'Por favor, preencha todos os campos!';
        
        if(tipo === 'altura') spanOposto.textContent = '?';
        if(tipo === 'distancia') spanAdjacente.textContent = '?';
        if(tipo === 'angulo') spanAngulo.textContent = '?';
        if(tipo === 'hipotenusa') spanHipotenusa.textContent = '?';
        
        return;
    }

    if (tipo === 'altura') {
        if (conv === 'codigo') {
            res = distancia * Math.tan(angulo * Math.PI / 180);
        } else { 
            res = distancia / Math.tan(angulo * Math.PI / 180);
        }
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Altura = ${valorCalculado} m`;
        spanOposto.textContent = valorCalculado + ' m';
        spanOposto.style.display = 'block'; 
        
    } 

    else if (tipo === 'distancia') {
       
        if (conv === 'codigo') {
            res = altura / Math.tan(angulo * Math.PI / 180);
        } else { 
            res = altura * Math.tan(angulo * Math.PI / 180);
        }
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Distância = ${valorCalculado} m`;
        spanAdjacente.textContent = valorCalculado + ' m';
        spanAdjacente.style.display = 'block'; 
        
    } 

    else if (tipo === 'angulo') {
        
        if (conv === 'codigo') {
            res = Math.atan(altura / distancia) * (180 / Math.PI);
        } else {
            res = Math.atan(distancia / altura) * (180 / Math.PI);
        }
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Ângulo = ${valorCalculado}°`;
        
        spanAngulo.textContent = valorCalculado + '°';
        spanAngulo.style.display = 'block'; 
    } 
    
    else if (tipo === 'hipotenusa') {
        
        res = Math.sqrt(altura * altura + distancia * distancia);
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Hipotenusa = ${valorCalculado} m`;
        
        spanHipotenusa.textContent = valorCalculado + ' m';
        spanHipotenusa.style.display = 'block';
        
        if (spanOposto) spanOposto.style.display = 'block';
        if (spanAdjacente) spanAdjacente.style.display = 'block';
    }
}


convSelect.addEventListener('change', atualizarCampos);
opcao.addEventListener('change', atualizarCampos);
btnCalcular.addEventListener('click', calcular);


atualizarCampos();
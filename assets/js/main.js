
// 🛡️ Fase 1: Vulnerar el Escáner de Acceso

function hackear_terminal(callback) {
 //verificar_password(password, funcion_callback) {
    let contraseña = prompt("Ingrese su contraseña:");
    if (!isNaN(contraseña) && contraseña.length > 5 ) {
        callback("Acceso concedido. Código numérico aceptado. Gatitos a salvo en el primer perímetro.");
    } else  {
        callback("¡ALARM! Caracteres inválidos detectados. Despliegue de seguridad iniciado.");
    }
}

hackear_terminal(function(mensaje) {
    alert("Notificación del sistema: " + mensaje);
    
    if (mensaje.includes("Acceso concedido")) {
        let numeroUsuario = prompt("Acceso confirmado. Ingrese número para abrir la Bóveda de Ronroneos");
        
        // Llamamos a la fase 2 usando la función de la fase 1
        decodificar_frecuencia(Number(numeroUsuario), function(resultadoFase2) {
            alert(resultadoFase2);
        });
    }
});

// ⏱️ Fase 2: Apertura de la Bóveda de Ronroneos
function decodificar_frecuencia(numero, callback) {
    return new Promise((resolve) => { 
        let resultado = 0; 
       
        for (let i = 1; i <= numero; i++) {
            if (i % 2 !== 0) resultado += i;
        }
        
        setTimeout(() => {
            // Enviamos el mensaje inicial a través del callback
            callback("Bóveda abierta. La frecuencia de resonancia fue " + resultado + ". Este cálculo se completó hace 5 segundos.");
            resolve(resultado);
        }, 5000); // Espera obligatoria de 5 segundos
    });
}

// ☢️ Fase 3: Sobrecarga del Núcleo de Estambre
async function sobrecargar_nucleo(numero, callback_exito, callback_peligro) {
    try { 
        // Espera los 5 segundos de la Fase 2 
        const frecuenciaObtenida = await decodificar_frecuencia(numero, (mensajeFase2) => {
            // Mostramos el mensaje intermedio directamente en la pantalla
            mostrarEnPantalla(mensajeFase2, "fase2");
        });
        
        let acumulador = 0;

    for (let i = frecuenciaObtenida; i < frecuenciaObtenida + 5; i++) {
            acumulador += i;
        }
        
    
        if (acumulador < 1000) {
            callback_exito(`Sistema desactivado con éxito. Michis liberados. Carga inyectada: ${acumulador}`);
        } else {
            callback_peligro(`¡PELIGRO INMINENTE! Sobrecarga de ${acumulador} detectada. El núcleo colapsará.`);
        }

    } catch (error) {
        console.error("Ocurrió un error:", error);
    }
}



// 📺 Función auxiliar para pintar los resultados en la página web real
function mostrarEnPantalla(texto, tipo) {
    // Crea un contenedor visual básico en la pantalla del navegador
    const contenedor = document.createElement("div");
    contenedor.style.padding = "15px";
    contenedor.style.margin = "10px 0";
    contenedor.style.fontFamily = "monospace"; // Cambiado a monospace para estilo terminal
    contenedor.style.borderRadius = "5px";
    contenedor.style.border = "1px solid #ccc";
    
    // Configuración de estilos según el tipo de mensaje
    if (tipo === "fase2") {
        contenedor.style.backgroundColor = "#e3f2fd";
        contenedor.style.color = "#0d47a1";
    } else if (tipo === "exito") {
        contenedor.style.backgroundColor = "#e8f5e9";
        contenedor.style.color = "#1b5e20";
        contenedor.style.fontWeight = "bold";
    } else {
        // Estilo por defecto para "peligro" o alertas
        contenedor.style.backgroundColor = "#ffebee";
        contenedor.style.color = "#b71c1c";
        contenedor.style.fontWeight = "bold";
    }
    
    contenedor.innerText = `[SISTEMA]: ${texto}`;
    document.body.appendChild(contenedor);
}

// --- Ejecución del sistema 
sobrecargar_nucleo( 5, 
    (exito) => mostrarEnPantalla("ÉXITO: " + exito, "exito"), 
    (peligro) => mostrarEnPantalla("ALERTA: " + peligro, "peligro")
);

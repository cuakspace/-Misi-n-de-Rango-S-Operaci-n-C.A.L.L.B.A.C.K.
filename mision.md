# 🐾 Misión de Rango S: Operación C.A.L.L.B.A.C.K.
**Clasificación:** Alto Secreto | **Objetivo:** Infiltración y Rescate Felino

## 📜 Contexto de la Misión
¡Agente! El temido "Sindicato D.O.G.E." ha secuestrado los servidores centrales de internet y amenaza con borrar la base de datos mundial de videos de gatitos. Para evitar esta catástrofe, el cuartel general ha activado la **Operación C.A.L.L.B.A.C.K.** (Cybernetic Access Link for Liberating Beautiful Adorable Cat Kittens - Enlace Cibernético de Acceso para Liberar Hermosos y Adorables Gatitos).

Tienes acceso remoto a su terminal, pero el sistema de seguridad está basado en procesos asíncronos y respuestas condicionadas (Callbacks). Tu misión es programar los scripts de anulación para vulnerar sus defensas y liberar a los michis.

Para esta misión, tendrás asignado a un Agente de Inteligencia Artificial (ChatGPT, Gemini, Claude). Tu compañero IA no puede escribir todo el código por ti (los cortafuegos lo detectarían), pero está ahí para explicarte tácticas, revisar tu sintaxis y ayudarte a razonar la lógica.

---

## 🎯 Objetivos del Código (Tu Misión)
Deberás crear tres funciones clave en JavaScript para vulnerar el sistema.

### 🛡️ Fase 1: Vulnerar el Escáner de Acceso
* **Función:** `hackear_terminal(callback)`
* **Misión:** El sistema te pedirá un PIN de acceso numérico mediante un prompt.
* **Reglas:** Debes validar si lo que ingresaste es realmente un número.
* **El Callback:**
  * **Si es válido:** Ejecuta el callback mostrando *"Acceso concedido. Código numérico aceptado. Gatitos a salvo en el primer perímetro."*
  * **Si hay letras o símbolos:** Ejecuta el callback indicando *"¡ALARM! Caracteres inválidos detectados. Despliegue de seguridad iniciado."*

### ⏱️ Fase 2: Apertura de la Bóveda de Ronroneos
* **Función:** `decodificar_frecuencia(numero, callback)`
* **Misión:** Para abrir la puerta pesada, el sistema necesita calcular la suma de todos los números impares entre 1 y el número que ingresaste.
* **Reglas:** Los engranajes de la puerta son viejos y tardan exactamente 5 segundos en girar. Usa temporizadores.
* **El Callback:** Después de los 5 segundos de tensión, el callback debe dispararse con el mensaje: *"Bóveda abierta. La frecuencia de resonancia fue [RESULTADO]. Este cálculo se completó hace 5 segundos."*

### ☢️ Fase 3: Sobrecarga del Núcleo de Estambre
* **Función:** `sobrecargar_nucleo(numero, callback_exito, callback_peligro)`
* **Misión:** Debes inyectar datos en el núcleo haciendo sumatorias sucesivas desde 1 hasta el número (Ej: Si el número es 5, calculas 1 + (1+2) + (1+2+3) + (1+2+3+4) + (1+2+3+4+5) = 35).
* **Reglas y Callbacks:**
  * **Si el resultado total es menor a 1000:** Llama a `callback_exito` mostrando: *"Sistema desactivado con éxito. Michis liberados. Carga inyectada: [RESULTADO]"*.
  * **Si el resultado es 1000 o mayor:** Llama a `callback_peligro` mostrando: *"¡PELIGRO INMINENTE! Sobrecarga de [RESULTADO] detectada. El núcleo colapsará."*

---

## 🤖 Tu Interacción con el Agente de IA (Obligatorio)
Para asegurar que dominas estas tácticas, debes interactuar con tu IA de soporte durante la misión. Registra estas interacciones en tu "Bitácora de Misión".

> **Regla de Oro:** No le pidas el código final. Usa a la IA para entender conceptos, encontrar errores o pedirle ejemplos.

---

## 📦 Entrega del Reporte de Misión
Sube un archivo comprimido (`.zip`) con:
1. **Tus archivos de código:** `.html` y `.js`.
2. 📁 **Bitácora de Inteligencia (PDF o Word):**
   * Pantallazos del funcionamiento (alertas de éxito/error).
   * Al menos 2 capturas de pantalla mostrando cómo usaste la IA para resolver dudas conceptuales, junto con un breve párrafo explicando qué aprendiste.
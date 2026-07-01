# Anexo: Guía táctica

Este documento está pensado para ayudarte a entender la lógica de la misión sin revelar los códigos de desactivación.

## 1. Entendiendo los callbacks (Fase 1)

Un callback no es magia oscura. Es simplemente una función que le pasas a otra función como si fuera una variable, para que esta última decida cuándo ejecutarla.

### Ejemplo de entrenamiento

Imagina una función que verifica si una contraseña es lo suficientemente larga:

```js
function verificar_password(password, funcion_callback) {
    if (password.length > 5) {
        funcion_callback("¡Bien hecho! Contraseña segura.");
    } else {
        funcion_callback("Error: La contraseña es muy corta.");
    }
}

verificar_password("michi123", function(mensaje) {
    alert("Notificación del sistema: " + mensaje);
});
```

### Tu tarea en la Fase 1

Haz algo muy parecido, pero en lugar de revisar el tamaño con `.length`, debes pedir un dato con `prompt()` y usar `isNaN()` para saber si es un número válido.

---

## 2. El arte de esperar y los números impares (Fase 2)

Para simular que un sistema está trabajando, usamos `setTimeout()`. Esto retrasa la ejecución del código que pongas dentro.

### Ejemplo de entrenamiento: temporizador

```js
console.log("Iniciando escaneo...");

setTimeout(() => {
    console.log("Escaneo completado. No se detectaron perros.");
}, 3000);
```

### Ejemplo de entrenamiento: sumar con condiciones

Para sumar solo ciertas cosas, necesitas una variable acumuladora que empiece en `0` y un bucle `for`.

Para saber si un número es par o impar, se usa el operador módulo `%`, que devuelve el resto de una división:

- Si `numero % 2 === 0`, el número es par.
- Si `numero % 2 !== 0`, el número es impar.

### Tu tarea en la Fase 2

Crea un bucle `for` que vaya desde `1` hasta el número ingresado. Dentro del bucle, usa un `if` para verificar si el número es impar. Si lo es, súmalo a tu acumulador. Recuerda colocar la respuesta dentro de `setTimeout()` para esperar 5 segundos.

---

## 3. Sumatorias sucesivas y decisiones críticas (Fase 3)

Aquí la lógica se vuelve más interesante. Las sumatorias sucesivas requieren sumar el resultado de sumas anteriores.

### Cómo pensar la lógica matemática

Si tu número es `4`, tienes que hacer esto:

1. `1`
2. `1 + 2 = 3`
3. `1 + 2 + 3 = 6`
4. `1 + 2 + 3 + 4 = 10`

Total: `1 + 3 + 6 + 10 = 20`

### Pista táctica

Necesitas dos acumuladores:

- Un acumulador para la suma actual, por ejemplo `1 + 2 + 3`.
- Un acumulador total que guarde todas esas sumas, por ejemplo `1 + 3 + 6 + ...`.

### Ejemplo de entrenamiento: múltiples callbacks

La función te pide dos callbacks distintos: uno para el éxito y otro para el peligro.

```js
function medir_temperatura(grados, callback_frio, callback_calor) {
    if (grados < 30) {
        callback_frio(grados);
    } else {
        callback_calor(grados);
    }
}

medir_temperatura(
    35,
    (temp) => console.log("Qué agradable clima de " + temp + " grados."),
    (temp) => console.log("¡Me derrito a " + temp + " grados!")
);
```

### Tu tarea en la Fase 3

Construye el bucle con tus dos acumuladores. Cuando termine, usa un `if/else` para evaluar si el acumulador total es menor a `1000`. Dependiendo del resultado, llama a la función de éxito o a la de peligro.
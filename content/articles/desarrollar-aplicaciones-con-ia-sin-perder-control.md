---
title: "Cómo desarrollar aplicaciones con inteligencia artificial sin perder el control del código"
description: "Cómo desarrollar aplicaciones con IA sin perder el control del código: Git, pruebas, revisión, despliegues seguros y ejemplos de prompts para programar."
excerpt: "Crear un prototipo con IA es cada vez más sencillo. Convertirlo en una aplicación mantenible exige controlar qué cambia, cómo se prueba y cómo recuperar una versión que funcionaba."
author: "Sucender"
canonical: "/desarrollar-aplicaciones-con-ia-sin-perder-control"
category: "articulos"
tags: ["IA", "Programación", "Desarrollo web", "Git", "GitHub", "Productividad"]
publishedDate: "2026-10-21"
featuredImage: "/img/articulo/desarrollar-aplicaciones-con-ia-sin-perder-control-featured.svg"
heroClass: "bg-blue"
themeColor: "#47a3da"
robots: "index,follow"
---

Una de las cosas más sorprendentes de la inteligencia artificial aplicada a la programación es la rapidez con la que podemos pasar de una idea a una aplicación que funciona. Basta con describir una interfaz, unas reglas de negocio y algunas funcionalidades para empezar a experimentar.

El problema aparece unas cuantas versiones después.

Una mejora rompe algo que ya funcionaba. Una pantalla tarda más en cargar. El código empieza a repartirse entre archivos que nadie recuerda haber creado. Y cuando intentamos recuperar el comportamiento anterior, no sabemos qué cambio lo alteró.

La IA no ha eliminado la complejidad del desarrollo. Ha cambiado la velocidad a la que podemos introducirla.

En [programación asistida por IA](/programacion-asistida-por-ia) y en el artículo sobre [editores con IA y agentes de desarrollo](/editores-con-ia-y-agentes-de-desarrollo) ya abordamos el papel de estas herramientas. Ahora interesa una pregunta distinta:

**¿Cómo pasar de un prototipo generado con ayuda de la IA a un proyecto que podamos mantener, mejorar y publicar con confianza?**

## Un prototipo funcional no es todavía una aplicación mantenible

Imagina una aplicación web para gestionar tareas. En unas pocas iteraciones conseguimos crear, editar y eliminar tareas. Después añadimos filtros, almacenamiento, usuarios y sincronización entre dispositivos.

Cada nueva función parece razonable por separado. Sin embargo, la aplicación puede terminar teniendo varias formas de guardar datos, lógica duplicada y dependencias que se introdujeron para resolver problemas que ya no existen.

El prototipo nos ha permitido descubrir qué queremos construir. No necesariamente nos ha dado una arquitectura adecuada para seguir haciéndolo.

<table>
<thead>
<tr><th scope="col">Prototipo</th><th scope="col">Aplicación mantenible</th></tr>
</thead>
<tbody>
<tr><td>Demuestra que una idea funciona</td><td>Conserva su comportamiento al evolucionar</td></tr>
<tr><td>Prioriza velocidad de experimentación</td><td>Equilibra velocidad, estabilidad y coste</td></tr>
<tr><td>Puede depender de datos de ejemplo</td><td>Gestiona datos reales, errores y permisos</td></tr>
<tr><td>Se prueba principalmente a mano</td><td>Combina pruebas automáticas y manuales</td></tr>
<tr><td>Admite soluciones provisionales</td><td>Identifica y controla la deuda técnica</td></tr>
</tbody>
</table>

No hace falta diseñar toda la arquitectura antes de escribir la primera línea. Sí conviene reconocer cuándo ha terminado la fase de experimentar y ha comenzado la de mantener.

## El contexto del proyecto debe vivir en el repositorio

Una conversación larga con un asistente puede contener decisiones importantes. Pero no debería ser el único lugar donde estén documentadas.

Si cambiamos de herramienta, iniciamos otra conversación o se incorpora otra persona al equipo, necesitamos recuperar ese conocimiento sin reconstruir semanas de mensajes.

Un repositorio pequeño puede comenzar con algo tan sencillo como:

- README.md: objetivo, instalación y comandos habituales.
- Una descripción de los módulos principales y sus responsabilidades.
- Un registro de cambios o versiones.
- Instrucciones de trabajo para personas y agentes de programación.
- Pruebas que documenten comportamientos que deben conservarse.

Conviene explicar también qué partes no deben modificarse sin una revisión específica, cómo se almacenan los datos y qué requisitos de compatibilidad existen.

La documentación no tiene que ser larga. Tiene que estar actualizada y ser suficientemente concreta como para evitar que cada nueva intervención vuelva a inventar la estructura del proyecto.

## No pidas una mejora sin definir qué debe seguir funcionando

Pedir a un agente que mejore el rendimiento, reorganice el código o modernice una aplicación puede producir cambios demasiado amplios.

La tarea resulta más controlable si incluye objetivo, alcance, restricciones y criterios de aceptación.

Por ejemplo, en lugar de pedir que mejore un formulario de tareas, podríamos utilizar este encargo:

> Añade un filtro por estado a la lista de tareas. Conserva el formato de los datos guardados y el funcionamiento de los botones de edición y eliminación. No cambies las dependencias ni el diseño general. Añade pruebas para los estados pendiente y completada, ejecuta las pruebas existentes e indica los archivos modificados y los posibles riesgos.

Esta forma de trabajar tiene una ventaja: permite comprobar si el encargo está terminado. No dependemos exclusivamente de que la nueva pantalla tenga buen aspecto.

Si una tarea necesita modificar una parte importante de la arquitectura, es preferible pedir primero un diagnóstico y una propuesta de cambios. Implementar y rediseñar todo a la vez dificulta distinguir una mejora de una regresión.

## Git debe ser el punto de referencia

Un proyecto no debería depender de que un asistente recuerde cuál era la última versión que funcionaba.

Git permite comparar cambios, recuperar estados anteriores y trabajar en funcionalidades sin mezclar inmediatamente el código experimental con el código estable.

Un flujo básico puede ser:

1. Partir de una rama principal que funciona.
2. Crear una rama para una mejora concreta.
3. Revisar los cambios y ejecutar las pruebas.
4. Integrar la mejora cuando cumpla los criterios acordados.
5. Conservar una referencia de las versiones publicadas.

En proyectos compartidos, una pull request permite discutir los cambios y revisar las comprobaciones antes de fusionarlos. Incluso trabajando en solitario merece la pena utilizarla cuando hay modificaciones de cierta importancia.

Una etiqueta de versión puede servir para localizar exactamente el código de una publicación. Pero debe señalar el commit que realmente se ha desplegado, no limitarse a cambiar un número en una pantalla.

La documentación oficial de [Git](https://git-scm.com/docs) y de [GitHub sobre pull requests](https://docs.github.com/es/pull-requests) explica estos mecanismos con más detalle.

## Una mejora por vez facilita detectar regresiones

No siempre necesitamos una rama para cada pequeño ajuste. Lo que necesitamos es que cada conjunto de cambios tenga una finalidad comprensible.

Supongamos que una aplicación presenta tres problemas: la carga inicial es lenta, el almacenamiento falla en algunos dispositivos y los controles móviles son incómodos.

Si modificamos las tres áreas simultáneamente y después aparece otro error, será difícil identificar su origen.

Si las separamos, podemos comparar resultados, revisar cada modificación y volver atrás con menos consecuencias.

Antes de aceptar código generado, revisa el diff. Presta especial atención a los archivos que no esperabas que se modificasen, las dependencias nuevas, las funciones eliminadas y los cambios en formatos de datos.

No hay que revisar todas las líneas con la misma intensidad. Una modificación de estilos y un cambio en el sistema de autenticación no tienen el mismo riesgo.

## Las pruebas deben conservar el comportamiento, no solo aprobar el código nuevo

Cuando aparece un fallo, es útil convertirlo en una prueba que pueda repetirse.

En nuestro ejemplo de tareas, imaginemos que aplicar un filtro hace desaparecer las tareas completadas del almacenamiento en lugar de ocultarlas temporalmente. Una prueba debería verificar que el filtro no modifica el conjunto original.

Además de comprobar casos normales, interesa revisar:

- Datos vacíos o incompletos.
- Valores límite y entradas inesperadas.
- Errores de red y almacenamiento.
- Compatibilidad con datos guardados en versiones anteriores.
- Operaciones repetidas y acciones simultáneas.
- Permisos y acceso a recursos de otros usuarios, cuando corresponda.

La IA puede ayudar a escribir pruebas, pero también puede generar pruebas que reproduzcan una suposición incorrecta de su propio código. Define primero el comportamiento esperado y revisa que la prueba sea capaz de detectar el fallo.

Una prueba unitaria que pasa no demuestra por sí sola que la aplicación funcione en el navegador. Las pruebas de integración y las comprobaciones manuales de recorridos críticos siguen siendo necesarias.

## El rendimiento también necesita una línea base

Cuando una aplicación va más lenta después de varias versiones, pedir que se optimice todo puede introducir cambios innecesarios.

Primero hay que medir.

En una web convencional podemos revisar tiempos de respuesta, tamaño de recursos y trabajo del hilo principal. En una aplicación interactiva también puede interesarnos medir latencia de las acciones, fotogramas por segundo, uso de memoria o tiempo de carga de una partida o documento.

<table>
<thead>
<tr><th scope="col">Problema observado</th><th scope="col">Qué medir antes de modificar</th></tr>
</thead>
<tbody>
<tr><td>Inicio lento</td><td>Tiempo de carga, recursos y peticiones</td></tr>
<tr><td>Interacción poco fluida</td><td>Tiempo de ejecución y trabajo de renderizado</td></tr>
<tr><td>Empeora con el uso</td><td>Memoria, eventos y tareas pendientes</td></tr>
<tr><td>Guardado lento</td><td>Tamaño de los datos y tiempo de serialización</td></tr>
<tr><td>Falla en móvil</td><td>Memoria, pantalla, entrada táctil y rendimiento en dispositivos reales</td></tr>
</tbody>
</table>

Mide con el mismo escenario y unas condiciones comparables antes y después del cambio. Una mejora aislada puede empeorar otra métrica.

El método de [cómo medir si las mejoras de una web realmente han funcionado](/medir-si-mejoras-web-han-funcionado) también resulta útil aquí: sin una referencia previa, es difícil separar una mejora de una impresión subjetiva.

## Los datos de los usuarios merecen especial atención

Añadir una funcionalidad a una aplicación nueva es más fácil que hacerlo cuando ya existen datos guardados.

Si una versión cambia la estructura de almacenamiento, conviene identificar el formato anterior, versionar el esquema y preparar una migración.

Una migración debería probarse con una copia representativa de datos antiguos. Debe contemplar qué ocurre si se interrumpe, si faltan campos o si el formato no es compatible.

En muchos casos es razonable ofrecer una exportación o conservar una copia antes de transformar los datos.

> [!WARNING]
> Recuperar el código anterior mediante Git no recupera automáticamente los datos que la nueva versión haya modificado. El plan de recuperación debe tener en cuenta ambas cosas.

## La seguridad no puede quedar en manos del autocompletado

Que una funcionalidad se comporte correctamente con datos de prueba no significa que sea segura.

Los agentes pueden utilizar comandos, acceder a archivos, consultar servicios o introducir dependencias. Concédeles únicamente los permisos que necesiten y revisa las acciones que afectan a producción.

Evita compartir contraseñas, claves de API o datos personales en conversaciones y repositorios. Los secretos deben gestionarse fuera del código y no enviarse al navegador si solo corresponde utilizarlos en el servidor.

Revisa la validación de entradas, la autorización en el servidor, las dependencias y los registros que puedan contener información sensible.

El [OWASP Top 10](https://owasp.org/www-project-top-ten/) sirve como referencia para identificar riesgos habituales de aplicaciones web. No sustituye una revisión adaptada al proyecto.

## Compilar no es lo mismo que publicar correctamente

Una compilación satisfactoria demuestra que el proceso de construcción ha terminado sin determinados errores. No garantiza que la versión desplegada se corresponda con el código esperado ni que todas las funciones trabajen en producción.

Antes de integrar un cambio importante conviene ejecutar las comprobaciones del proyecto. Después del despliegue, verifica la URL pública, la versión, los recorridos principales y la consola del navegador.

En una aplicación con datos persistentes, comprueba también que se abre una sesión o un conjunto de datos anterior.

Mantén separadas las pruebas de desarrollo y producción cuando sea posible. Y si tienes que revertir una publicación, identifica el commit o artefacto estable que debes recuperar y comprueba la compatibilidad con los datos actuales.

La [checklist de lanzamiento web](/checklist-lanzamiento-web-2026) amplía las comprobaciones que conviene hacer antes de publicar.

## Un flujo de trabajo que podemos repetir

No necesitamos montar una infraestructura compleja para cada aplicación pequeña. Podemos comenzar con una disciplina sencilla y ampliarla conforme aumenten los riesgos.

<table>
<thead>
<tr><th scope="col">Fase</th><th scope="col">Resultado esperado</th></tr>
</thead>
<tbody>
<tr><td>Diagnóstico</td><td>Problema reproducible y estado de partida</td></tr>
<tr><td>Encargo</td><td>Objetivo, alcance y criterios de aceptación</td></tr>
<tr><td>Implementación</td><td>Cambios acotados en una rama</td></tr>
<tr><td>Revisión</td><td>Diff comprendido y riesgos identificados</td></tr>
<tr><td>Validación</td><td>Pruebas y compilación comprobadas</td></tr>
<tr><td>Publicación</td><td>Versión identificable y verificación real</td></tr>
<tr><td>Seguimiento</td><td>Errores observados y próxima decisión</td></tr>
</tbody>
</table>

Si una comprobación falla, no tiene sentido continuar añadiendo funcionalidades como si nada hubiera ocurrido. Primero hay que recuperar una base estable o dejar el cambio experimental separado.


## Ejemplos de prompts para desarrollar aplicaciones con IA

Los siguientes ejemplos están pensados para un asistente con acceso al repositorio y a un entorno de desarrollo. Puedes copiar el texto y adaptar los nombres, versiones, comandos y requisitos a tu proyecto. Si la herramienta no tiene acceso a los archivos o no puede ejecutar pruebas, facilita el contexto necesario y pide que distinga lo comprobado de lo pendiente.

### 1. Auditar un proyecto antes de modificarlo

Cuando retomamos un repositorio o heredamos una aplicación, necesitamos entender la situación antes de empezar a cambiar archivos.

```prompt
Analiza el repositorio de mi aplicación. No modifiques archivos todavía.
Identifica su arquitectura, tecnologías, puntos de entrada, dependencias, almacenamiento y comandos de pruebas y compilación.
Localiza código duplicado, errores reproducibles y posibles riesgos de seguridad o rendimiento. Distingue los problemas confirmados de las hipótesis.
Entrega un diagnóstico priorizado por impacto y riesgo, con los archivos implicados y una propuesta de mejoras pequeñas y verificables.
Indica qué no has podido comprobar y espera mi aprobación antes de modificar el proyecto.
```

### 2. Implementar una funcionalidad sin romper las existentes

Por ejemplo, para añadir la exportación de tareas de una aplicación que ya utiliza datos reales.

```prompt
Trabaja desde la última versión estable y crea una rama para esta funcionalidad.
Añade una opción para exportar las tareas a JSON, incluidos sus identificadores y estados.
No cambies el formato de almacenamiento, el diseño general, las dependencias ni el comportamiento de edición y eliminación.
Comprueba que se puede exportar una lista vacía y una lista con tareas pendientes y completadas sin alterar los datos originales.
Añade pruebas, ejecuta las existentes y revisa el diff. Resume los archivos modificados, las comprobaciones realizadas y las limitaciones. No fusiones ni publiques todavía.
```

### 3. Corregir un error y evitar que reaparezca

Es especialmente útil cuando un problema ha aparecido después de una actualización.

```prompt
En la versión actual, al aplicar un filtro por estado y recargar la página, desaparecen algunas tareas guardadas.
Reproduce el problema con datos de prueba. Compara el comportamiento con la última versión estable, si está disponible.
Identifica la causa raíz y escribe una prueba de regresión que falle antes de la corrección.
Aplica el cambio mínimo necesario. Comprueba que las tareas se conservan al filtrar, recargar y eliminar el filtro.
Ejecuta la prueba nueva y las pruebas existentes. No ocultes el error ni elimines pruebas para conseguir que pasen. Informa de los resultados reales.
```

### 4. Mejorar el rendimiento con mediciones

Un encargo de optimización debería indicar qué comportamiento hay que medir y conservar.

```prompt
La lista de tareas pierde fluidez cuando contiene miles de elementos.
Antes de cambiar código, reproduce el problema con 100, 1000 y 10000 tareas ficticias. Mide los tiempos de carga y filtrado y, si el entorno lo permite, el uso de memoria.
Identifica los cuellos de botella y propone una mejora acotada. Mantén el resultado de los filtros, el orden y la accesibilidad de la interfaz.
Repite las mediciones en las mismas condiciones tras implementar el cambio. Presenta una tabla antes y después, con el entorno utilizado y las limitaciones.
Si no puedes medir algo, indícalo expresamente; no inventes resultados.
```

### 5. Revisar una pull request antes de fusionarla

Pide una revisión crítica, no una confirmación de que el código parece correcto.

```prompt
Revisa las diferencias de esta rama respecto a main sin modificar archivos.
Comprueba si se cumple el objetivo de la tarea, si hay cambios fuera de alcance y si existen regresiones, fallos de seguridad, problemas de rendimiento o pérdida de compatibilidad.
Revisa especialmente el almacenamiento, los permisos, las dependencias y las pruebas.
Presenta los hallazgos por gravedad, con archivo, línea, explicación y forma de reproducirlos cuando sea posible. Separa hechos de hipótesis.
Indica qué comprobaciones has ejecutado y cuáles faltan. No apruebes la fusión si hay fallos bloqueantes.
```

### 6. Preparar una versión para publicar

Este prompt separa el hecho de que el código compile de que una versión sea apta para producción.

```prompt
Prepara la publicación de la rama aprobada. Identifica el commit exacto y verifica que la rama principal no tenga cambios inesperados.
Ejecuta las pruebas, las validaciones y la compilación previstas por el proyecto. Comprueba la compatibilidad con datos guardados de versiones anteriores utilizando copias de prueba.
Prepara un resumen de cambios, la identificación de versión y un procedimiento de recuperación del código y de los datos.
Si falla una comprobación, detén el proceso y explica el motivo. Si todas pasan, informa de que la versión está preparada, pero no publiques hasta recibir autorización.
Tras un despliegue autorizado, comprueba la URL pública, la versión y los recorridos críticos. Distingue la compilación correcta del despliegue realmente verificado.
```

### 7. Retomar el proyecto en una conversación nueva

No es necesario confiar en que un asistente recuerde toda la conversación anterior.

```prompt
Lee el README, las instrucciones del repositorio, el registro de versiones y las pruebas.
Identifica la rama actual, la última versión estable y los cambios pendientes. Contrasta esta información con el historial de Git.
Resume el estado del proyecto, las decisiones que deben respetarse, los errores conocidos y las próximas tareas.
No des por implementada una funcionalidad solo porque aparezca en la documentación: verifica el código y señala las discrepancias.
Propón el siguiente cambio pequeño con criterios de aceptación. No modifiques el proyecto hasta que se concrete la tarea.
```

### Plantilla reutilizable para cualquier tarea

No hace falta escribir un prompt enorme cada vez. Esta estructura sirve como punto de partida y ayuda a mantener una conversación técnica centrada en resultados.

```prompt
Contexto: [proyecto, rama, versión y problema observado]
Objetivo: [resultado concreto que quiero conseguir]
Alcance: [módulos o funcionalidades que se pueden modificar]
Restricciones: [qué debe seguir funcionando y qué no se debe cambiar]
Criterios de aceptación: [cómo saber que la tarea está resuelta]
Validación: [pruebas, compilación y comprobaciones manuales]
Entrega: [diff, resultados, riesgos y pasos pendientes]
Permisos: [si puede editar, fusionar o desplegar]
```

> [!NOTE]
> No pegues secretos ni datos reales de clientes en los ejemplos. Adapta los permisos al riesgo de la operación. El prompt ayuda a delimitar la tarea, pero el resultado debe contrastarse con el repositorio, las pruebas y el entorno de ejecución.

## La IA puede acelerar el desarrollo sin sustituir el criterio

El mayor valor de estas herramientas no está únicamente en escribir código con rapidez. También pueden ayudar a entender una arquitectura, preparar casos de prueba, detectar duplicidades, documentar decisiones y proponer mejoras.

Pero el objetivo no es producir más líneas de código. Es disponer de una aplicación que resuelva una necesidad y que podamos seguir utilizando y evolucionando.

Una buena medida del progreso no es cuántas funciones añadimos esta semana, sino cuántas funcionan correctamente, cuánto entendemos de lo que hemos construido y qué facilidad tenemos para corregir un problema sin provocar otro.

**Desarrollar con inteligencia artificial no debería significar renunciar al control del proyecto. Debería permitirnos dedicar más tiempo a las decisiones que realmente importan.**

*Nota editorial: contenido correspondiente al calendario del 21 de octubre de 2026, publicado el 4 de diciembre de 2026.*

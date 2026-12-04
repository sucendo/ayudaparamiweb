---
title: "Cómo desarrollar aplicaciones con inteligencia artificial sin perder el control del código"
description: "Aprende a desarrollar aplicaciones con IA usando Git, cambios pequeños, pruebas, revisión de código y despliegues seguros sin perder el control del proyecto."
excerpt: "Crear un prototipo con IA es cada vez más sencillo. Convertirlo en una aplicación mantenible exige controlar qué cambia, cómo se prueba y cómo recuperar una versión que funcionaba."
author: "Sucender"
canonical: "/desarrollar-aplicaciones-con-ia-sin-perder-control"
category: "articulos"
tags: ["Inteligencia artificial", "Programación", "Desarrollo web", "Git", "GitHub"]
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

| Prototipo | Aplicación mantenible |
| --- | --- |
| Demuestra que una idea funciona | Conserva su comportamiento al evolucionar |
| Prioriza velocidad de experimentación | Equilibra velocidad, estabilidad y coste |
| Puede depender de datos de ejemplo | Gestiona datos reales, errores y permisos |
| Se prueba principalmente a mano | Combina pruebas automáticas y manuales |
| Admite soluciones provisionales | Identifica y controla la deuda técnica |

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

| Problema observado | Qué medir antes de modificar |
| --- | --- |
| Inicio lento | Tiempo de carga, recursos y peticiones |
| Interacción poco fluida | Tiempo de ejecución y trabajo de renderizado |
| Empeora con el uso | Memoria, eventos y tareas pendientes |
| Guardado lento | Tamaño de los datos y tiempo de serialización |
| Falla en móvil | Memoria, pantalla, entrada táctil y rendimiento en dispositivos reales |

Mide con el mismo escenario y unas condiciones comparables antes y después del cambio. Una mejora aislada puede empeorar otra métrica.

El método de [cómo medir si las mejoras de una web realmente han funcionado](/medir-si-mejoras-web-han-funcionado) también resulta útil aquí: sin una referencia previa, es difícil separar una mejora de una impresión subjetiva.

## Los datos de los usuarios merecen especial atención

Añadir una funcionalidad a una aplicación nueva es más fácil que hacerlo cuando ya existen datos guardados.

Si una versión cambia la estructura de almacenamiento, conviene identificar el formato anterior, versionar el esquema y preparar una migración.

Una migración debería probarse con una copia representativa de datos antiguos. Debe contemplar qué ocurre si se interrumpe, si faltan campos o si el formato no es compatible.

En muchos casos es razonable ofrecer una exportación o conservar una copia antes de transformar los datos.

Y hay una distinción importante: recuperar el código anterior mediante Git no recupera automáticamente los datos que la nueva versión haya modificado. El plan de recuperación debe tener en cuenta ambas cosas.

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

| Fase | Resultado esperado |
| --- | --- |
| Diagnóstico | Problema reproducible y estado de partida |
| Encargo | Objetivo, alcance y criterios de aceptación |
| Implementación | Cambios acotados en una rama |
| Revisión | Diff comprendido y riesgos identificados |
| Validación | Pruebas y compilación comprobadas |
| Publicación | Versión identificable y verificación real |
| Seguimiento | Errores observados y próxima decisión |

Si una comprobación falla, no tiene sentido continuar añadiendo funcionalidades como si nada hubiera ocurrido. Primero hay que recuperar una base estable o dejar el cambio experimental separado.

## La IA puede acelerar el desarrollo sin sustituir el criterio

El mayor valor de estas herramientas no está únicamente en escribir código con rapidez. También pueden ayudar a entender una arquitectura, preparar casos de prueba, detectar duplicidades, documentar decisiones y proponer mejoras.

Pero el objetivo no es producir más líneas de código. Es disponer de una aplicación que resuelva una necesidad y que podamos seguir utilizando y evolucionando.

Una buena medida del progreso no es cuántas funciones añadimos esta semana, sino cuántas funcionan correctamente, cuánto entendemos de lo que hemos construido y qué facilidad tenemos para corregir un problema sin provocar otro.

**Desarrollar con inteligencia artificial no debería significar renunciar al control del proyecto. Debería permitirnos dedicar más tiempo a las decisiones que realmente importan.**

*Nota editorial: contenido correspondiente al calendario del 21 de octubre de 2026, publicado el 4 de diciembre de 2026.*

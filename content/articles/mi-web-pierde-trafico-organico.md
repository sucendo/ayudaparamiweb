---
title: "Mi web pierde tráfico orgánico: cómo identificar las causas y recuperar visibilidad"
description: "Diagnostica una caída de tráfico orgánico con Search Console, GA4 y Google Trends. Identifica páginas afectadas, problemas SEO, pérdida de CTR y acciones de recuperación."
excerpt: "¿Han caído las visitas de tu web? Aprende a distinguir una pérdida real de visibilidad de un problema de medición, demanda, indexación o cambios en los resultados de Google."
author: "Sucender"
canonical: "/mi-web-pierde-trafico-organico"
category: "tutoriales"
tags: ["SEO", "SEO técnico", "Search Console", "GA4", "Analítica web", "Auditoría web", "IA"]
publishedDate: "2026-11-04"
featuredImage: "/img/articulo/mi-web-pierde-trafico-organico-featured.svg"
heroClass: "bg-orange"
themeColor: "#e2674a"
robots: "index,follow"
---

Abres Google Analytics y descubres que las visitas procedentes de buscadores han disminuido. En Search Console tampoco parece que las cosas vayan bien. La primera reacción suele ser buscar qué ha cambiado Google o pensar que necesitamos publicar más contenido.

Sin embargo, una caída de tráfico es un síntoma, no un diagnóstico.

Puede que tu web haya perdido posiciones. También puede que haya menos personas buscando tus productos, que hayan cambiado los resultados de búsqueda o que una actualización haya dejado de registrar correctamente las visitas.

Si empezamos a modificar títulos, eliminar artículos o cambiar la estructura sin saber cuál es la causa, podemos terminar perjudicando páginas que todavía funcionan.

En los tutoriales sobre [auditoría web](/auditar-web-antes-de-mejorarla), [priorización de problemas](/priorizar-problemas-web-despues-auditoria) y [medición de mejoras](/medir-si-mejoras-web-han-funcionado) establecimos un método de trabajo. Ahora vamos a aplicarlo a un problema concreto: **descubrir por qué una web está perdiendo tráfico orgánico y decidir qué hacer a continuación**.

## 1. Comprueba si la caída es real

No empieces por las posiciones. Empieza por comprobar que estás midiendo lo que crees estar midiendo.

Abre [Google Search Console](https://search.google.com/search-console/) y selecciona la propiedad correcta. En Rendimiento, entra en los resultados de búsqueda y selecciona el tipo de búsqueda Web. Activa clics, impresiones, CTR y posición media.

Después abre GA4. En Adquisición de tráfico, utiliza el grupo de canales predeterminado de la sesión Organic Search. Para compararlo con Search Console, restringe el análisis a las sesiones cuya fuente y medio sean google / organic y utiliza páginas de destino equivalentes.

> [!NOTE]
> Estas herramientas observan momentos distintos: Search Console mide la interacción con los resultados de Google y GA4 registra actividad en la web. No esperes que los clics y las sesiones coincidan exactamente.

<table>
<thead><tr><th scope="col">Lo que observas</th><th scope="col">Primera comprobación</th></tr></thead>
<tbody>
<tr><td>GA4 baja, Search Console se mantiene</td><td>Etiquetas, consentimiento, redirecciones, errores de carga y atribución.</td></tr>
<tr><td>Ambos bajan en fechas similares</td><td>Investiga visibilidad, demanda, CTR y disponibilidad de la web.</td></tr>
<tr><td>Search Console baja, GA4 se mantiene</td><td>Comprueba fuente, medio, propiedad, periodos y otras fuentes orgánicas.</td></tr>
<tr><td>Visitas estables, conversiones a la baja</td><td>Revisa formularios, compra, stock, intención del tráfico y medición de eventos.</td></tr>
</tbody>
</table>

Comprueba si se ha cambiado recientemente el banner de consentimiento, la etiqueta de Analytics, la configuración de dominios o la plantilla que carga el código de seguimiento. Prueba las páginas de destino en un navegador y verifica los eventos cuando se haya otorgado el consentimiento correspondiente.

Los últimos días pueden tener información incompleta. Consulta también las [anomalías de datos de Search Console](https://support.google.com/webmasters/answer/6211453?hl=es). No confundas una interrupción de la medición con una pérdida de posicionamiento.

## 2. Elige periodos de comparación que tengan sentido

Una tienda de material escolar no puede evaluar septiembre y octubre como si los dos meses tuviesen la misma demanda.

> [!TIP]
> Para comenzar, compara 28 días completos con los 28 anteriores. Es una ventana que permite mantener los mismos días de la semana. Después observa el mismo periodo del año anterior, si existe información, y una vista de hasta 16 meses en Search Console.

Si la caída parece brusca, reduce el intervalo para identificar la fecha de inicio. Si parece gradual, revisa la evolución semanal y mensual.

Anota junto a la gráfica los cambios que recuerdes:

- Migraciones de dominio o de CMS.
- Actualizaciones de plantillas, módulos y plugins.
- Cambios en robots.txt, canonicals, redirecciones o sitemap.
- Incidencias del servidor.
- Fin de campañas, festivos y disponibilidad de productos.
- Cambios de contenido y enlazado interno.

Las fechas son pistas, no pruebas. Que una caída coincida con un cambio no demuestra que ese cambio sea responsable.

![Cuatro patrones ficticios de evolución: caída brusca, descenso gradual, estacionalidad y pérdida de CTR](/img/articulo/mi-web-pierde-trafico-organico-patrones.svg)

*Figura 1. Gráficas ilustrativas elaboradas con datos ficticios. La forma de una curva orienta la investigación, pero no identifica por sí sola la causa.*

## 3. Aprende a leer las cuatro métricas de Search Console

Los clics dependen del número de impresiones y de la proporción de esas impresiones que consiguen una visita.

**Clics = impresiones × CTR**

El CTR se calcula dividiendo los clics entre las impresiones y multiplicando por cien.

La posición media, en cambio, resume posiciones observadas en distintas búsquedas. Puede cambiar cuando cambia la composición de consultas, países o dispositivos, aunque una página concreta mantenga su posición.

Veamos tres escenarios ficticios, tomando como referencia un periodo inicial con 100.000 impresiones, 4.000 clics, CTR del 4 % y posición media de 8.

<table>
<thead><tr><th scope="col">Escenario posterior</th><th scope="col" class="align-right">Impresiones</th><th scope="col" class="align-right">Clics</th><th scope="col" class="align-right">CTR</th><th scope="col" class="align-right">Posición</th></tr></thead>
<tbody>
<tr><td>A</td><td class="align-right">60.000</td><td class="align-right">2.400</td><td class="align-right">4 %</td><td class="align-right">8,1</td></tr>
<tr><td>B</td><td class="align-right">100.000</td><td class="align-right">2.400</td><td class="align-right">2,4 %</td><td class="align-right">8,0</td></tr>
<tr><td>C</td><td class="align-right">70.000</td><td class="align-right">2.100</td><td class="align-right">3 %</td><td class="align-right">14,0</td></tr>
</tbody>
</table>

En A los clics caen un 40 % sin una variación importante del CTR ni de la posición agregada. Investigaría demanda y cambios en las consultas que generan impresiones.

En B los clics también caen un 40 %, pero las impresiones permanecen constantes. Investigaría el CTR, los resultados competidores, los formatos de búsqueda y la distribución de posiciones dentro del promedio.

En C se pierden impresiones, CTR y posiciones. Buscaría las páginas y consultas que han retrocedido, además de problemas técnicos.

Ninguno de los tres escenarios demuestra automáticamente una causa. El siguiente paso consiste en descomponer los datos.

## 4. Identifica las páginas que explican la caída

En el informe de rendimiento activa una comparación de fechas y abre la pestaña Páginas. Exporta los resultados a una hoja de cálculo y añade una columna para la diferencia absoluta de clics.

No ordenes únicamente por variación porcentual. Una página que pasa de 10 a 0 clics pierde el 100 %, pero puede ser menos importante que otra que pasa de 1.000 a 500.

<table>
<thead><tr><th scope="col">Página</th><th scope="col" class="align-right">Antes</th><th scope="col" class="align-right">Ahora</th><th scope="col" class="align-right">Diferencia</th><th scope="col" class="align-right">Variación</th></tr></thead>
<tbody>
<tr><td>/guia-principal</td><td class="align-right">1.200</td><td class="align-right">700</td><td class="align-right">-500</td><td class="align-right">-41,7 %</td></tr>
<tr><td>/tutorial-antiguo</td><td class="align-right">500</td><td class="align-right">350</td><td class="align-right">-150</td><td class="align-right">-30 %</td></tr>
<tr><td>/consulta-concreta</td><td class="align-right">20</td><td class="align-right">0</td><td class="align-right">-20</td><td class="align-right">-100 %</td></tr>
<tr><td>/herramienta</td><td class="align-right">280</td><td class="align-right">350</td><td class="align-right">+70</td><td class="align-right">+25 %</td></tr>
<tr><td>Total de la muestra</td><td class="align-right">2.000</td><td class="align-right">1.400</td><td class="align-right">-600</td><td class="align-right">-30 %</td></tr>
</tbody>
</table>

En esta muestra ficticia, las tres páginas que retroceden pierden 670 clics; la herramienta gana 70. La guía principal representa 500 de los 670 clics perdidos, aproximadamente el 75 % de las pérdidas brutas.

No tendríamos por qué modificar toda la web. Comenzaríamos por esa guía.

Si los descensos se concentran en una sección, revisa su plantilla, enlaces internos y características comunes. Si afectan a todo el dominio, prioriza disponibilidad, medición, cambios globales y demanda.

## 5. Descubre qué consultas han cambiado

Selecciona una página afectada y abre la pestaña Consultas. Compara los mismos periodos.

Agrupa búsquedas que expresan una intención similar. Distingue las consultas de marca de las genéricas, los temas informativos de los transaccionales y las búsquedas recurrentes de las estacionales.

Si una consulta pierde clics, comprueba si otra página de tu web ha comenzado a recibirlos. Esto puede ser un cambio de URL preferida sin pérdida equivalente para el sitio completo.

Cuando dos páginas se reparten persistentemente una intención de búsqueda, revisa nuestra guía para [detectar contenidos que compiten entre sí](/detectar-paginas-compiten-misma-busqueda).

No olvides filtrar por dispositivo y país. Una pérdida de CTR concentrada en móviles puede requerir un diagnóstico diferente al de una caída general de impresiones.

Ten presente que Search Console omite determinadas consultas por privacidad y que las exportaciones pueden estar limitadas. No fuerces la suma de filas a coincidir con el total del gráfico.

## 6. Descarta problemas de rastreo, indexación y disponibilidad

Si la caída coincide con una modificación técnica, empieza por las URLs que realmente han perdido visibilidad.

Utiliza la inspección de URL de Search Console para comprobar el estado indexado, la canonical seleccionada por Google y la posibilidad de rastreo. Una prueba en directo no equivale a una confirmación de indexación.

Revisa el informe de indexación de páginas y busca cambios en los motivos de exclusión. No todas las exclusiones son errores: una redirección deliberada o una página duplicada correctamente canonicalizada pueden ser normales.

Comprueba también:

- Respuestas HTTP 200, 301, 404, 429 y 5xx de páginas representativas.
- Directivas noindex en HTML o cabeceras HTTP.
- Bloqueos de rastreo en robots.txt.
- Redirecciones hacia destinos incorrectos y cadenas innecesarias.
- Canonicals que apuntan a otra página o entorno de pruebas.
- Contenido principal ausente en la versión renderizada.
- Errores repetidos en los registros del servidor.
- Acciones manuales y problemas de seguridad en Search Console.

Una directiva noindex debe poder ser leída por el buscador para que tenga efecto; bloquear simultáneamente el rastreo puede impedir que se detecte. Y un sitemap facilita el descubrimiento, pero no garantiza la indexación.

> [!WARNING]
> Evita solicitar indexación masiva antes de arreglar la causa. Si una plantilla introduce un error en cientos de URLs, primero corrige la plantilla y verifica varias páginas.

## 7. Investiga la demanda y la estacionalidad

Cuando disminuyen las impresiones sin una pérdida clara de posiciones, conviene comprobar si las personas siguen buscando lo mismo.

En [Google Trends](https://trends.google.com/trends/) introduce algunos términos representativos y selecciona el país, categoría, tipo de búsqueda y periodo adecuado. Compara el patrón con el de años anteriores.

Google Trends muestra interés relativo normalizado, no volúmenes absolutos de búsqueda. Un valor de 100 indica el máximo interés relativo dentro de la selección utilizada.

Si una tienda pierde impresiones de bañadores en otoño, no significa necesariamente que deba rehacer las fichas de producto. Si una tecnología queda obsoleta, quizá la demanda se esté trasladando a otro término.

En ambos casos, la respuesta editorial puede ser distinta: mantener una página estacional para el próximo ciclo, actualizar una guía técnica o desarrollar un contenido que cubra la nueva necesidad.

## 8. Comprueba si ha cambiado la página de resultados

Mantener una posición media similar no garantiza mantener el CTR.

En algunas consultas pueden aparecer anuncios, mapas, productos, vídeos, respuestas directas o funciones generativas que modifican el espacio disponible y la forma en que el usuario encuentra información.

Revisa una muestra de consultas que hayan perdido muchos clics. Observa los resultados en el país y dispositivo afectados, con las limitaciones de personalización y ubicación. Guarda capturas y anota la fecha.

Pregúntate si tu título responde a la intención, si el resultado diferencia tu contenido del resto, si la información es actual y si ofrece algo que justifique visitar la página.

En cuanto a las respuestas generadas por IA, no debemos atribuirles automáticamente todas las pérdidas de CTR. Search Console ofrece métricas de búsqueda que pueden incluir interacciones con estas experiencias y la disponibilidad de desgloses específicos puede variar. Comprueba qué informes existen en tu propiedad y qué mide cada uno antes de extraer conclusiones.

Una captura actual tampoco demuestra qué resultados veía el usuario hace un mes. Si no guardaste datos históricos de la SERP, reconoce esa limitación.

La documentación de Google sobre [funciones de IA y sitios web](https://developers.google.com/search/docs/appearance/ai-features?hl=es) y su [explicación de las impresiones, clics y posición](https://support.google.com/webmasters/answer/7042828?hl=es) ayuda a interpretar estas situaciones.

## 9. Revisa las actualizaciones de Google sin convertirlas en una explicación automática

Consulta el [panel de estado de Google Search](https://status.search.google.com/) y compara las fechas de incidencias o actualizaciones de posicionamiento con tu gráfica.

Si hay una actualización relevante, deja que termine antes de evaluar su efecto global y compara periodos completos. No todos los descensos coincidentes están causados por la actualización.

Analiza si la pérdida está concentrada en un tema, un formato o un tipo de página. Compara la utilidad de tus contenidos con la de los resultados que han ganado visibilidad.

Puede ser necesario actualizar ejemplos, corregir información, mostrar experiencia real, aclarar el objetivo de la página o mejorar su acceso desde otras URLs.

Evita eliminar contenido indiscriminadamente o reescribir todo el sitio porque han bajado las posiciones durante unos días. La guía de Google sobre [actualizaciones principales](https://developers.google.com/search/docs/ranking/core-updates?hl=es) explica cómo evaluar estas situaciones.

## 10. Un árbol de decisiones para elegir por dónde empezar

El siguiente esquema resume el diagnóstico. Utilízalo como una primera orientación y vuelve a comprobar los datos cuando encuentres un patrón mixto.

![Árbol de decisión: comprobar medición, indexación, impresiones, posición y CTR antes de decidir una acción](/img/articulo/mi-web-pierde-trafico-organico-diagnostico.svg)

*Figura 2. Árbol de decisiones para investigar una pérdida de tráfico orgánico.*

Si la medición falla, corrígela antes de estimar el impacto. Si hay errores técnicos verificables, resuélvelos antes de cambiar los contenidos. Si no hay errores técnicos, compara las métricas por página y consulta para distinguir demanda, posiciones y CTR.

Es posible que una misma web tenga varios problemas a la vez. No necesitas elegir una única causa para todo el dominio.

## 11. Lleva los datos a una hoja de diagnóstico

Exporta los informes de páginas y consultas por separado, con los mismos filtros y fechas. Si necesitas analizar combinaciones de página y consulta, filtra una página y exporta sus consultas, o utiliza la API de Search Console con ambas dimensiones y las limitaciones de cobertura correspondientes.

Conserva las exportaciones originales. En una hoja de trabajo, utiliza estas columnas: URL, clics anteriores, clics actuales, impresiones anteriores, impresiones actuales, CTR anterior, CTR actual, posición anterior, posición actual, diferencia de clics, hipótesis, evidencia y próxima comprobación.

Si B contiene los clics anteriores y C los actuales, estas fórmulas funcionan en una hoja configurada en español:

```text
Diferencia absoluta: =C2-B2
Variación relativa: =SI(B2=0;"";(C2-B2)/B2)
```

Aplica formato de porcentaje a la segunda fórmula. Cuando el periodo anterior tiene cero clics, no existe un porcentaje de crecimiento convencional definido.

Para calcular el CTR de un conjunto compatible de filas, divide los clics totales por las impresiones totales. No promedies porcentajes de filas ni mezcles agregaciones por propiedad y por página.

## 12. Prompts para analizar una caída de tráfico con inteligencia artificial

La IA puede ayudar a ordenar las exportaciones y generar hipótesis. No puede demostrar qué ha cambiado en Google únicamente a partir de una tabla.

Antes de compartir datos, elimina información confidencial, identificadores y consultas sensibles. Utiliza exportaciones que tengas autorización para analizar.

### Prompt 1. Detectar qué páginas explican la caída

```prompt
Analiza estas exportaciones de Search Console correspondientes a dos periodos comparables.

Comprueba primero las fechas, filtros, columnas y posibles duplicados.
Calcula la diferencia absoluta y relativa de clics e impresiones por URL.
Ordena las pérdidas de clics de mayor a menor, separando las páginas que ganan tráfico.
Calcula qué porcentaje de las pérdidas brutas explica cada URL.
Identifica los grupos de páginas más afectados y propone comprobaciones concretas.

Distingue los hechos de las hipótesis.
No interpretes una posición media agregada como un ranking fijo.
No inventes datos que no estén en los archivos.
```

### Prompt 2. Diferenciar demanda, posición y CTR

```prompt
Compara las métricas de las consultas y páginas afectadas.
Busca patrones de caída de impresiones con CTR estable,
de CTR a la baja con impresiones estables y de pérdida de posiciones.

Cuando sea posible, segmenta por país, dispositivo e intención.
Señala qué hipótesis encaja con cada grupo y qué datos faltan
para confirmarla: Google Trends, indexación, cambios técnicos
o revisión de los resultados de búsqueda.

No atribuyas la caída a una actualización de Google ni a la IA
sin evidencia adicional. Explica las limitaciones de la exportación.
```

### Prompt 3. Convertir el análisis en un plan de recuperación

```prompt
A partir de los datos y las comprobaciones realizadas, prepara
un plan priorizado de recuperación de tráfico orgánico.

Para cada acción incluye:
- URL o sección afectada y evidencia disponible.
- Hipótesis y comprobación necesaria.
- Impacto potencial, esfuerzo y riesgo.
- Cambio mínimo que propones realizar.
- Métrica de éxito y periodo de seguimiento.
- Condiciones para revertir el cambio.

Separa los problemas confirmados de los pendientes de investigar.
No recomiendes eliminar o redirigir contenidos sin analizar su función.
No prometas recuperar una posición ni un porcentaje de tráfico.
```

## 13. Convierte el diagnóstico en un plan de trabajo

Clasifica las acciones según la evidencia, el impacto y el esfuerzo.

<table>
<thead><tr><th scope="col">Problema confirmado</th><th scope="col">Primera actuación</th><th scope="col">Cómo comprobarla</th></tr></thead>
<tbody>
<tr><td>Fallos generalizados de seguimiento</td><td>Reparar etiquetas y consentimiento</td><td>Pruebas de eventos y sesiones</td></tr>
<tr><td>Bloqueo o error de indexación</td><td>Corregir la plantilla o directiva</td><td>Inspección y cobertura de URLs</td></tr>
<tr><td>Pérdida de posiciones en una guía</td><td>Revisar intención, utilidad y contenido</td><td>Consultas y clics de la guía</td></tr>
<tr><td>CTR bajo en consultas concretas</td><td>Revisar resultados, título y propuesta</td><td>CTR de consultas equivalentes</td></tr>
<tr><td>Demanda estacional inferior</td><td>Ajustar calendario y expectativas</td><td>Comparación interanual y demanda</td></tr>
</tbody>
</table>

No todas las causas son corregibles desde nuestra web. Si la demanda de un producto desaparece, mejorar su posición no garantiza recuperar el tráfico perdido.

El objetivo puede ser conservar la visibilidad útil, adaptar el contenido a nuevas necesidades o mejorar las conversiones del tráfico que sigue llegando.

## 14. Haz seguimiento sin cambiarlo todo de nuevo

Guarda una línea base, registra cada modificación y revisa semanalmente las métricas principales. A los 28 días completos puedes realizar una primera comparación equivalente; los cambios de indexación o posicionamiento pueden requerir más tiempo.

Comprueba clics, impresiones, CTR y posiciones por página y consulta, además de sesiones y conversiones de las páginas de destino.

No te limites a verificar si una gráfica ha subido. Pregunta si la hipótesis inicial se ha confirmado y si el cambio merece mantenerse. Aplica el método del tutorial sobre [cómo medir si las mejoras realmente han funcionado](/medir-si-mejoras-web-han-funcionado).

## Fuentes y herramientas de consulta

- [Google Search Central: diagnóstico de descensos de tráfico de búsqueda](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops?hl=es).
- [Ayuda de Search Console: impresiones, clics y posición](https://support.google.com/webmasters/answer/7042828?hl=es).
- [GA4: informe de adquisición de tráfico](https://support.google.com/analytics/answer/12923437?hl=es).
- [Google Trends](https://trends.google.com/trends/).
- [Panel de estado de Google Search](https://status.search.google.com/).

## Conclusión: no confundas el síntoma con la causa

Una pérdida de visitas orgánicas puede parecer una amenaza para todo el proyecto. Sin embargo, cuando aislamos los datos por página, consulta, dispositivo y periodo, a menudo encontramos un conjunto de problemas más concreto.

Primero comprueba la medición. Después identifica qué páginas han perdido tráfico y qué métricas han cambiado. Contrasta las hipótesis con evidencias técnicas, datos de demanda y resultados de búsqueda.

Solo entonces decide qué modificar.

**Recuperar tráfico no consiste en hacer más cambios, sino en hacer los cambios que responden a un problema real y comprobar sus resultados.**

En tiendas online, la estacionalidad merece una planificación propia. Consulta [cómo preparar el Black Friday y conservar su posicionamiento](/black-friday-seo-campanas-estacionales) para mantener páginas recurrentes y comparar campañas equivalentes.

*Nota editorial: contenido correspondiente al calendario del 4 de noviembre de 2026, publicado el 4 de diciembre de 2026. Los datos de los ejemplos y gráficas son simulados.*

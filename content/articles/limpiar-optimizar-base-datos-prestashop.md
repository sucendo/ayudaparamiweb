---
title: "Cómo limpiar y optimizar la base de datos de PrestaShop sin perder información importante"
description: "Tutorial de mantenimiento de PrestaShop 1.6: identifica tablas grandes, elimina estadísticas antiguas por lotes, conserva dependencias y verifica el espacio recuperado."
excerpt: "Una tienda puede acumular millones de registros estadísticos. Aprende a medir su crecimiento, definir una retención y limpiar conexiones antiguas con SQL de forma controlada."
author: "Sucender"
canonical: "/limpiar-optimizar-base-datos-prestashop"
category: "tutoriales"
tags: ["PrestaShop", "MySQL", "SQL", "Bases de datos", "Rendimiento web", "Mantenimiento web", "Ecommerce"]
publishedDate: "2026-11-30"
featuredImage: "/img/articulo/limpiar-optimizar-base-datos-prestashop-featured.svg"
heroClass: "bg-orange"
themeColor: "#e2674a"
robots: "index,follow"
---

Una tienda PrestaShop que lleva años funcionando puede acumular una cantidad considerable de información que no pertenece directamente a su catálogo, clientes ni pedidos.

Conexiones, páginas visitadas, búsquedas internas y registros de errores crecen a medida que llegan usuarios y robots. Si nadie revisa su retención, algunas tablas pueden alcanzar varios millones de filas.

En una intervención reciente sobre una instalación multitienda de PrestaShop 1.6 encontramos precisamente esta situación: alertas de recursos del servidor y una tabla de visitantes que superaba los diez millones de registros. El objetivo no era vaciar la base de datos, sino retirar información estadística antigua conservando los datos necesarios para la actividad comercial.

Este tutorial desarrolla el procedimiento a partir de esa experiencia. Las consultas son ejemplos adaptables, no una copia literal del mantenimiento de aquella tienda.

> [!WARNING]
> No ejecutes operaciones de borrado en producción sin una copia de seguridad restaurable, una revisión de las dependencias y una prueba en una copia de la instalación. Este procedimiento se centra en PrestaShop 1.6; las estructuras, módulos y permisos pueden variar incluso entre instalaciones de la misma versión. No utilices estas consultas para borrar pedidos, clientes, carritos ni productos.

## 1. Averigua si el problema está realmente en la base de datos

Una alerta de CPU o disco no demuestra por sí misma que la causa sean las estadísticas de PrestaShop.

Antes de limpiar nada, revisa el espacio disponible, la carga, los tiempos de respuesta y las consultas lentas. Una base de datos grande puede funcionar correctamente si está bien indexada, mientras que una pequeña puede saturar el servidor con consultas ineficientes.

Consulta también nuestro tutorial [PrestaShop va lento: cómo optimizarlo y detectar el problema real](/prestashop-va-lento-como-optimizarlo).

Desde phpMyAdmin, selecciona la base de datos correcta. En la pestaña SQL puedes comenzar con estas consultas de solo lectura:

```sql
SELECT DATABASE() AS base_actual, VERSION() AS version_servidor;

SELECT
    TABLE_NAME AS tabla,
    ENGINE AS motor,
    TABLE_ROWS AS filas_estimadas,
    ROUND(DATA_LENGTH / 1024 / 1024, 2) AS datos_mib,
    ROUND(INDEX_LENGTH / 1024 / 1024, 2) AS indices_mib,
    ROUND((DATA_LENGTH + INDEX_LENGTH) / 1024 / 1024, 2)
        AS total_mib,
    ROUND(DATA_FREE / 1024 / 1024, 2) AS libre_interno_mib
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_TYPE = 'BASE TABLE'
ORDER BY DATA_LENGTH + INDEX_LENGTH DESC;
```

La consulta ordena las tablas según el espacio asignado a datos e índices. En InnoDB, TABLE_ROWS suele ser una estimación; DATA_FREE tampoco equivale necesariamente a espacio que podamos devolver al sistema operativo, especialmente en espacios de tablas compartidos.

Anota los resultados antes de actuar. Una consulta COUNT(*) exacta sobre millones de filas puede ser costosa; no la repitas indiscriminadamente.

## 2. Reconoce las tablas de estadísticas y sus relaciones

En las consultas utilizaremos el prefijo habitual ps_. Sustitúyelo por el de tu instalación si es diferente. Comprueba los nombres, campos, índices y motores mediante SHOW CREATE TABLE y SHOW INDEX antes de continuar.

| Tabla habitual en PrestaShop 1.6 | Función | Precaución |
| --- | --- | --- |
| ps_connections | Registro de conexiones y fecha | Tabla principal del ejemplo |
| ps_connections_page | Páginas asociadas a conexiones | Depende de id_connections |
| ps_connections_source | Información de procedencia | Depende de id_connections |
| ps_guest | Visitantes y posibles vínculos con clientes | Puede estar relacionada con carritos, conexiones y módulos |
| ps_page_viewed | Estadísticas agregadas de páginas | Revisar intervalos y dimensiones |
| ps_date_range | Intervalos utilizados por estadísticas | No borrar sin analizar referencias |
| ps_pagenotfound | Registro de páginas no encontradas | Puede ser útil para SEO |
| ps_statssearch | Búsquedas internas | Puede ser útil para el catálogo |
| ps_log | Registro de eventos | Revisar necesidades de diagnóstico y auditoría |

![Relaciones principales entre visitantes, conexiones y detalles de navegación](/img/articulo/limpiar-optimizar-base-datos-prestashop-dependencias.svg)

*Figura 1. Relaciones simplificadas del mantenimiento. No representa todas las dependencias posibles de módulos o personalizaciones.*

PrestaShop puede mantener relaciones lógicas aunque la base de datos no declare claves foráneas. Por ello, consultar únicamente las restricciones de MySQL no basta para decidir qué registros son prescindibles.

> [!NOTE]
> Un registro de ps_guest no equivale necesariamente a un visitante anónimo sin importancia. Puede estar asociado a un cliente, un carrito, una conexión reciente u otros datos. No vacíes esta tabla junto con las estadísticas.

## 3. Define qué información conservar

En nuestro caso decidimos conservar el año natural en curso y el inmediatamente anterior. Para un mantenimiento realizado en noviembre de 2026, el límite fue el 1 de enero de 2025.

| Periodo | Decisión para las estadísticas autorizadas |
| --- | --- |
| 2024 y anteriores | Candidatos a limpieza |
| Año 2025 completo | Conservar |
| Año 2026 hasta la fecha | Conservar |

Esta política no es una obligación universal ni se aplica a datos comerciales o fiscales. Cada tienda debe valorar sus necesidades de análisis, obligaciones de conservación, protección de datos y utilidad de los registros.

El criterio SQL del ejemplo es:

```sql
WHERE date_add < '2025-01-01 00:00:00'
```

No confundas este criterio con los últimos 365 días. Tampoco utilices el identificador de una fila como único sustituto de su fecha: una importación o migración puede alterar la correspondencia cronológica.

## 4. Prepara la operación antes de borrar

Trabaja primero sobre una copia representativa, con acceso restringido y sin envío de correos ni comunicación con servicios reales de pago.

Verifica una copia completa de la base y su restauración. Si necesitas mantener continuidad entre copias de seguridad y cambios recientes, acuerda con el administrador del servidor el procedimiento de recuperación.

Comprueba además:

- Espacio disponible para copias, registros de transacciones y operaciones temporales.
- Motor de almacenamiento de cada tabla.
- Índices y plan de ejecución de las consultas.
- Dependencias declaradas y relaciones lógicas en código, módulos y personalizaciones.
- Alcance de las tiendas afectadas.
- Una ventana de mantenimiento con escrituras detenidas, incluidos módulos y tareas programadas.
- Un registro de recuentos, fechas y filas afectadas por cada lote.

Puedes consultar el esquema de las tablas implicadas con:

```sql
SHOW CREATE TABLE ps_connections;
SHOW CREATE TABLE ps_connections_page;
SHOW CREATE TABLE ps_connections_source;
SHOW CREATE TABLE ps_guest;
SHOW CREATE TABLE ps_cart;

SHOW INDEX FROM ps_connections;
SHOW INDEX FROM ps_connections_page;
SHOW INDEX FROM ps_connections_source;
```

Y buscar columnas que puedan indicar dependencias adicionales:

```sql
SELECT TABLE_NAME, COLUMN_NAME, COLUMN_KEY
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = DATABASE()
  AND COLUMN_NAME IN ('id_guest', 'id_connections')
ORDER BY COLUMN_NAME, TABLE_NAME;
```

Esta última consulta ayuda a localizar referencias, pero no detecta nombres alternativos, referencias en estructuras serializadas ni todas las relaciones de módulos.

> [!WARNING]
> En multitienda, una consulta sin filtro de tienda afecta potencialmente a todas las tiendas de la instalación. Los ejemplos siguientes consideran una política global expresamente autorizada; si solo quieres limpiar una tienda, revisa los identificadores de tienda y las relaciones compartidas antes de adaptar el procedimiento.

## 5. Mide las conexiones antiguas

Comienza por comprobar el intervalo real de fechas y los identificadores candidatos.

```sql
SELECT
    MIN(date_add) AS primera_conexion,
    MAX(date_add) AS ultima_conexion
FROM ps_connections;

SELECT
    COUNT(*) AS conexiones_antiguas,
    MIN(id_connections) AS id_minimo,
    MAX(id_connections) AS id_maximo
FROM ps_connections
WHERE date_add < '2025-01-01 00:00:00';
```

A continuación, revisa cuántos detalles de navegación se relacionan con las conexiones seleccionadas. En tablas muy grandes, ejecuta las comprobaciones por intervalos de identificadores y revisa EXPLAIN antes de lanzar una consulta global.

```sql
SELECT COUNT(*) AS paginas_antiguas
FROM ps_connections_page cp
INNER JOIN ps_connections c
    ON c.id_connections = cp.id_connections
WHERE c.date_add < '2025-01-01 00:00:00';

SELECT COUNT(*) AS procedencias_antiguas
FROM ps_connections_source cs
INNER JOIN ps_connections c
    ON c.id_connections = cs.id_connections
WHERE c.date_add < '2025-01-01 00:00:00';
```

Las cifras no tienen por qué coincidir. Una conexión puede tener varios registros de navegación o procedencia.

## 6. Elimina las conexiones por lotes, respetando las dependencias

Si eliminamos primero la conexión principal, perdemos la referencia que nos permite identificar sus detalles antiguos.

Por eso seleccionamos un conjunto de conexiones, borramos sus detalles y, finalmente, las conexiones principales.

![Secuencia de mantenimiento por lotes, desde la selección de identificadores hasta la validación](/img/articulo/limpiar-optimizar-base-datos-prestashop-lotes.svg)

*Figura 2. Secuencia de un lote de limpieza: seleccionar, revisar, borrar dependencias, borrar conexiones y validar.*

### Selecciona un lote de prueba

El siguiente ejemplo requiere una sesión SQL persistente y que todas las tablas que se van a modificar sean InnoDB. No lo ejecutes sobre tablas MyISAM esperando poder hacer ROLLBACK. Para una instalación con motores no transaccionales, prepara otro procedimiento con recuperación mediante copia y asesoramiento técnico.

Utiliza un cliente MySQL que conserve la misma conexión. En phpMyAdmin, no supongas que distintas peticiones web mantienen la misma sesión o transacción.

Primero crea la tabla temporal, fuera de la transacción de borrado:

```sql
CREATE TEMPORARY TABLE tmp_limpieza_conexiones (
    id_connections INT UNSIGNED NOT NULL PRIMARY KEY
) ENGINE=InnoDB;
```

Adapta el tipo del identificador al esquema real. Selecciona el primer lote pequeño; la fecha es fija y deliberada.

```sql
INSERT INTO tmp_limpieza_conexiones (id_connections)
SELECT id_connections
FROM ps_connections
WHERE date_add < '2025-01-01 00:00:00'
ORDER BY id_connections
LIMIT 1000;

SELECT COUNT(*) AS conexiones_lote
FROM tmp_limpieza_conexiones;

SELECT MIN(c.date_add), MAX(c.date_add)
FROM ps_connections c
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = c.id_connections;
```

Comprueba que ninguna fecha seleccionada está fuera del periodo autorizado. Si el plan de ejecución obliga a recorrer demasiadas filas, estudia una estrategia de rangos de identificadores, manteniendo siempre la condición de fecha.

### Borra los detalles antes de la conexión

Solo cuando hayas descartado dependencias adicionales y detenido las escrituras relevantes, inicia una transacción en esa misma sesión.

```sql
START TRANSACTION;

DELETE cp
FROM ps_connections_page cp
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = cp.id_connections;

SELECT ROW_COUNT() AS paginas_borradas;

DELETE cs
FROM ps_connections_source cs
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = cs.id_connections;

SELECT ROW_COUNT() AS procedencias_borradas;

DELETE c
FROM ps_connections c
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = c.id_connections
WHERE c.date_add < '2025-01-01 00:00:00';

SELECT ROW_COUNT() AS conexiones_borradas;
```

El límite de 1000 afecta a las conexiones seleccionadas, no necesariamente al número de filas dependientes. Vigila el tamaño y la duración reales del lote.

### Comprueba antes de confirmar

Sin cerrar la sesión, verifica que las tres consultas devuelven cero:

```sql
SELECT COUNT(*) AS conexiones_restantes
FROM ps_connections c
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = c.id_connections;

SELECT COUNT(*) AS paginas_restantes
FROM ps_connections_page cp
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = cp.id_connections;

SELECT COUNT(*) AS procedencias_restantes
FROM ps_connections_source cs
JOIN tmp_limpieza_conexiones t
  ON t.id_connections = cs.id_connections;
```

Compara los recuentos eliminados con lo que esperabas. Si hay un error, una desconexión o una diferencia inesperada, detén el procedimiento. Mientras la transacción siga abierta y no se haya confirmado, utiliza:

```sql
ROLLBACK;
```

Si las comprobaciones son satisfactorias y has autorizado expresamente ese lote, confirma mediante COMMIT. Después, y solo después, vacía la tabla temporal con DELETE FROM tmp_limpieza_conexiones y prepara el siguiente lote.

No ejecutes COMMIT y ROLLBACK como si fueran dos pasos consecutivos. Son decisiones alternativas. No combines las consultas anteriores en un script que confirme automáticamente aunque una instrucción falle.

> [!TIP]
> Empieza con lotes de cientos o pocos miles de conexiones. En nuestra intervención real se trabajó también con bloques mayores, pero el tamaño correcto depende de los índices, la carga y los registros asociados. No hay un número universal seguro.

Cuando termines, vuelve a medir las conexiones antiguas y los detalles asociados. Comprueba además los registros sin padre, porque una limpieza anterior podría haber dejado filas huérfanas. No las elimines automáticamente: su fecha y origen requieren una investigación independiente.

## 7. Qué hacer con los visitantes de ps_guest

En la tienda analizada esta tabla tenía más de diez millones de registros y ocupaba alrededor de un gigabyte. Era tentador vaciarla, pero habría sido una mala decisión.

La tabla no ofrece por sí sola el mismo criterio temporal que ps_connections. Además, la desaparición de una conexión antigua no convierte automáticamente a su visitante en un registro eliminable.

Como primer diagnóstico, puedes localizar visitantes sin cliente asociado y sin conexiones ni carritos conocidos:

```sql
SELECT g.id_guest
FROM ps_guest g
WHERE g.id_customer = 0
  AND NOT EXISTS (
      SELECT 1
      FROM ps_connections c
      WHERE c.id_guest = g.id_guest
  )
  AND NOT EXISTS (
      SELECT 1
      FROM ps_cart ca
      WHERE ca.id_guest = g.id_guest
  )
ORDER BY g.id_guest
LIMIT 100;
```

Esto devuelve únicamente candidatos para investigar, no una lista autorizada de borrado. Un visitante sin conexiones puede ser reciente, y pueden existir referencias adicionales.

Para aplicar una retención temporal a visitantes, conserva previamente los identificadores vinculados a las conexiones antiguas que vas a retirar. Después verifica que no tienen conexiones conservadas, clientes, carritos ni referencias adicionales, y que existe evidencia suficiente sobre su antigüedad. Si no puedes comprobarla, conserva el registro.

No incluimos una sentencia genérica DELETE para ps_guest porque no sería responsable tratar todas las instalaciones como si tuvieran las mismas dependencias.

## 8. Revisa búsquedas, errores y estadísticas agregadas por separado

Los registros de páginas no encontradas, búsquedas internas y eventos pueden tener su propia fecha de creación. Comprueba cada esquema y define una política adecuada al uso de cada tabla.

Por ejemplo, si tu instalación dispone de date_add en ps_pagenotfound y has autorizado eliminar registros antiguos de ese historial, puedes comenzar con:

```sql
SHOW CREATE TABLE ps_pagenotfound;

SELECT COUNT(*) AS candidatos
FROM ps_pagenotfound
WHERE date_add < '2025-01-01 00:00:00';
```

Una vez verificados el esquema, el índice, las dependencias, la retención y la copia, una sentencia de una sola tabla puede limitar el número de filas afectadas:

```sql
DELETE FROM ps_pagenotfound
WHERE date_add < '2025-01-01 00:00:00'
ORDER BY date_add, id_pagenotfound
LIMIT 1000;
```

Comprueba que existe id_pagenotfound en tu versión. En motores transaccionales puedes ensayar el lote con START TRANSACTION y decidir si confirmarlo o revertirlo. No repitas el borrado en un bucle sin control de carga y errores.

No extrapoles este ejemplo a tablas agregadas como ps_page_viewed o ps_date_range. Sus intervalos pueden estar compartidos o representar estadísticas que deseas conservar.

Antes de retirar errores 404, exporta la información útil para localizar enlaces rotos. El tutorial [cómo diagnosticar pérdidas de tráfico orgánico](/mi-web-pierde-trafico-organico) explica por qué estos registros pueden ayudar en una auditoría SEO.

## 9. Borrar filas no equivale a liberar inmediatamente espacio en disco

Después de eliminar registros, InnoDB puede conservar páginas de almacenamiento que reutilizará para futuras inserciones.

La operación OPTIMIZE TABLE puede reconstruir determinadas tablas y recuperar espacio, según el motor, la configuración y el tipo de almacenamiento.

Comprueba antes:

```sql
SHOW VARIABLES LIKE 'innodb_file_per_table';

SHOW TABLE STATUS LIKE 'ps_connections';
```

Que innodb_file_per_table esté activado no garantiza que todas las tablas antiguas tengan su propio archivo de datos.

Si el administrador confirma que es apropiado, puedes optimizar una tabla cada vez:

```sql
OPTIMIZE TABLE ps_connections_page;
```

> [!WARNING]
> OPTIMIZE TABLE puede necesitar espacio temporal considerable y provocar esperas o bloqueos, según el motor y la versión. No lo ejecutes indiscriminadamente cuando el disco esté casi lleno. Es una operación distinta del borrado transaccional y puede producir commits implícitos. Hazla fuera de las transacciones de limpieza.

Consulta la documentación de [OPTIMIZE TABLE en MySQL](https://dev.mysql.com/doc/refman/8.0/en/optimize-table.html) y la de tu versión concreta de MySQL o MariaDB.

## 10. Resultados de una intervención real

En el mantenimiento de referencia se trabajó sobre una instalación antigua de PrestaShop con varias tiendas. Los datos se presentan redondeados y sin identificar el comercio.

| Indicador | Resultado observado |
| --- | --- |
| Registros de visitantes antes de la limpieza | Más de 10 millones |
| Espacio inicial de esa tabla | Alrededor de 1 GB |
| Registros retirados durante el mantenimiento | Aproximadamente 9,4 millones en total |
| Tablas optimizadas | 9 |
| Tamaño final registrado de la base | Aproximadamente 2 GB entre datos e índices |
| Retención de estadísticas | Año actual y anterior |

Se verificó que los detalles antiguos de conexiones y procedencias seleccionados ya no quedaban pendientes, así como la limpieza de varios historiales de estadísticas.

No disponemos aquí de una medición comparable del tamaño total inicial ni de una prueba de tiempos de respuesta antes y después. Por tanto, no sería correcto atribuir un porcentaje de mejora de rendimiento o de reducción total del disco a esta intervención.

Reducir el volumen de datos es un resultado medible. Demostrar una mejora de velocidad requiere una medición adicional.

## 11. Comprueba que la tienda sigue funcionando

Antes de reabrir la tienda, comprueba los datos que no debían modificarse y prueba recorridos representativos en todas las tiendas afectadas.

- Acceso de clientes registrados y recuperación de sus datos.
- Catálogo, categorías, precios, impuestos y combinaciones.
- Carritos existentes y creación de carritos nuevos.
- Compra de prueba en un entorno seguro.
- Consulta de pedidos históricos desde el backoffice.
- Estadísticas recientes y comportamiento de los módulos.
- Registros de errores y consistencia de las tablas modificadas.

Conserva el informe del mantenimiento, incluida la fecha de corte, las filas eliminadas y cualquier incidencia. No borres la copia de seguridad inmediatamente después de que la portada vuelva a cargar.

Para medir el efecto en tiempos de respuesta, aplica el método de [cómo medir si las mejoras de una web realmente han funcionado](/medir-si-mejoras-web-han-funcionado). Separa los datos de espacio, rendimiento SQL y experiencia del usuario.

## 12. Evita que el problema vuelva a aparecer

Revisa el módulo de recopilación de estadísticas StatsData, las opciones de páginas vistas y los módulos que registran actividad. Desactivar la recopilación que no necesitas puede reducir el crecimiento futuro, pero no elimina los datos que ya existen.

Prepara un informe mensual de tamaños de tablas y crecimiento. Si automatizas el mantenimiento, utiliza una cuenta con permisos limitados, modo de simulación, límites por lote, registro de resultados y parada ante errores.

Mantén la fecha de corte explícita en cada ejecución y revisa el alcance antes de avanzar de año. Una tarea automática no debería improvisar qué tablas borrar.

PrestaShop 1.6 es una rama antigua y no debe considerarse una plataforma con soporte de seguridad vigente. La limpieza de estadísticas no sustituye un plan de actualización a una versión mantenida, compatible con el catálogo, módulos, tema e integraciones de la tienda.

## 13. Prompts para preparar un mantenimiento con IA

La inteligencia artificial puede ayudar a revisar el esquema y diseñar consultas. No le entregues volcados que contengan información de clientes, credenciales, correos o direcciones IP. Facilita únicamente estructuras y recuentos anonimizados.

### Prompt 1. Auditar el tamaño y las dependencias

```prompt
Analiza estos tamaños, esquemas e índices de una instalación
PrestaShop 1.6 multitienda. Trabaja únicamente en modo lectura.

Identifica tablas estadísticas y sus relaciones, motores,
campos de fecha e índices. Diferencia dependencias confirmadas
de posibles referencias de módulos o personalizaciones.

Propón consultas SELECT y EXPLAIN para validar la antigüedad
de los registros y el impacto de una limpieza.
No generes un borrado hasta comprobar la estructura real.
```

### Prompt 2. Diseñar una limpieza controlada

```prompt
Prepara un procedimiento de mantenimiento para conservar
el año natural actual y el anterior en las estadísticas autorizadas.

Utiliza una fecha de corte explícita y selecciona lotes pequeños.
Identifica los detalles dependientes antes de las conexiones.
Comprueba las referencias a visitantes y carritos.

Incluye copia restaurable, comprobaciones previas, límites,
transacciones solo cuando el motor lo permita y validación posterior.
No incluyas borrados indiscriminados ni confirmaciones automáticas.
Indica los riesgos y los datos que faltan.
```

### Prompt 3. Interpretar el resultado

```prompt
Compara estos informes de mantenimiento antes y después.
Diferencia filas eliminadas, espacio asignado a datos e índices,
espacio recuperado por el sistema y métricas de rendimiento.

Comprueba que se conserva el periodo autorizado.
Señala qué resultados están medidos y cuáles no se pueden afirmar.
Propón un seguimiento mensual y una lista de pruebas de la tienda.
No inventes mejoras de CPU, disco ni tiempos de respuesta.
```

## Fuentes de consulta

- [PrestaShop 1.6: acceso a la base de datos](https://github.com/PrestaShop/user-documentation-1.6/blob/master/english-documentation/developer-guide/diving-into-prestashop-core-development/accessing-the-database.md).
- [PrestaShop: módulo StatsData](https://github.com/PrestaShop/statsdata).
- [MySQL: sentencia DELETE](https://dev.mysql.com/doc/refman/8.0/en/delete.html).
- [MySQL: OPTIMIZE TABLE](https://dev.mysql.com/doc/refman/8.0/en/optimize-table.html).

## Conclusión

Una buena limpieza de PrestaShop no consiste en ejecutar una lista de TRUNCATE ni en eliminar las tablas que más ocupan.

Consiste en identificar información prescindible, acordar una retención, revisar las relaciones, trabajar en lotes y comprobar que la tienda conserva su funcionamiento.

**La base de datos debe estar al servicio de la tienda, no convertirse en un almacén indefinido de estadísticas que nadie utiliza.**

*Nota editorial: contenido correspondiente al calendario del 30 de noviembre de 2026, publicado el 4 de diciembre de 2026. Caso real anonimizado; consultas ilustrativas que deben validarse en cada instalación.*

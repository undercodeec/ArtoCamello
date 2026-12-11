# Análisis de mercado: categorías de servicios para ArtoCamello

Fecha de revisión: 11 de diciembre de 2026.

Alcance: investigación documental de fuentes oficiales y páginas públicas de competidores en Ecuador, más revisión del código local. No incluye encuestas propias, mediciones de Google Trends, entrevistas, datos privados de la plataforma ni estimaciones verificadas de ventas. Las prioridades son hipótesis, no un ranking estadístico de demanda.

## Resumen ejecutivo

Se recomienda ampliar las categorías de ArtoCamello por etapas y agrupar los trabajos específicos dentro de categorías más amplias. Esto facilita la búsqueda y evita repartir a los profesionales entre demasiadas categorías vacías.

La revisión de competidores ecuatorianos muestra oportunidades en mantenimiento del hogar, tecnología, vehículos, belleza, clases y eventos. La presencia de estos servicios en otras plataformas demuestra que se ofrecen, pero no permite afirmar cuáles son los más contratados ni estimar la demanda real de ArtoCamello sin datos propios.

## Situación actual de la plataforma

El formulario de publicación obtiene actualmente diez categorías desde `src/mocks/db.ts`: fontanería, electricidad, pintura, limpieza, mudanzas, reformas, carpintería, jardinería, cerrajería y climatización. El acceso a esta lista se realiza mediante `src/services/categoryService.ts`.

Por otra parte, la búsqueda reconoce categorías adicionales en `src/app/constants/serviceSearch.ts`, entre ellas albañilería, fumigación, reparación de electrodomésticos, cuidado de mascotas y servicios legales. En consecuencia, algunos servicios pueden aparecer en búsquedas sin estar necesariamente disponibles para que el cliente los seleccione al publicar.

Antes de añadir muchas categorías, conviene unificar las listas utilizadas en publicación, perfiles profesionales, búsquedas y oportunidades.

El servidor también mantiene una lista de categorías aceptadas en `server/src/requestPolicy.ts`, y el emparejamiento usa `server/src/serviceCategories.ts`. Una categoría nueva solo en el formulario puede ser rechazada por la API o no encontrar profesionales. Además, `src/mocks/db.ts` guarda el catálogo inicial en el almacenamiento del navegador: actualizar el catálogo inicial por sí solo puede no actualizar las sesiones existentes. Se requiere una migración o actualización segura sin borrar otros datos locales.

También se recomienda adaptar los nombres al lenguaje local. Por ejemplo, mostrar **Plomería y gasfitería**, manteniendo «fontanería», «plomero» y «gasfitero» como términos de búsqueda equivalentes.

## Primera etapa: hogar y reparaciones

Estas opciones son cercanas a la oferta existente y encajan con el modelo de conectar clientes y profesionales.

| Categoría | Ejemplos de servicios | Situación y recomendación |
| --- | --- | --- |
| Albañilería | Paredes, reparaciones, construcción pequeña y acabados | Existe en búsqueda; incorporarla al formulario de publicación. |
| Reparación de electrodomésticos | Lavadoras, refrigeradoras, cocinas y otros equipos | Existe en búsqueda; incorporarla a publicación. |
| Fumigación y control de plagas | Cucarachas, roedores, insectos y tratamientos preventivos | Existe en búsqueda; incorporar a publicación solo tras verificar permisos y controles aplicables. |
| Soldadura y cerrajería metálica | Rejas, puertas metálicas, estructuras y reparaciones | Nueva categoría recomendada. |
| Vidrio y aluminio | Ventanas, mamparas, puertas y reparación de vidrios | Nueva categoría recomendada. |
| Gypsum y cielo raso | Divisiones, tumbados y acabados interiores | Nueva categoría o especialidad de reformas. |
| Reparación de techos e impermeabilización | Goteras, cubiertas y filtraciones | Nueva categoría o especialidad de reformas. |
| Instalación de cámaras y seguridad | Cámaras, alarmas y videoporteros | Nueva categoría; requiere profesionales con experiencia verificable. |
| Tecnología y soporte técnico | Computadoras, redes, impresoras y celulares | Nueva categoría recomendada. |
| Mecánica automotriz | Diagnóstico, mantenimiento y reparaciones | Nueva categoría; probar después del núcleo de hogar. |

No es necesario crear una categoría independiente para cada trabajo. Por ejemplo, el lavado de muebles puede empezar como especialidad de limpieza y el armado de muebles como especialidad de carpintería.

## Segunda etapa: servicios personales y para negocios

Cuando haya suficientes profesionales y solicitudes en las primeras categorías, se propone probar:

- **Belleza a domicilio:** peluquería, barbería, maquillaje y manicure.
- **Clases particulares:** refuerzo escolar, idiomas, música y computación.
- **Fotografía y video:** eventos, productos y negocios.
- **Eventos:** decoración, sonido, DJ y organización.
- **Costura y arreglos de ropa.**
- **Lavandería y planchado.**
- **Diseño gráfico y servicios digitales:** diseño, páginas web y redes sociales.
- **Contabilidad:** como ampliación de la asesoría fiscal ya contemplada en búsqueda.

## Categorías que requieren más cuidado

El cuidado de niños y adultos mayores, psicología, salud, veterinaria y servicios legales pueden ser valiosos, pero se recomienda lanzarlos solo después de definir medidas de seguridad apropiadas: verificación de identidad y experiencia y, cuando corresponda, títulos, registros o habilitaciones profesionales. Los requisitos concretos deben revisarse según el servicio y la normativa aplicable.

Para fumigación, [Gob.ec describe el permiso ARCSA](https://www.gob.ec/arcsa/tramites/permiso-funcionamiento-empresas-dedicadas-al-exterminio-control-plagas-vectores-enfermedades) para establecimientos dedicados al exterminio o control de plagas, así como requisitos sobre productos y asesoramiento profesional. Para profesionales sanitarios, [ACESS explica la habilitación y consulta del ejercicio profesional](http://www.acess.gob.ec/acess-supervisa-el-ejercicio-profesional-de-la-salud/). Confirmar vigencia y aplicabilidad con asesoría local antes del lanzamiento; este informe no sustituye asesoría legal.

## Organización propuesta

La estructura recomendada es **categoría → servicio específico**, por ejemplo:

> Hogar y mantenimiento → Plomería y gasfitería → Reparación de fugas

El cliente seleccionaría el servicio y describiría su necesidad. El profesional elegiría una o varias categorías y, si se implementan, sus especialidades. La búsqueda debería reconocer sinónimos locales para evitar perder resultados.

Se puede comenzar con categorías amplias y crear una categoría independiente más adelante si un servicio concentra suficientes solicitudes y profesionales.

## Prioridad técnica y comercial

1. Unificar el catálogo existente para que publicación, registro de profesionales, búsqueda y oportunidades usen las mismas categorías.
2. Incorporar primero albañilería y electrodomésticos, que ya están reconocidas en parte del sistema; preparar fumigación una vez definidos los controles sanitarios aplicables.
3. Añadir un grupo reducido de categorías nuevas, empezando por soldadura, vidrio y aluminio, techos y soporte técnico.
4. Conseguir profesionales por categoría y ciudad antes de promocionarlas ampliamente. Una categoría sin profesionales disponibles genera una mala experiencia.
5. Medir durante una prueba de, por ejemplo, 30 a 60 días: solicitudes por categoría y ciudad, profesionales disponibles, contactos desbloqueados y solicitudes sin respuesta.

Latacunga podría ser una ciudad inicial de validación, dado el ejemplo de anuncio revisado. No obstante, hay que confirmar allí tanto la oferta de profesionales como el interés de los clientes antes de considerarla prioritaria.

## Fuentes y limitaciones

- [Kachuelo: categorías para profesionales en Ecuador](https://kachuelo.com/ser-kachuelero): incluye hogar, tecnología, vehículos, belleza, clases y otros servicios.
- [ManoRapido: servicios en Ecuador](https://manorapido.com/ec): presenta una oferta amplia por servicio y ciudad, incluida Latacunga.
- Revisión local de `src/mocks/db.ts`, `src/services/categoryService.ts` y `src/app/constants/serviceSearch.ts`.

Las páginas de competidores son referencias de oferta y posicionamiento, no mediciones independientes de demanda. Las prioridades indicadas son hipótesis comerciales que deben validarse con datos de la plataforma y profesionales locales.

## Investigación ampliada: contexto y señales

### Datos oficiales

| Indicador | Resultado y periodo | Interpretación y límite |
| --- | --- | --- |
| Acceso digital | En julio de 2025, el **71,3 % de los hogares** tenía acceso a internet; el **80,1 % de las personas de cinco años o más** lo había usado en los últimos 12 meses, según [INEC TIC](https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic/). | El canal digital tiene alcance amplio, pero acceso no equivale a intención de contratar ni garantiza cobertura similar en cada ciudad. Priorizar una experiencia móvil sencilla. |
| Vivienda | El [Censo 2022](https://www.ecuadorencifras.gob.ec/institucional/ecuador-crecio-en-2-5-millones-de-personas-entre-2010-y-2022/) registró 6,6 millones de viviendas visitadas; el INEC informó que el 64,1 % eran casas y el 21,1 % departamentos. | Existe una base amplia de viviendas que potencialmente requieren mantenimiento; no mide solicitudes ni gasto en reparaciones. |
| Mascotas | El INEC informó que **4,1 millones de hogares declararon al menos una mascota** en el Censo 2022, en la misma fuente. | Justifica explorar cuidado, peluquería y paseos; no demuestra cuántos hogares contratarían esos servicios por internet. |
| Adultos mayores | El INEC informó en [2024](https://www.ecuadorencifras.gob.ec/institucional/desafios-y-oportunidades-para-el-ecuador-ante-el-envejecimiento-poblacional-inec-destaca-datos-claves-en-el-dia-mundial-de-la-poblacion/) que 1.173.896 hogares, el 22,6 %, tenían al menos un adulto mayor. | Señal demográfica de necesidades potenciales, no estimación de demanda pagada. La categoría exige controles de seguridad y distinción entre acompañamiento y atención sanitaria. |

No se extrapolan estas cifras nacionales a Latacunga ni se utiliza una encuesta antigua de gasto para proyectar precios actuales. Para dimensionar por ciudad, consultar los [datos censales cantonales del INEC](http://ecuadorencifras.gob.ec/informacion-censal-cantonal) y medir oferta y solicitudes propias.

### Competidores y señales observables

| Fuente consultada | Evidencia observable | Implicación para ArtoCamello |
| --- | --- | --- |
| [Home Solution Ecuador](https://homesolution.net/ec) | Presenta gasfitería, electricidad, albañilería, gypsum, carpintería, pequeños arreglos, técnicos de PC y electrodomésticos; describe solicitud, propuestas y contratación directa. | Refuerza el encaje de oficios de hogar y soporte técnico con un modelo de solicitudes. Su presencia en un listado no mide volumen. |
| [Kachuelo](https://kachuelo.com/ser-kachuelero) | Enumera hogar, tecnología, automotriz, belleza, mascotas, clases y eventos; anuncia verificación, pagos protegidos y chat. | Referencia para expansión y confianza; son afirmaciones de la empresa, no funciones verificadas de ArtoCamello ni evidencia de transacciones. |
| [ManoRapido Ecuador](https://manorapido.com/ec) | Publica servicios y precios «desde», además de páginas por ciudad, incluida Latacunga. | Hay espacio para páginas por ciudad y servicio; la existencia de una página no verifica profesionales activos. |
| [Fixando Ecuador: mascotas](https://www.fixando.ec/mascotas) | Lista cuidado, paseos y adiestramiento y mostraba solicitudes fechadas en diciembre de 2026 en distintas ciudades. | Señal puntual de actividad anunciada, no muestra representativa de contratación ni de demanda en Latacunga. |
| [StarOfService Ecuador: hogar](https://starofservice.ec/home) | Agrupa trabajos de hogar y reparación dentro de un directorio de servicios. | Respalda explorar un catálogo jerárquico; no proporciona en esta revisión volúmenes independientes. |

### Precios publicados: no tarifas recomendadas

[Kachuelo](https://kachuelo.com/ser-kachuelero) anuncia rangos por tarea de **$20–$80** para una fuga y **$25–$90** para instalar tomacorrientes. [ManoRapido](https://manorapido.com/ec) anuncia precios «desde» **$30** en plomería y **$35** en electricidad en su página consultada. Son precios promocionales de competidores, no cotizaciones obtenidas ni una muestra estadística; pueden referirse a trabajos, ciudades y condiciones distintas. No deben usarse como tarifas oficiales ni como base automática del precio por desbloqueo.

## Matriz de priorización para el piloto

Orden cualitativo propio basado en encaje con la plataforma, presencia en competidores, facilidad de agrupar trabajos y riesgos. **No representa volumen de mercado medido.**

| Prioridad | Servicio | Señal externa | Decisión de catálogo | Condición para activar |
| --- | --- | --- | --- | --- |
| Alta | Albañilería | Home Solution y Kachuelo lo ofrecen | Categoría existente en búsqueda | Profesionales disponibles por ciudad y catálogo unificado. |
| Alta | Electrodomésticos | Home Solution y Kachuelo incluyen técnicos de línea blanca | Categoría existente en búsqueda | Verificar experiencia y especialidades de equipos. |
| Alta | Soldadura y metalmecánica | Kachuelo lista soldadura; Home Solution muestra herrería | Categoría nueva | Verificar trabajos realizados y cobertura local. |
| Alta | Soporte técnico | Ambos incluyen computadoras o redes | Categoría nueva, subservicios por equipo | Validar atención a domicilio y tratamiento responsable de datos del equipo. |
| Media | Vidrio y aluminio; gypsum; techos | Presentes en Kachuelo, Home Solution o ManoRapido | Categoría o especialidad según oferta | No fragmentar hasta tener proveedores suficientes. |
| Media | Mascotas no clínicas | INEC y oferta en Fixando | Categoría ya reconocida en búsqueda | Protocolos de seguridad, referencias y cobertura; veterinaria separada. |
| Media | Mecánica, belleza y clases | Kachuelo las enumera | Pilotos posteriores separados | Validar flujo, oferta y disposición a pagar por contacto. |
| Condicionada | Fumigación; salud; cuidados personales | Hay oferta y señales demográficas | Activación controlada | Validar permisos, cualificaciones y riesgos antes de publicar. |

## Modelo comercial y plan de validación

El producto cobra al profesional por desbloquear el contacto, no necesariamente por un trabajo contratado. En trabajos de bajo valor o repetitivos, el profesional podría no recuperar el costo; en trabajos grandes, un contacto incompleto o compartido puede perder valor. No asumir una tasa de cierre ni una disposición a pagar sin medirlas.

Piloto propuesto, **30–60 días**, en Latacunga si se confirma oferta local y, opcionalmente, otra ciudad donde ya existan profesionales activos:

1. Entrevistar como objetivo operativo inicial a 10–15 profesionales y 10–15 potenciales clientes por ciudad; registrar oficios, cobertura, presupuestos y disposición a pagar, sin tratar la muestra como representativa.
2. Reclutar al menos 3 profesionales elegibles y confirmados por categoría y ciudad como umbral provisional de lanzamiento; si no se alcanza, dejar la categoría en espera. Ajustar este umbral al tamaño y disponibilidad real.
3. Probar albañilería, electrodomésticos y un máximo de dos categorías nuevas. Captar solicitudes reales sin prometer disponibilidad o tiempos no comprobados.
4. Por categoría y ciudad medir: solicitudes válidas, porcentaje con al menos un profesional elegible, porcentaje con contacto desbloqueado, tiempo hasta primer desbloqueo, reportes de calidad y, mediante seguimiento voluntario, contrataciones confirmadas. Separar contacto pagado de trabajo efectivamente contratado.
5. Registrar también costos de captación, atención y reembolsos; comparar ingresos netos por desbloqueos con esos costos. Fijar criterios de continuidad antes de iniciar; con muestras pequeñas presentar cantidades junto a porcentajes.
6. Clasificar búsquedas sin resultados y solicitudes no cubiertas sin guardar teléfonos, direcciones ni descripciones sensibles en analítica. Revisar consentimiento y privacidad.

Si hay muchas solicitudes sin profesionales, priorizar reclutamiento; si hay profesionales sin solicitudes, validar captación; si existen desbloqueos pero no contratos confirmados, revisar calidad y precio. No escalar nacionalmente hasta comprobar ambos lados del mercado.

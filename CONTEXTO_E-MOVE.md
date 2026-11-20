---
documento: E-MOVE_KNOWLEDGE_BASE
version: "3.0"
estructura: "separada por fuente"
fecha_construccion: "2026-10-12"
fecha_actualizacion: "2026-11-20"
idioma: es-AR
proyecto: "TPI Gestión de la Mejora de Procesos (GMP) — Caso E-MOVE"
institucion: "UTN — Facultad Regional Córdoba — Ingeniería en Sistemas de Información — 2026"
organizacion_analizada: "E-MOVE (organización ficticia)"
partes:
  A: "Caso de estudio — PDF 'CASO TPI E-MOVE.pdf' (4 páginas)"
  B: "Tablero Miro del equipo — texto pegado e imágenes (mapa de procesos y BPMN)"
  C: "Tablero Miro del equipo — Matriz 4 (Entrega 4), leída con el conector de Miro el 2026-11-20"
version_anterior: "E-MOVE_KNOWLEDGE_BASE_v1_integrada.md (versión integrada con análisis propio: trazabilidad, KPI consolidados, inconsistencias)"
---

# E-MOVE — Base de conocimiento separada por fuente

## Cómo leer este documento

- **Parte A** contiene únicamente lo que dice el **caso de estudio** (enunciado de la cátedra). Son los hechos del escenario.
- **Parte B** contiene únicamente lo que el equipo desarrolló en el **tablero Miro** (texto pegado + imágenes). Son el análisis y las decisiones del equipo; las propuestas de la Parte B **no están implementadas**.
- **Parte C** contiene la **Matriz 4 (Entrega 4)** del tablero Miro: diseño operativo y factibilidad de las tres propuestas de valor, resultados de la mejora (objetivos SMART e indicadores), plan de implementación con Gantt y glosario. Es propuesta del equipo: **nada está implementado**.
- Cuando un mismo dato aparece en ambas fuentes, figura en las dos partes.
- No se agrega análisis propio. Los identificadores (OBJ-xx, PROC-xx, RN-xx, F1, etc.) son solo etiquetas para ubicar contenido; se mantienen iguales en ambas partes cuando refieren a lo mismo.
- El análisis cruzado (inconsistencias entre fuentes, matriz de trazabilidad, KPI consolidados, decisiones) está en la versión anterior: `E-MOVE_KNOWLEDGE_BASE_v1_integrada.md`.

## Índice

**Parte A — Caso de estudio**
- [A.1 Datos generales de la organización](#a1)
- [A.2 Misión, visión y cultura](#a2)
- [A.3 Objetivos](#a3)
- [A.4 Procesos de la organización](#a4)
- [A.5 Situación actual](#a5)
- [A.6 Funcionamiento](#a6)
- [A.7 Entrevistas del relevamiento](#a7)
- [A.8 Resumen de datos cuantitativos del caso](#a8)

**Parte B — Tablero Miro**
- [B.0 Material recibido](#b0)
- [B.1 Organización](#b1)
- [B.2 Objetivos de procesos](#b2)
- [B.3 Mapa de procesos](#b3)
- [B.4 Motivaciones de la organización (impulsores y demandas de mejora)](#b4)
- [B.5 Definición del proceso elegido para la mejora](#b5)
- [B.6 SIPOC](#b6)
- [B.7 Marco regulatorio y reglas internas](#b7)
- [B.8 Grupos de interés del proceso (stakeholders)](#b8)
- [B.9 Análisis FODA del proceso](#b9)
- [B.10 CAME — Perfil de la mejora del proceso](#b10)
- [B.11 Propuesta de mejora y alineación estratégica (SIOFS)](#b11)
- [B.12 Diagrama BPMN del proceso](#b12)

**Parte C — Tablero Miro: Matriz 4 (Entrega 4)**
- [C.0 Material y estado de revisión](#c0)
- [C.1 Cuadro 1 — Diseño operativo y factibilidad (PV1 SIOFS, PV2 Electrificación y ruteo dinámico, PV3 Saturación preventiva)](#c1)
- [C.2 Cuadro 2 — Resultados de la mejora (objetivos SMART e indicadores)](#c2)
- [C.3 Cuadro 3 — Plan de mejora](#c3)
- [C.4 Diagrama de Gantt](#c4)
- [C.5 Convenciones y glosario de la Matriz 4](#c5)
- [C.6 Cuadro 1 — versión anterior (reemplazada)](#c6)
- [C.7 Documento consolidado de la Matriz 4 (Markdown del equipo)](#c7)

---

# PARTE A — CASO DE ESTUDIO

Fuente: "CASO TPI E-MOVE.pdf" — UTN FRC, Gestión de la Mejora de Procesos, Trabajo Práctico Integrador 2026, "Descripción del dominio". Dominio: **Servicios Tecnológicos de Micromovilidad Urbana Compartida y Sustentable**.

<a id="a1"></a>
## A.1 Datos generales de la organización

| Atributo | Contenido |
|---|---|
| Nombre | E-MOVE |
| Tipo | Startup tecnológica de tamaño mediano |
| Sector | Servicios de movilidad urbana sustentable |
| Actividad | Provisión de un sistema compartido de scooters y bicicletas eléctricas mediante una plataforma digital interactiva |
| Colaboradores | 48 colaboradores directos |
| Ámbito | Operaciones concentradas en una gran urbe de más de un millón de habitantes (la ciudad no se nombra) |
| Sede central | Mantiene el centro de monitoreo digital |
| Despliegue logístico y operativo | Distribuido estratégicamente en tres depósitos operativos urbanos |
| Fundación | Hace tres años, por emprendedores tecnológicos |
| Premisa fundacional | Ofrecer una alternativa eficiente y ambientalmente responsable frente a la creciente congestión vehicular y la contaminación urbana |
| Modelo de negocio | Generación de ingresos por uso a través de una aplicación móvil para localizar, desbloquear por código QR, utilizar, pagar y finalizar viajes |
| Esquema comercial complementario | Acuerdos institucionales con el municipio local; convenios corporativos con empresas que promueven la movilidad sustentable entre sus empleados |
| Flota | 1.200 scooters eléctricos y 350 bicicletas eléctricas |
| Plataforma | Flota integrada a una plataforma digital de geolocalización, pasarela de pagos y reportes de ocupación territorial |
| Crecimiento | +60 % de usuarios activos en el último año |
| Usuarios | Más de 38.000 usuarios registrados |
| Uso | Promedian unos 9.500 viajes diarios |

<a id="a2"></a>
## A.2 Misión, visión y cultura

- **Misión:** brindar soluciones de movilidad urbana compartida, accesibles y ambientalmente responsables, integrando tecnología, gestión operativa y servicio al usuario para reducir la dependencia del transporte individual motorizado.
- **Visión:** consolidar a la organización como la plataforma local de micromovilidad sustentable más confiable y escalable para el año **2028**, reconocida por su disponibilidad, seguridad, eficiencia operativa y contribución verificable a la reducción de la huella de carbono urbana.
- **Cultura organizacional** (valores que guían el despliegue):

| ID | Valor |
|---|---|
| VAL-01 | Sustentabilidad con evidencia |
| VAL-02 | Orientación al usuario |
| VAL-03 | Seguridad operativa |
| VAL-04 | Innovación aplicada |
| VAL-05 | Mejora continua |

<a id="a3"></a>
## A.3 Objetivos

Propósito declarado: sostener el plan de expansión, defender la posición competitiva frente al nuevo operador internacional y responder a las exigencias regulatorias. La dirección estableció estas metas prioritarias para los próximos meses:

| ID | Plano | Objetivo | Situación actual | Meta | Plazo |
|---|---|---|---|---|---|
| OBJ-01 | Operativo y de cobertura territorial | Garantizar una disponibilidad mínima de la flota en zonas críticas y de alta demanda durante los horarios pico | Disponibilidad menor al 60 % | 85 % mínimo | Máximo 8 meses |
| OBJ-02 | Eficiencia financiera | Reducir el impacto de los costos logísticos de redistribución sobre el gasto operativo total | 35 % | Inferior al 20 % | 12 meses |
| OBJ-03.1 | Fidelidad y satisfacción del cliente | Elevar la calificación promedio en la aplicación móvil | 3,8 puntos | Más de 4,5 (sobre 5) | 8 meses |
| OBJ-03.2 | Fidelidad y satisfacción del cliente | Aumentar el índice de retención mensual | 67 % | 80 % | 8 meses |
| OBJ-04 | Excelencia operativa del servicio | Erradicar de forma sustancial las fallas de disponibilidad en origen: reducir el porcentaje de viajes iniciados no concretados (por falta de unidad o batería insuficiente) | 22 % | Inferior al 2 % | 6 meses |
| OBJ-05 | Propuesta de valor y sostenibilidad institucional | Asegurar de manera crítica la renovación de la licencia municipal de operación antes de su vencimiento | Vence en 8 meses | Renovación | 8 meses |
| OBJ-05.1 | (para lograr OBJ-05) | Demostrar una reducción de la huella de carbono de la logística de distribución, mediante la optimización de sus recorridos | — | −25 %, medida en toneladas de CO2e por viaje | 8 meses |
| OBJ-05.2 | (para lograr OBJ-05) | Disminuir los reclamos vecinales por obstrucción de la vía pública | — | −50 % | 8 meses |

Relaciones que establece el caso:
- OBJ-04 se plantea "para apalancar" el resultado de OBJ-03 desde la excelencia operativa del servicio.
- OBJ-05.1 y OBJ-05.2 son compromisos de la compañía para lograr OBJ-05.

<a id="a4"></a>
## A.4 Procesos de la organización

| ID | Proceso (nombre del caso) | Clasificación del caso | Objetivo |
|---|---|---|---|
| PROC-01 | Dirección estratégica y expansión | Estratégico | Definir las prioridades de crecimiento, metas de volumen, ciudades objetivo y criterios de asignación de recursos para sostener la propuesta de valor sin comprometer la calidad ni la sustentabilidad. |
| PROC-02 | Gestión regulatoria, alianzas y sostenibilidad | Estratégico | Gestionar la relación con el municipio, empresas y aliados comerciales para asegurar la licencia de operación, zonas habilitadas, compromisos institucionales e indicadores verificables de reducción de huella de carbono. |
| PROC-03 | Innovación y tecnología | Estratégico | Evaluar, priorizar e incorporar soluciones digitales, analítica de demanda y modelos predictivos para mejorar la disponibilidad, seguridad y eficiencia de la flota. |
| PROC-04 | Gestión de sostenibilidad | Estratégico | Definir políticas, objetivos e indicadores de sostenibilidad ambiental para orientar la operación y el crecimiento de E-MOVE, asegurando la medición y reducción de la huella de carbono y el cumplimiento de los compromisos ambientales asumidos ante el municipio y demás grupos de interés. |
| PROC-05 | Gestión de comercialización | Operativo (Clave) y su cadena de valor; "CORE" | Convertir el mercado potencial en demanda efectiva y recurrente del servicio, captando, incorporando, activando, reteniendo y fidelizando usuarios individuales y clientes corporativos mediante campañas, promociones, convenios y acciones comerciales, con el propósito de generar una base de usuarios habilitados y sostener el crecimiento rentable del servicio. |
| PROC-06 | Gestión del servicio de movilidad urbana (también "Gestión Integral del Servicio de Movilidad Urbana") | Operativo (Clave) y su cadena de valor; "CORE" | Transformar la necesidad de traslado de un usuario habilitado en un viaje disponible, seguro, monitoreado, correctamente finalizado y cobrado, asegurando la disponibilidad territorial y técnica de la flota, su redistribución, recarga y mantenimiento, así como la resolución de incidentes asociados al servicio, con el propósito de brindar una experiencia confiable, eficiente y sustentable. |
| PROC-07 | Gestión administrativa | Soporte | Gestionar la documentación, los registros y los circuitos administrativos de la organización, asegurando la integridad, disponibilidad y trazabilidad de la información necesaria para respaldar las operaciones y el cumplimiento de las obligaciones de E-MOVE. |
| PROC-08 | Gestión financiera | Soporte | Administrar los recursos financieros mediante la gestión de ingresos, cobranzas, pagos, flujo de fondos, presupuestos y control financiero, con el propósito de asegurar la disponibilidad de fondos y contribuir a la sostenibilidad económica de E-MOVE. |
| PROC-09 | Gestión de compras y abastecimiento | Soporte | Gestionar la adquisición y provisión oportuna de bienes y servicios requeridos por la organización, desde la identificación de la necesidad y la selección de proveedores hasta la recepción y disponibilidad de los recursos, asegurando condiciones adecuadas de costo, calidad y plazo. |
| PROC-10 | Gestión de infraestructura IT y ciberseguridad | Soporte | Mantener la disponibilidad, seguridad y conectividad de la aplicación móvil, pasarelas de pago, geolocalización, bases de datos y tableros de monitoreo. |
| PROC-11 | Gestión de talento humano | Soporte | Seleccionar, capacitar y coordinar los perfiles operativos, tecnológicos, comerciales y de soporte necesarios para la continuidad y mejora del servicio. |

<a id="a5"></a>
## A.5 Situación actual

### A.5.1 Estructura

E-MOVE opera bajo una estructura funcional articulada en torno a áreas principales: Dirección General, Operaciones y Logística, Tecnología e IT, Comercial y Alianzas, Administración, Finanzas y Compras/Abastecimiento. (El caso no informa la dotación por área.)

### A.5.2 Infraestructura tecnológica e información operativa

- Existe un centro de monitoreo digital que recibe la ubicación y el estado de las unidades.
- La gestión de la información operativa en campo presenta una **severa fragmentación**:
  - El centro de monitoreo emite reportes estáticos de ocupación territorial **únicamente cada cuatro horas**.
  - Los supervisores de logística evalúan esos reportes **de forma manual**, asignando rutas a los equipos de campo de manera **reactiva**.
  - El registro de recargas de batería, el historial de reparaciones en depósitos y el sistema de reclamos de usuarios funcionan en **plataformas aisladas**, sin integración con el sistema de planificación central.

### A.5.3 Contexto de mercado y presión regulatoria

- El mercado de la micromovilidad urbana atraviesa una transformación acelerada.
- La reciente entrada de un **competidor internacional** y la inminente **renovación de la licencia municipal en 8 meses** imponen una alta presión operativa.
- El municipio exige estándares estrictos:
  - 85 % de disponibilidad mínima en zonas críticas (universidades, áreas bancarias y de oficinas);
  - evidencia técnica de reducción de huella de carbono;
  - erradicación de unidades abandonadas que obstruyen la vía pública.

### A.5.4 Síntomas de fricción operativa

El crecimiento del 60 % en la base de usuarios colapsó la capacidad de respuesta de la startup, que mantiene prácticas de gestión diseñadas para una escala menor. Síntomas:

**Dinámica logística y disponibilidad**
- La redistribución de unidades se ejecuta mediante camionetas utilitarias a combustión interna.
- Al basarse en decisiones manuales sobre reportes cada cuatro horas, las cuadrillas llegan tarde a los picos de demanda.
- Esto provoca que en horas pico la disponibilidad en zonas críticas caiga **por debajo del 60 %**, mientras en barrios residenciales se acumulan unidades ociosas.
- Esta falta de sincronización genera que el **22 %** de los viajes iniciados no se concreten por falta de vehículo o batería insuficiente, provocando un **incremento del 35 % en los reclamos de usuarios**.

**Costos e impacto ambiental**
- El traslado reactivo e ineficiente hace que la logística absorba el **35 % de los costos operativos totales**.
- El uso intensivo de utilitarios a combustión para mover scooters genera un **contrasentido ambiental** cuestionado por los usuarios en redes sociales, que debilita la propuesta de valor verde y pone en riesgo la renovación de la licencia.

**Deterioro de la experiencia de usuario**
- La falta de integración entre el estado de la batería, la ubicación real y la gestión de reclamos deriva en respuestas automatizadas poco resolutivas.
- Como consecuencia, la calificación de la app cayó de **4,6 a 3,8** puntos y la retención mensual descendió del **82 % al 67 %**.

<a id="a6"></a>
## A.6 Funcionamiento

- **Cadena de valor:** se inicia con el proceso CORE **Gestión de Comercialización**. Mediante campañas, promociones, convenios corporativos y acciones de comunicación, E-MOVE capta potenciales usuarios, facilita su registro y activación comercial y promueve la recurrencia de uso. Su resultado es un **usuario habilitado** y estimulado a usar el servicio, o un **cliente corporativo con convenio vigente**, que constituye una entrada del proceso CORE **Gestión Integral del Servicio de Movilidad Urbana**.
- **Disparador del servicio:** un usuario habilitado manifiesta una necesidad de traslado y localiza una unidad disponible en la aplicación.
- **El proceso comprende:** localización y desbloqueo del vehículo; validación de su aptitud y del medio de pago; uso y monitoreo mediante telemetría IoT; cierre del viaje; estacionamiento en zona permitida; cobro.
- **Para sostener la disponibilidad**, también integra la redistribución de la flota, la recarga y el mantenimiento de unidades y la atención de incidentes.
- **Hoy** esas actividades se apoyan en reportes de ocupación cada cuatro horas, decisiones manuales de redistribución y sistemas no integrados, lo que genera las brechas operativas descriptas.

<a id="a7"></a>
## A.7 Entrevistas del relevamiento

El caso anexa entrevistas con personal clave para comprender los procesos CORE y, en especial, las brechas de la Gestión Integral del Servicio de Movilidad Urbana. Contenido resumido:

### A.7.1 Directora de Alianzas y Gestión Regulatoria
- En 8 meses vence la licencia de operación; la renovación está condicionada a tres exigencias clave:
  1. garantizar un 85 % de disponibilidad de vehículos en zonas de oficinas y universidades;
  2. reducir las denuncias de vecinos por scooters tirados en las veredas;
  3. demostrar con datos auditables que la operación logística reduce emisiones en lugar de generarlas.
- Hoy el municipio pide reportes de huella de carbono y se envían en **planillas Excel estimadas a mano**.
- Acaba de desembarcar un competidor internacional que promete al municipio **disponibilidad predictiva mediante algoritmos de IA**.
- Si no se automatiza esta gestión y se profesionaliza la trazabilidad ambiental, hay riesgo real de **perder la concesión**.

### A.7.2 Supervisor del Centro de Monitoreo Digital
- Ven scooters y bicis en un **mapa en tiempo real**, pero la herramienta emite reportes de ocupación territorial recién **cada 4 horas**.
- Ejemplo: cuando el reporte muestra que la zona universitaria se quedó sin unidades a las 10:00, la necesidad ya pasó.
- No hay ningún modelo que anticipe dónde harán falta unidades según la hora, el clima o la agenda de la ciudad.
- Mira el reporte estático, calcula **"a ojo"** cuántas camionetas mandar y **llama por teléfono** a los choferes; gestión "totalmente artesanal".

### A.7.3 Chofer de Cuadrilla de Logística y Redistribución
- Arrancan el turno en una camioneta utilitaria **a diésel**; les avisan por **radio o WhatsApp** adónde ir a juntar scooters.
- Dan vueltas por la ciudad buscando las unidades marcadas por el supervisor; pierden tiempo en el tráfico.
- Al llegar a la zona residencial, a menudo los scooters ya fueron tomados o están escondidos dentro de un edificio.
- Recorren "muchísimos kilómetros **en vacío**", dando vueltas a ciegas.
- La gente les saca fotos y los critica en redes porque promueven el transporte verde pero andan todo el día en camionetas a combustión.

### A.7.4 Técnico de Mantenimiento y Recarga (Depósito Operativo)
- El flujo de ingreso de unidades al taller es un **caos**: las camionetas traen todo mezclado (scooters con batería al 5 %, otros con fallas en los frenos y otros recogidos solo por redistribución).
- Las reparaciones y cargas de batería se registran en un **cuaderno del taller** que al final del día se vuelca en un **Excel**.
- Pasa seguido que un scooter con batería descargada o motor fallando **vuelve a la calle** porque en la app sigue figurando **"Disponible"**.
- No hay comunicación automática entre el taller y la aplicación del usuario.

### A.7.5 Responsable de Experiencia de Usuario y Customer Success
- Los canales de soporte están **desbordados** de reclamos.
- El usuario camina tres cuadras hacia un scooter que vio en la app y encuentra que no tiene batería suficiente para iniciar el viaje, o escanea el QR y el motor no arranca por una falla no reportada.
- El **22 %** de los viajes que se intentan iniciar terminan cancelados por estos problemas.
- La gente se frustra, califica mal la app y no vuelve a usar el servicio; la calificación cayó de **4,6 a 3,8**.
- No pueden dar respuestas resolutivas porque el sistema de atención **no está integrado con la telemetría** del vehículo en tiempo real.

<a id="a8"></a>
## A.8 Resumen de datos cuantitativos del caso

| Dato | Valor |
|---|---|
| Colaboradores directos | 48 |
| Población de la ciudad | Más de 1 millón de habitantes |
| Antigüedad | 3 años |
| Depósitos operativos | 3 |
| Flota | 1.200 scooters eléctricos + 350 bicicletas eléctricas |
| Crecimiento de usuarios activos (último año) | 60 % |
| Usuarios registrados | Más de 38.000 |
| Viajes diarios promedio | Unos 9.500 |
| Frecuencia de reportes de ocupación territorial | Cada 4 horas |
| Disponibilidad en zonas críticas en hora pico | Menor al 60 % → meta 85 % mínimo (8 meses) |
| Viajes iniciados no concretados | 22 % → meta inferior al 2 % (6 meses) |
| Incremento de reclamos de usuarios | 35 % |
| Peso de la logística en los costos operativos | 35 % → meta inferior al 20 % (12 meses) |
| Calificación de la app | 4,6 → 3,8 actual → meta más de 4,5 (8 meses) |
| Retención mensual | 82 % → 67 % actual → meta 80 % (8 meses) |
| Huella de carbono logística | Meta −25 % en t CO2e por viaje (8 meses) |
| Reclamos vecinales por obstrucción | Meta −50 % (8 meses) |
| Vencimiento de la licencia municipal | 8 meses |
| Disponibilidad mínima exigida por el municipio | 85 % en zonas críticas |
| Año de la visión | 2028 |
| Ejemplos de las entrevistas | Batería al 5 %; zona universitaria sin unidades a las 10:00; usuario que camina 3 cuadras |


---

# PARTE B — TABLERO MIRO (desarrollo del equipo)

<a id="b0"></a>
## B.0 Material recibido

- Texto pegado de las grillas del Miro: "1 Organización", "Objetivos de procesos", "3 Motivaciones de la organización", "1 Proceso — Definición del proceso elegido para la mejora" (con SIPOC, marco regulatorio y valor creado), "2 Grupos de interés del proceso", "3 Análisis FODA del proceso", "1 CAME — Perfil de la mejora del proceso" y "2 Propuesta de mejora y alineación estratégica".
- Dos imágenes: "Mapa de Procesos" y el diagrama BPMN del proceso.
- La propuesta menciona propuestas de valor complementarias (DO y FA) "en las filas siguientes"; esas filas **no estaban** en el material pegado.
- Todo lo de esta parte es análisis o propuesta del equipo; las propuestas **no están implementadas**.

<a id="b1"></a>
## B.1 Organización (grilla "1 Organización")

| Campo | Contenido del Miro |
|---|---|
| Nombre de la organización | E-MOVE |
| Rubro / actividad | Servicios de movilidad urbana sustentable. Provee un sistema compartido de scooters y bicicletas eléctricas mediante una plataforma digital interactiva. |
| Ámbito o alcance de negocio | Local/urbano: el producto solo puede usarse en una ciudad argentina en particular. |
| Tipo de organización | Con fines de lucro. |
| Modelo de negocio | Servicio de movilidad urbana compartida mediante scooters y bicicletas eléctricas gestionadas por una app, con distintos tipos de clientes: usuarios individuales, empresas con convenios corporativos y el municipio. |
| Misión | Brindar soluciones de movilidad urbana compartida, accesibles y ambientalmente responsables, integrando tecnología, gestión operativa y servicio al usuario para reducir la dependencia del transporte individual motorizado. |
| Visión | Consolidarse como la plataforma local de micromovilidad sustentable más confiable y escalable para el año 2028, siendo reconocida por el entorno por su disponibilidad, seguridad, eficiencia operativa y contribución verificable a la reducción de la huella de carbono urbana. |

### B.1.1 Estructura interna (48 colaboradores directos)

| ID | Área | Personas | Responsabilidades |
|---|---|---|---|
| AREA-01 | Dirección General | 3 | Define las prioridades de crecimiento, las metas y la asignación de recursos. |
| AREA-02 | Operaciones, logística y mantenimiento | 22 | Área más numerosa por el peso operativo del negocio. Maneja la redistribución de la flota, la recarga de unidades, su mantenimiento y la resolución de incidentes en los depósitos (unidades con fallas mecánicas no reportadas, vandalizadas o discrepancia entre inventario físico y digital). |
| AREA-03 | Tecnología e IT | 7 | Desarrollo y mantenimiento de la app móvil, geolocalización, experiencia de usuario (UX), centro de monitoreo digital y ciberseguridad. |
| AREA-04 | Comercial y Alianzas | 5 | Captar y fidelizar usuarios, gestionar los convenios corporativos y mantener la relación con el municipio. |
| AREA-05 | Administración y Finanzas | 6 | Gestionar la documentación, los registros y los circuitos administrativos, junto con la administración de los recursos financieros (ingresos, cobranzas, pagos, flujo de fondos, presupuestos y control financiero), asegurando integridad y trazabilidad de la información, disponibilidad de fondos y sostenibilidad económica. |
| AREA-06 | Compras o Abastecimiento | 3 | Adquisición de bienes o servicios, como repuestos, vehículos e insumos. |
| AREA-07 | Recursos Humanos | 2 | Selección, capacitación y coordinación de los perfiles operativos, tecnológicos, comerciales y de soporte necesarios para la continuidad y mejora del servicio. |

### B.1.2 Objetivos estratégicos (redacción del Miro)

| ID | Objetivo |
|---|---|
| OBJ-01 | Garantizar, en un plazo de 8 meses, una disponibilidad mínima del 85 % de la flota en zonas críticas en horarios pico. |
| OBJ-02 | Reducir en 12 meses los costos logísticos de distribución del 35 % a menos del 20 % del gasto operativo total. |
| OBJ-03 | Elevar en un plazo de 8 meses la calificación de la app de 3,8 a más de 4,5 (sobre 5) y la retención mensual del 67 % al 80 %. |
| OBJ-04 | Reducir los viajes iniciados no concretados del 22 % a menos del 2 %, en 6 meses. |
| OBJ-05 | Asegurar la renovación de la licencia municipal antes de su vencimiento (8 meses), demostrando una reducción del 25 % en la huella de carbono de la logística de distribución (medida en toneladas de CO2 por viaje) y disminuyendo un 50 % los reclamos vecinales por obstrucción de la vía pública. |

### B.1.3 Clientes de la organización

| ID | Cliente | Descripción |
|---|---|---|
| CLI-01 | Usuarios individuales registrados | Habitantes urbanos que necesitan traslados cortos. Más de 38.000 usuarios, promediando 9.500 viajes diarios. |
| CLI-02 | Clientes corporativos | Empresas con convenios que promueven la movilidad sustentable entre sus empleados. |
| CLI-03 | Municipio | Establece acuerdos institucionales con E-MOVE y facilita convenios con empresas interesadas en promover el uso de monopatines y bicicletas eléctricas entre sus empleados, fomentando una movilidad urbana más sustentable. |

### B.1.4 Producto / servicio

Servicio de movilidad urbana bajo demanda: acceso a una flota de **1.200 scooters eléctricos y 350 bicicletas eléctricas** mediante plataforma digital, con localización, desbloqueo por QR, monitoreo por telemetría IoT, cierre de viajes con zonas de estacionamiento permitidas y cobro.

<a id="b2"></a>
## B.2 Objetivos de procesos (tabla del Miro)

Los objetivos coinciden textualmente con los del caso (A.4); cambian los nombres de los procesos.

| ID | Proceso (nombre del Miro) | Objetivo |
|---|---|---|
| PROC-01 | Direccionar estrategia y expansión | Definir las prioridades de crecimiento, metas de volumen, ciudades objetivo y criterios de asignación de recursos para sostener la propuesta de valor sin comprometer la calidad ni la sustentabilidad. |
| PROC-02 | Gestionar alianzas y sostenibilidad | Gestionar la relación con el municipio, empresas y aliados comerciales para asegurar la licencia de operación, zonas habilitadas, compromisos institucionales e indicadores verificables de reducción de huella de carbono. |
| PROC-03 | Innovar en tecnología | Evaluar, priorizar e incorporar soluciones digitales, analítica de demanda y modelos predictivos para mejorar la disponibilidad, seguridad y eficiencia de la flota. |
| PROC-04 | Gestionar la sostenibilidad | Definir políticas, objetivos e indicadores de sostenibilidad ambiental para orientar la operación y el crecimiento de E-MOVE, asegurando la medición y reducción de la huella de carbono y el cumplimiento de los compromisos ambientales asumidos ante el municipio y demás grupos de interés. |
| PROC-05 | Gestionar la comercialización | Convertir el mercado potencial en demanda efectiva y recurrente del servicio de E-MOVE, captando, incorporando, activando, reteniendo y fidelizando usuarios individuales y clientes corporativos mediante campañas, promociones, convenios y acciones comerciales, con el propósito de generar una base de usuarios habilitados y sostener el crecimiento rentable del servicio. |
| PROC-06 | Gestionar el servicio de movilidad urbana | Transformar la necesidad de traslado de un usuario habilitado en un viaje disponible, seguro, monitoreado, correctamente finalizado y cobrado, asegurando la disponibilidad territorial y técnica de la flota, su redistribución, recarga y mantenimiento, así como la resolución de incidentes asociados al servicio, con el propósito de brindar una experiencia confiable, eficiente y sustentable. |
| PROC-07 | Gestionar la documentación | Gestionar la documentación, los registros y los circuitos administrativos de la organización, asegurando la integridad, disponibilidad y trazabilidad de la información necesaria para respaldar las operaciones y el cumplimiento de las obligaciones de E-MOVE. |
| PROC-08 | Gestionar los recursos financieros | Administrar los recursos financieros de la organización mediante la gestión de ingresos, cobranzas, pagos, flujo de fondos, presupuestos y control financiero, con el propósito de asegurar la disponibilidad de fondos y contribuir a la sostenibilidad económica de E-MOVE. |
| PROC-09 | Gestionar las compras y el abastecimiento | Gestionar la adquisición y provisión oportuna de bienes y servicios requeridos por la organización, desde la identificación de la necesidad y la selección de proveedores hasta la recepción y disponibilidad de los recursos, asegurando condiciones adecuadas de costo, calidad y plazo. |
| PROC-10 | Gestionar la infraestructura IT y la ciberseguridad | Mantener la disponibilidad, seguridad y conectividad de la aplicación móvil, pasarelas de pago, geolocalización, bases de datos y tableros de monitoreo. |
| PROC-11 | Gestionar el talento humano | Seleccionar, capacitar y coordinar los perfiles operativos, tecnológicos, comerciales y de soporte necesarios para la continuidad y mejora del servicio. |

<a id="b3"></a>
## B.3 Mapa de procesos (imagen del Miro)

| Categoría | Procesos |
|---|---|
| Estratégicos | Direccionar estrategia y expansión · Gestionar alianzas y sostenibilidad · Innovar en tecnología · Gestionar la sostenibilidad |
| Esenciales | Gestionar la comercialización → Gestionar el servicio de movilidad urbana (dibujados como flechas encadenadas) |
| De soporte | Gestionar la administración · Gestionar los recursos financieros · Gestionar las compras y el abastecimiento · Gestionar la infraestructura IT y la ciberseguridad · Gestionar el talento humano |

En el mapa, PROC-07 se llama "Gestionar la administración" (en la tabla de objetivos, "Gestionar la documentación").

<a id="b4"></a>
## B.4 Motivaciones de la organización — impulsores y demandas de mejora

### B.4.1 Tendencias globales, de la industria y del mercado

| ID | Tendencia | Contenido del Miro |
|---|---|---|
| TEND-01 | Movilidad Consciente (transporte privado sostenible) | Fue la razón de ser con la que arrancó la empresa hace tres años: moverse por la ciudad sin contaminar tanto y competir contra la congestión vehicular. Es donde más flaquean hoy: redistribuyen scooters con camionetas a combustión, algo contradictorio con lo que venden, que ya generó críticas en redes sociales. Se agrava porque el municipio les exige demostrar con datos reales (no con Excels estimados a mano) que reducen la huella de carbono; si no, corren riesgo de perder la licencia. |
| TEND-02 | Comercio Ininterrumpido ("Siempre abierto") | Expectativa de servicios disponibles de forma continua, sin restricciones horarias. Para E-MOVE: mantener scooters y bicicletas disponibles en puntos estratégicos (zonas universitarias, bancarias y de oficinas) durante las 24 horas, para que el usuario acceda en cualquier momento sin depender de horarios de atención. |
| TEND-03 | Todo Predictivo (Smart Everything) | Anticipación de eventos mediante análisis de datos en tiempo real, capacidad que caracteriza a las organizaciones tecnológicas líderes. Desventaja significativa de E-MOVE: decide sobre reportes de ocupación territorial actualizados cada cuatro horas y asigna recursos logísticos con estimaciones manuales, sin modelos predictivos. |

### B.4.2 Tendencias o necesidades del cliente

| ID | Tendencia | Contenido del Miro |
|---|---|---|
| TEND-04 | Servicios accesibles | Garantizar que los usuarios accedan al servicio de forma sencilla, rápida y confiable, con disponibilidad de scooters y bicicletas en los puntos de mayor demanda. Contemplar criterios de diseño universal para que personas de distintas edades, capacidades y niveles de experiencia tecnológica puedan usar fácilmente los vehículos y la app. |
| TEND-05 | Automatización e Internet of Things (IoT) | Conexión entre dispositivos físicos y el ecosistema digital del usuario para experiencias personalizadas. Para E-MOVE: vincular las bicicletas con apps de salud (Apple Health, Samsung Health), registrando automáticamente datos del viaje (distancia, calorías, tiempo de actividad) y sincronizándolos con los objetivos de ejercicio del usuario. Fortalece el vínculo con el cliente y posiciona a E-MOVE como parte de un estilo de vida activo y saludable. |

<a id="b5"></a>
## B.5 Definición del proceso elegido para la mejora

| Campo | Contenido del Miro |
|---|---|
| Nombre | Gestionar el servicio de movilidad urbana (PROC-06) |
| Cliente | Usuarios individuales y clientes corporativos registrados que utilicen el servicio de E-MOVE a través de la aplicación para su movilidad dentro de la zona establecida. |
| Objetivo | Transformar la necesidad de traslado de un usuario habilitado en un viaje disponible, seguro, monitoreado, correctamente finalizado y cobrado, asegurando la disponibilidad territorial y técnica de la flota, su redistribución, recarga y mantenimiento, así como la resolución de incidentes asociados al servicio, con el propósito de brindar una experiencia confiable, eficiente y sustentable. |
| Alcance | Abarca la solicitud, localización y desbloqueo del vehículo por parte del usuario habilitado; el uso y monitoreo del viaje mediante telemetría IoT; y la finalización con estacionamiento en zona permitida y cobro. Además, cubre todo el ciclo posterior de recuperación de la flota: retiro del vehículo por parte de logística, traslado al depósito, recarga de batería (scooters), mantenimiento operativo (scooters y bicicletas) y redistribución del equipo hacia una nueva zona habilitada hasta quedar disponible nuevamente para el usuario. |
| Inicio (Desde) | Un usuario habilitado necesita realizar un traslado y solicita mediante la aplicación un monopatín o bicicleta disponible, seleccionando un vehículo dentro de la zona de cobertura. |
| Fin (Hasta) | El vehículo es redistribuido y puesto nuevamente en una zona habilitada, quedando listo para un nuevo ciclo de uso. |
| Valor creado | Transformar la necesidad de traslado urbano de un usuario habilitado en un viaje disponible, seguro, monitoreado y correctamente finalizado, garantizando la disponibilidad territorial y técnica de la flota, con el propósito de brindar una alternativa de movilidad confiable, eficiente y ambientalmente responsable frente al transporte individual motorizado. |

<a id="b6"></a>
## B.6 SIPOC

### B.6.1 Proveedores → Entradas

| ID | Proveedor | ID | Entrada |
|---|---|---|---|
| SUP-01 | Proceso de Gestión de Comercialización | IN-01 | Usuario habilitado y activado en la plataforma. |
| SUP-01 | Proceso de Gestión de Comercialización | IN-02 | Validación de aptitud para clientes corporativos a la hora de comenzar el viaje. |
| SUP-01 | Proceso de Gestión de Comercialización | IN-03 | Determinación de la condición comercial del viaje (cómo se cobra, ya que el convenio define reglas de facturación en cada viaje puntual). |
| SUP-02 | Proceso de gestión de las compras y abastecimiento | IN-04 | Flota de vehículos (1.200 scooters, 350 bicicletas eléctricas). |
| SUP-02 | Proceso de gestión de las compras y abastecimiento | IN-05 | Repuestos para el mantenimiento. |
| SUP-02 | Proceso de gestión de las compras y abastecimiento | IN-06 | Insumos y materiales para los depósitos operativos. |
| SUP-02 | Proceso de gestión de las compras y abastecimiento | IN-07 | Vehículos utilitarios para la redistribución. |
| SUP-03 | Proceso de gestión del talento humano | IN-08 | Personal capacitado para la gestión del servicio. |
| SUP-04 | Proceso de gestión de la infraestructura IT y la ciberseguridad | IN-09 | Aplicación móvil para la gestión del servicio. |
| SUP-04 | Proceso de gestión de la infraestructura IT y la ciberseguridad | IN-10 | Pasarela de pagos para realizar los cobros. |
| SUP-04 | Proceso de gestión de la infraestructura IT y la ciberseguridad | IN-11 | Telemetría IoT. |
| SUP-05 | Municipio / Gobierno local | IN-12 | Zonas habilitadas para estacionamiento. |
| SUP-05 | Municipio / Gobierno local | IN-13 | Normativa de circulación vigente (reglas de tránsito aplicables a los vehículos). |
| SUP-05 | Municipio / Gobierno local | IN-14 | Autorización / licencia para operar como empresa de micromovilidad. |
| SUP-06 | Agencia Nacional de Seguridad Vial (ANSV) | IN-15 | Normativa técnico-operativa de seguridad y circulación a nivel nacional — Ley Nacional de Tránsito N° 24.449 (velocidad máxima permitida, requisitos de seguridad del vehículo, restricciones de circulación, validaciones de edad para usuarios). |
| SUP-07 | AFIP | IN-16 | Autorización fiscal del comprobante. Obligatoria para poder emitir facturas; se consume en el proceso específicamente en el cierre del viaje y el cobro. |

### B.6.2 Salidas → Clientes

| ID | Cliente | ID | Salida |
|---|---|---|---|
| CLP-01 | Proceso Gestionar alianzas y sostenibilidad; Proceso Gestionar la sostenibilidad | OUT-01 | Registros operativos del servicio: datos de viajes realizados (kilómetros recorridos y tipo de vehículo) y registro de incidentes detectados (unidades abandonadas, viajes no concretados). |
| CLP-02 | Usuario individual registrado | OUT-02 | Recibe el viaje seguro, terminado, monitoreado y cobrado. |
| CLP-03 | Empleado de cliente corporativo | OUT-03 | Uso del servicio para los empleados bajo las condiciones pactadas en el convenio. |
| CLP-04 | Gestión financiera | OUT-04 | Cobros realizados por cada viaje finalizado. |
| CLP-05 | Dirección estratégica y expansión | OUT-05 | Información operativa registrada durante la prestación del servicio (viajes iniciados, viajes no concretados, disponibilidad de unidades por zona, reclamos generados durante el viaje). |
| CLP-06 | Gestión de comercialización | OUT-06 | Registros de calificaciones y comentarios por viaje, que luego el área comercial procesa para obtener indicadores de satisfacción y calificación para las campañas de fidelización. |

<a id="b7"></a>
## B.7 Marco regulatorio y reglas internas

### B.7.1 Marco regulatorio externo (según el Miro)

| ID | Nivel | Norma / obligación | Contenido |
|---|---|---|---|
| RX-01 | Nacional | Ley N° 24.449 (Ley Nacional de Tránsito) | Regula la velocidad máxima, las categorías de vehículos y las normas generales de circulación aplicables en todo el país. |
| RX-02 | Nacional | Ley N° 25.326 (Protección de Datos Personales) | Regula el tratamiento de los datos personales y la geolocalización de los usuarios. |
| RX-03 | Nacional | Autorización fiscal del comprobante (AFIP) | Obligatoria para emitir facturas (ver IN-16). |
| RM-07 | Municipal (Córdoba) | Ordenanza N° 13.549 | Regula específicamente las aplicaciones de transporte (Uber, DiDi, Cabify, etc.), exigiendo su registro e inscripción para brindar servicios autorizados por el municipio. |
| RM-01 | Municipal | Licencia municipal de operación y ordenanzas de movilidad urbana | Habilitan a la empresa a operar en el espacio público; definen las zonas habilitadas de estacionamiento (RM-05), exigen una disponibilidad mínima de flota (85 % en zonas críticas, RM-02) y establecen objetivos de reducción de huella de carbono (RM-09). |
| RM-08 | Municipal | Tasas operativas | Pago de tasas operativas correspondientes (mencionado en el stakeholder Municipio). |

### B.7.2 Reglas internas (términos y condiciones)

Texto del Miro: "los términos y condiciones aseguran las siguientes reglas que garantizan que el sistema opere de manera segura, controlada y consistente, contemplando todos los escenarios posibles para el servicio".

| ID | Regla |
|---|---|
| RN-01 | Si un vehículo tiene menos del 20 % de batería, no puede ofrecerse en alquiler y debe enviarse a recarga. |
| RN-02 | Si un cliente corporativo supera el cupo de viajes mensuales pactado en su convenio, los viajes excedentes se facturan a tarifa individual. |
| RN-03 | Si el usuario no estaciona el vehículo en una zona permitida, el viaje continúa facturándose hasta que lo haga. |
| RN-04 | Si un usuario no reporta un daño visible antes de comenzar el viaje, la responsabilidad de un posible daño detectado al finalizar recae sobre él. |
| RN-05 | Si se confirma un daño en el vehículo, el costo de reparación se cobra al usuario responsable según una tabla de costos predefinida por tipo de daño. |
| RN-06 | Si la disponibilidad de vehículos en una zona cae por debajo del 85 %, se prioriza la redistribución de flota hacia esa zona. |
| RN-07 | Si un usuario presenta un reclamo sobre un viaje, el cobro de ese viaje queda pendiente de revisión hasta resolver el reclamo. |
| RN-08 | Los viajes de clientes corporativos no se facturan individualmente, sino de forma consolidada al cierre de cada período mensual. |

Nota del propio Miro (sección de propuesta, B.11): el bloqueo bajo 20 % de batería, la facturación continua fuera de zona permitida y la priorización automática bajo 85 % se describen allí como "condiciones hoy inexistentes" que la mejora formaliza.


<a id="b8"></a>
## B.8 Grupos de interés del proceso (stakeholders)

Consigna usada en el Miro: identificar grupos, personas, equipos u organizaciones que pueden verse afectados por el desempeño del proceso o tienen poder de influir en él, con **análisis bidireccional** (cómo afecta el stakeholder a la ejecución de este proceso y cómo el proceso afecta al stakeholder). Columnas:
- **Resultados (¿qué reciben?):** qué espera el stakeholder exclusivamente de la salida o servicio del proceso; lo tangible.
- **Expectativas (¿qué esperan?):** qué espera respecto del proceso, producto o servicio que no sea una característica; qué lo satisface o no; lo intangible.
- **Obstáculos (¿qué podría fallar?):** qué impide o dificulta alcanzar sus intereses dentro del proceso. Si el proceso ya tiene el problema, es un **obstáculo**; si es potencial, es un **riesgo**.

| ID | Stakeholder | Resultados (tangible) | Expectativas (intangible) | Obstáculos | Riesgos |
|---|---|---|---|---|---|
| STK-01 | Usuarios (individuales y corporativos) | Traslado efectivo de un punto a otro. Unidades operativas y con carga disponibles en la vía pública. | Experiencia de viaje segura, rápida y sin fricciones. Servicio confiable y una app móvil intuitiva y resolutiva. | Unidades sin batería o fallas no reportadas en la app. | Alta tasa de viajes cancelados (22 %), frustración del usuario, caída en la calificación de la app y abandono del servicio. |
| STK-02 | Municipio / Autoridad de Tránsito | Reportes de huella de carbono carentes de precisión, elaborados manualmente mediante estimaciones en planillas de cálculo. Pago de tasas operativas correspondientes. | Evidencia técnica y auditable de sustentabilidad. Cumplimiento normativo del 85 % de disponibilidad en áreas de alta circulación y ordenamiento estricto de la vía pública (cero unidades abandonadas en veredas). | Redistribución logística mediante camionetas utilitarias a diésel (contrasentido ambiental) y carencia de automatización predictiva para evitar la acumulación de flota ociosa. | Suspensión o no renovación de la licencia de operación en el límite crítico de 8 meses, paralizando la continuidad del negocio. |
| STK-03 | Logísticas y Técnicos de Taller | Reportes de ocupación territorial estáticos con 4 horas de latencia operativa. Lotes de vehículos físicos sin diagnóstico técnico previo para su mantenimiento o recarga. Directivas de recolección reactivas y no ruteadas, comunicadas mediante canales informales. | Condiciones laborales organizadas. Procesos eficientes sin "viajes en vacío" ni estrés por falta de coordinación técnica. | Carencia de un sistema de ruteo dinámico e inteligente; la asignación de tareas depende de cálculos manuales ("a ojo") del supervisor de turno. Inexistencia de un módulo de triage (diagnóstico previo) que comunique el estado de la batería o fallas técnicas antes de que la unidad llegue al depósito. | Desgaste y estrés laboral del personal operativo por ineficiencia crónica ("viajes en vacío" por la ciudad). Colapso de la capacidad del taller por embudos en la recepción, provocando que vehículos averiados retornen a la vía pública. |
| STK-04 | Dirección General / Inversores de E-MOVE | Métricas operativas degradadas, con costos logísticos que absorben el 35 % del gasto total y una retención de clientes en caída (67 %). | Crecimiento sostenible y retorno de inversión (ROI). Optimizar la eficiencia financiera (costo logístico a menos del 20 %), defender la posición competitiva frente al nuevo actor internacional y garantizar la renovación de la licencia municipal. | Ineficiencias sistémicas y operativas (procesos manuales, sistemas aislados) que devoran el presupuesto y destruyen la propuesta de valor. | Pérdida definitiva de la concesión municipal en 8 meses, fuga masiva de usuarios hacia la competencia con IA e inviabilidad financiera del modelo de negocio a escala. |
| STK-05 | Vecinos / Comunidad local | Veredas transitables y espacios públicos ordenados. | Convivencia armónica urbana. Disminución real de la congestión vehicular y de la contaminación ambiental. | Veredas obstruidas por scooters abandonados y contaminación por camionetas diésel. | Aumento de quejas públicas en redes sociales, dañando irreparablemente la imagen de marca ("falsa propuesta verde"). |
| STK-06 | Área comercial y alianzas | Usuarios fidelizados que completan sus viajes satisfactoriamente. Métricas de uso activo y cuentas corporativas operativas. | Un servicio altamente confiable (85 % de disponibilidad) que respalde la promesa de venta, permitiendo aumentar la retención mensual y retener los convenios con empresas. | Fallas operativas en la calle (unidades sin batería). | Pérdida de la base de usuarios captados (caída de retención del 82 % al 67 %) e incapacidad para cerrar nuevos acuerdos corporativos por mala reputación. |
| STK-07 | Área de administración y finanzas | Registros transaccionales de viajes finalizados para la facturación. Reportes de costos logísticos y estado de activos (flota). | Trazabilidad total de los ingresos por viaje y una operación eficiente que mantenga los costos logísticos por debajo del 20 % del gasto total. | Sistemas aislados que dificultan la conciliación de datos y rutas manuales que disparan el gasto de combustible. | Desbordes presupuestarios (la logística absorbe hoy el 35 %) que amenazan la rentabilidad de la startup. |

<a id="b9"></a>
## B.9 Análisis FODA del proceso (grilla "3 Análisis FODA")

Proceso analizado: gestión integral del servicio de movilidad urbana, desde que el usuario habilitado solicita, localiza y desbloquea el vehículo, hasta que la unidad es redistribuida y queda nuevamente disponible en una zona habilitada.

Numeración de la grilla: F1–F5, O1–O4, D1–D5, A1–A5. (La matriz CAME de B.10 usa otra lista, más amplia.)

### B.9.1 Fortalezas (factores internos positivos — puntos fuertes del proceso)

**Relacionadas al propósito, visión y estrategia**

| ID | Fortaleza |
|---|---|
| F1 | Infraestructura tecnológica de base ya integrada (app, geolocalización, telemetría IoT, pasarela de pagos) que sostiene la promesa de un servicio accesible y ambientalmente responsable de la misión institucional. |
| F2 | Escala operativa consolidada (1.200 scooters + 350 bicicletas, 3 depósitos distribuidos) que sostiene el plan de expansión hacia la visión 2028. |
| F3 | El proceso ya recolecta datos de telemetría IoT en tiempo real, insumo clave para la innovación aplicada que declara la cultura organizacional. |
| F4 | Vínculo institucional vigente con el municipio (acuerdos y licencia actual) y un área de Alianzas y Gestión Regulatoria que conoce las condiciones de renovación. |
| F5 | Base de usuarios grande y en crecimiento: 38.000 registrados, 9.500 viajes diarios y un crecimiento del 60 % anual. |

**Relacionadas a grupos de interés**
- Usuarios: pueden localizar, desbloquear, usar y pagar el viaje de forma autónoma, sin intervención humana en el frente.
- Dirección/Inversionistas: el crecimiento del 60 % en usuarios activos valida el modelo de negocio como escalable.
- Municipio: la existencia de una flota eléctrica de gran escala aporta, en potencia, a reducir la congestión y la contaminación urbana.

**Resultados actuales (fortalezas)**
- 9.500 viajes diarios efectivamente completados a través de la plataforma digital.
- Base de más de 38.000 usuarios registrados, con crecimiento sostenido interanual del 60 %.
- Cobertura logística distribuida en 3 depósitos operativos dentro de una urbe de más de un millón de habitantes.

### B.9.2 Oportunidades (factores externos positivos)

**Relacionadas al propósito, visión y estrategia**

| ID | Oportunidad |
|---|---|
| O1 | Tendencia de mercado hacia modelos predictivos e IA para gestión de flotas (el propio competidor ya la aplica), que acercaría a E-MOVE a su visión de ser la plataforma más confiable para 2028. |
| O2 | Auge de tendencias de consumo compartido y conciencia ambiental (post-capitalismo, movilidad consciente) que amplía el mercado potencial del servicio. |
| O3 | Posibilidad de profesionalizar la trazabilidad ambiental exigida por el municipio, convirtiendo una exigencia regulatoria en ventaja diferencial. |
| O4 | Municipio, universidades y empresas quieren ordenar el espacio público, lo que abre la puerta a definir centros de estacionamiento y recarga en zonas críticas. |

**Relacionadas a grupos de interés**
- Proveedores tecnológicos (IoT/IA): posibilidad de alianzas para incorporar analítica predictiva de demanda.
- Empresas con convenios corporativos: oportunidad de sumar más compañías que promuevan la movilidad sustentable entre sus empleados.
- Municipio: puede transformarse en aliado estratégico si E-MOVE demuestra cumplimiento auditable en lugar de resistencia.

**Resultados actuales (oportunidades)**
- Los datos de telemetría ya se generan en tiempo real; hoy están subutilizados pero disponibles como base para un modelo predictivo.
- Tendencia de crecimiento de usuarios (60 % anual) que indica demanda de mercado disponible para capturar.
- Exigencia municipal ya explicitada (85 % de disponibilidad, reducción de huella) que da un objetivo concreto y medible.

### B.9.3 Debilidades (factores internos negativos)

**Relacionadas al propósito, visión y estrategia**

| ID | Debilidad |
|---|---|
| D1 | El proceso no está alineado con la visión de contribución verificable a la reducción de huella de carbono: la recuperación de flota se hace con camionetas a combustión y reportes estimados a mano. |
| D2 | Falta de integración tecnológica entre las etapas de uso y recuperación (monitoreo, mantenimiento y reclamos en plataformas aisladas), contradiciendo el eje de innovación aplicada. |
| D3 | La redistribución reactiva (basada en reportes cada 4 horas y decisiones tomadas solamente con evidencia empírica) no sostiene el objetivo estratégico de disponibilidad mínima del 85 % en zonas críticas. |
| D4 | La falta de comunicación automática entre depósito y app (una unidad puede seguir figurando disponible con la batería descargada) compromete la seguridad operativa que declara la cultura institucional. |
| D5 | La huella de carbono se reporta al municipio en planillas Excel hechas en el momento, sin datos auditables, lo que contradice el valor de "sustentabilidad con evidencia". |

**Relacionadas a grupos de interés**
- Vecinos: perciben el contrasentido ambiental (camionetas contaminantes moviendo scooters verdes) y aumentan sus denuncias.
- Usuarios: sufren viajes cancelados por falta de unidad o batería insuficiente; reciben respuestas automatizadas poco resolutivas.
- Choferes de cuadrilla: recorren kilómetros en vacío sin información precisa y reciben críticas públicas en redes por el uso de camionetas a combustión.
- Técnicos de depósito: reciben las unidades mezcladas sin criterio de prioridad, generando caos en el flujo de mantenimiento.

**Resultados actuales (debilidades)**
- Incremento del 35 % en los reclamos de usuarios y de vecinos por unidades mal ubicadas o estacionadas.
- 22 % de los viajes iniciados no se concretan por falta de vehículo o batería insuficiente.
- Disponibilidad de flota en zonas críticas por debajo del 60 % en horarios pico (vs. el 85 % exigido).
- Costos logísticos que absorben el 35 % del gasto operativo total (vs. la meta interna de menos del 20 %).

### B.9.4 Amenazas (factores externos negativos)

**Relacionadas al propósito, visión y estrategia**

| ID | Amenaza |
|---|---|
| A1 | Competidor internacional que ya ofrece disponibilidad predictiva con IA al municipio, amenazando directamente la aspiración de E-MOVE de ser la plataforma líder hacia 2028. |
| A2 | Vencimiento de la licencia municipal de operación en 8 meses, condicionada a exigencias (85 % de disponibilidad, reducción de huella, menos denuncias) que el proceso actual no cumple. |
| A3 | Presión regulatoria creciente sobre sostenibilidad y uso del espacio público, que exige capacidades de reporte que el proceso hoy resuelve de forma manual y poco confiable. |
| A4 | Denuncias por unidades que obstruyen veredas. |
| A5 | Cambiar de servicio no cuesta nada con un competidor en la ciudad; un viaje que no se completa puede terminar en un cliente perdido. |

**Relacionadas a grupos de interés**
- Usuarios: pueden migrar al competidor si la experiencia de disponibilidad y confiabilidad no mejora.
- Municipio: puede no renovar la licencia si no se demuestra cumplimiento verificable, afectando la continuidad misma del negocio.
- Vecinos/comunidad: pueden intensificar la presión pública en redes sociales, dañando la reputación de marca.

**Resultados actuales (amenazas)**
- Caída medible de la calificación de la app (de 4,6 a 3,8) y de la retención mensual (de 82 % a 67 %).
- Riesgo explícito y declarado internamente (Directora de Alianzas) de perder la concesión si no se profesionaliza la trazabilidad.
- Cuestionamientos activos en redes sociales por el uso de vehículos a combustión para redistribuir scooters eléctricos.

<a id="b10"></a>
## B.10 CAME — Perfil de la mejora del proceso

### B.10.1 Factores listados en la matriz CAME

Numeración propia de la matriz (es la que usan los cruces de las estrategias).

| Fortalezas | Oportunidades |
|---|---|
| F1. Infraestructura tecnológica base ya integrada (app, pasarela de pagos). | O1. Tendencia hacia modelos predictivos e IA en gestión de flotas. |
| F2. Escala operativa masiva (1.550 unidades y 3 depósitos). | O2. Auge del consumo compartido y conciencia ambiental. |
| F3. Generación de datos de telemetría IoT en tiempo real. | O3. Posibilidad de profesionalizar la trazabilidad ambiental para el municipio. |
| F4. Vínculo institucional vigente con el municipio (conocer las condiciones de renovación). | O4. Municipio, universidades y empresas quieren ordenar el espacio público, lo que abre puertas a definir hubs en zonas críticas. |
| F5. Base de usuarios grande y en crecimiento. | O5. Alianzas con proveedores tecnológicos (IoT/IA) para incorporar analítica predictiva sin desarrollarla desde cero. |
| F6. El usuario hace todo el servicio solo: localiza, desbloquea, usa y paga sin intervención humana. | O6. Empresas que promueven la movilidad sustentable: posibilidad de sumar más convenios corporativos. |
| F7. Flota eléctrica de gran escala que ayuda a reducir la congestión y la contaminación de la ciudad. | |

| Debilidades | Amenazas |
|---|---|
| D1. Logística con camionetas a combustión (contrasentido ambiental). | A1. Nuevo competidor internacional con disponibilidad predictiva (IA). |
| D2. Falta de integración entre sistemas (taller, monitoreo y app). | A2. Vencimiento de licencia municipal en 8 meses (exige 85 % de disponibilidad). |
| D3. Redistribución reactiva, manual y a ciegas. | A3. Presión en redes sociales por el uso ineficiente del espacio público y vehículos a combustión. |
| D4. Unidades descargadas o rotas figuran "disponibles". | A4. Denuncias por obstrucción de veredas. Hay que bajarlas un 50 %. |
| D5. Huella de carbono se reporta mediante Excel sin datos auditables. | A5. Para el usuario cambiar de servicio no es un problema. Un viaje fallido es un cliente perdido. |
| | A6. Atención al usuario poco resolutiva: respuestas automáticas ante viajes cancelados. |
| | A7. Las unidades entran al depósito mezcladas, sin criterio de prioridad, y el mantenimiento se vuelve un caos. |

### B.10.2 Estrategias

| ID | Cuadrante (rótulo del Miro) | Cruce | Estrategia |
|---|---|---|---|
| FO-1 | Ofensiva (E — Explotar) | F1, F3 – O1 | Desarrollar un motor de analítica predictiva mediante IA que utilice los datos de telemetría IoT actuales de la plataforma para anticipar la demanda y optimizar la rentabilidad del servicio. |
| FO-2 | Ofensiva (E — Explotar) | F3, F4 – O3 | "Utilizando la telemetría disponible el CO₂ que evita los viajes de cada usuario y ofrecerlo al municipio como indicador ambiental oficial y verificable" (texto tal como figura; falta el verbo). |
| FA-1 | Defensiva (M — Mantener), "Contrarrestar" | A1, A2 – F2 | Desplegar un plan de saturación logística preventiva en zonas críticas utilizando la capacidad máxima de la flota (1.550 unidades) para asegurar el 85 % de disponibilidad, retener la licencia y bloquear el avance del nuevo competidor. |
| FA-2 | Defensiva (M — Mantener) | F5, F1 – A3, A5 | Lanzar una campaña de transparencia en la app y redes: publicar avances con sustento (CO₂ evitado, km recorridos) y lanzar un programa de referidos para los usuarios. |
| DO-1 | Reorientación (C — Corregir) | D1, D3 – O3 | Reemplazar progresivamente las camionetas a combustión por vehículos eléctricos e implementar un software de ruteo dinámico para eliminar la redistribución a ciegas, logrando la trazabilidad ambiental profesional que exige el municipio. |
| DO-2 | Reorientación (C — Corregir) | D1, D3 – O4 | Convertir los centros en puntos fijos de recarga y redistribución, con cargadores. Las cuadrillas hacen recorridos planificados entre centros en lugar de buscar unidad por unidad, y bajan los km hechos con camionetas. |
| DA-1 | Supervivencia (A — Afrontar) | D2, D4 – A1 | Integrar de forma urgente los sistemas de taller con la aplicación móvil para bloquear automáticamente las unidades averiadas o sin batería, erradicando los viajes fallidos para frenar la fuga de usuarios hacia el competidor. |
| DA-2 | Supervivencia (A — Afrontar) | D3, D1 – A4, A2 | Hacer operativos periódicos para retirar unidades abandonadas en las zonas más denunciadas por los vecinos. Incluir un canal oficial para que los vecinos reporten mediante un QR en cada unidad. |

<a id="b11"></a>
## B.11 Propuesta de mejora y alineación estratégica (SIOFS)

Pregunta guía de la grilla: "¿Qué queremos hacer y a quién beneficia?"

### B.11.1 Estrategia CAME de origen

"Estrategia CAME de tipo DA (Corregir / Afrontar): corregir la gestión logística reactiva y la fragmentación de la información operativa (reportes cada 4 horas, decisiones manuales y sistemas aislados) para afrontar la presión regulatoria, la renovación de la licencia municipal y la entrada de un competidor internacional."

### B.11.2 Propuesta de valor: implementar un Sistema Integrado de Orquestación Inteligente de Flota y Servicio (SIOFS)

Tipo de mejora: Automatizar / Digitalizar / Integrar / Simplificar.

Funciones (los IDs SIOFS-Mxx son etiquetas de ubicación):

| ID | Función |
|---|---|
| SIOFS-M01 | Integrar en una única plataforma la telemetría IoT, ubicación, nivel de batería, estado de mantenimiento/recarga y reclamos de usuarios. |
| SIOFS-M02 | Incorporar analítica predictiva de demanda por zona y franja horaria, considerando variables como clima y agenda urbana, para anticipar faltantes de unidades. |
| SIOFS-M03 / M04 | Generar automáticamente prioridades de redistribución y rutas optimizadas para las cuadrillas, reemplazando decisiones "a ojo", llamadas, radio/WhatsApp y recorridos innecesarios. |
| SIOFS-M05 | Sincronizar taller/recarga con la app: una unidad con batería insuficiente o falla debe pasar automáticamente a estado "no disponible" hasta quedar apta. |
| SIOFS-M07 | Incorporar geofencing y validación del estacionamiento al cierre del viaje para reducir unidades abandonadas u obstrucciones. |
| SIOFS-M10 | Automatizar tableros con disponibilidad, viajes no concretados, kilómetros logísticos, costos y huella de carbono auditable. |

"El cambio principal es pasar de una operación reactiva, manual y fragmentada a una gestión integrada, preventiva y basada en datos en tiempo real."

**Rediseño de actividades y reglas**
- Se rediseña parte de las actividades del proceso: se elimina la evaluación manual de reportes cada 4 horas y el registro de reparaciones en cuaderno/Excel.
- Reglas de negocio: se formalizan condiciones "hoy inexistentes", como el bloqueo de unidades con batería menor al 20 %, la facturación continua si no se estaciona en zona permitida y la priorización automática de redistribución cuando la disponibilidad de una zona cae por debajo del 85 %.

**Intercambio con el municipio (SIOFS-M11 / M12)**
- El SIOFS genera y envía automáticamente, mediante un canal de datos acordado con el municipio, los indicadores que éste exige para la renovación de la licencia:
  - disponibilidad real por zona crítica (universidades, áreas bancarias y de oficinas);
  - huella de carbono por viaje calculada sobre kilómetros logísticos reales;
  - estado de unidades en vía pública para acreditar la reducción de obstrucciones.

**Experiencia del usuario (SIOFS-M05, M02, M09)**
- Al bloquear automáticamente las unidades no aptas y anticipar los faltantes por zona, se ataca la causa raíz del 22 % de viajes no concretados, "que es el principal motivo de las malas calificaciones".
- Acciones directas sobre la experiencia: integrar el sistema de atención con la telemetría en tiempo real para que el soporte resuelva los reclamos con evidencia del estado real del vehículo, en lugar de respuestas automatizadas.

**Clasificación automática del ingreso al depósito (SIOFS-M06)**
- El sistema etiqueta cada unidad retirada según su necesidad real (recarga, reparación o solo redistribución), ordenando el flujo del taller que hoy recibe "todo mezclado" y priorizando las de retorno más rápido a la calle.

### B.11.3 Procesos involucrados

**Directos** (ejecutan actividades nuevas o rediseñadas para que la mejora funcione):

| Proceso | Rol en la mejora |
|---|---|
| Gestión del servicio de movilidad urbana (PROC-06) | Es el proceso rediseñado. Cambian sus actividades (desaparecen la evaluación manual de reportes cada 4 horas y el registro de reparaciones en cuaderno/Excel; se incorporan la validación de aptitud de la unidad y la clasificación al ingreso al depósito), sus participantes (el supervisor de monitoreo deja de asignar rutas a ojo y pasa a gestionar excepciones sobre un tablero predictivo; las cuadrillas reciben rutas optimizadas en lugar de instrucciones por radio o WhatsApp) y sus reglas de negocio (bloqueo bajo el 20 % de batería, validación de zona al cierre, priorización automática bajo el 85 %). |
| Innovación y tecnología (PROC-03) | Responsable de incorporar la analítica predictiva. Hoy esa función está definida pero no ejecutada; con la mejora debe seleccionar el modelo, definir las variables de demanda (hora, clima, agenda urbana) y validar periódicamente su precisión. |
| Gestión de infraestructura IT y ciberseguridad (PROC-10) | Debe construir y sostener la integración entre las plataformas hoy aisladas de monitoreo, taller y reclamos, además del canal de datos con el municipio y la protección de los datos de geolocalización exigida por la Ley 25.326. |
| Gestión de sostenibilidad (PROC-04) | Deja de estimar la huella de carbono en planillas. Su tarea pasa a ser definir el método de cálculo (factor de emisión por kilómetro, criterio de zona crítica) y validar el indicador que genera el sistema. |
| Gestión regulatoria, alianzas y sostenibilidad (PROC-02) | Acuerda ese método con el municipio y pasa a reportar sobre evidencia trazable en lugar de planillas estimadas a mano; insumo central para la renovación de la licencia. |
| Gestión de talento humano (PROC-11) | Capacita a supervisores y cuadrillas en el nuevo modo de trabajo y acompaña el dimensionamiento de turnos necesario para sostener el 85 % de disponibilidad. |

**Indirectos** (no ejecutan la mejora, pero sus insumos o resultados cambian):

| Proceso | Cambio |
|---|---|
| Gestión financiera (PROC-08) | Obtiene el costo logístico real por zona y viaje, insumo necesario para controlar la baja del 35 % al 20 % del gasto operativo. |
| Gestión de comercialización (PROC-05) | Se beneficia de la mejora en disponibilidad, que impacta directamente en retención y calificación, y recibe las calificaciones por viaje para sus campañas de fidelización. |
| Dirección estratégica y expansión (PROC-01) | Recibe información operativa confiable y en tiempo real (viajes no concretados, disponibilidad por zona, reclamos) para decidir sobre crecimiento y asignación de recursos, hoy basada en datos con cuatro horas de latencia. |
| Gestión administrativa (PROC-07) | Cambia su soporte documental: los registros operativos pasan a ser digitales, fechados y auditables. |
| Gestión de compras y abastecimiento (PROC-09) | Abastece licencias, dispositivos y repuestos según la demanda que el sistema anticipa, en lugar de reponer por urgencia. |

**Alcance de la propuesta:** la iniciativa responde a las estrategias **DA y FO** del CAME. Las estrategias **DO** (reemplazo progresivo de camionetas a combustión) y **FA** (plan de saturación preventiva en zonas críticas) se desarrollan como propuestas de valor complementarias "en las filas siguientes" (no incluidas en el material recibido), que suman a Dirección estratégica y expansión y a Gestión de compras y abastecimiento como procesos directos.

### B.11.4 Alineación estratégica

| Eje | Contenido del Miro |
|---|---|
| Disponibilidad | Elevar de < 60 % a ≥ 85 % en zonas críticas dentro de 8 meses. El software ordena la decisión, pero la disponibilidad depende de que el proceso acompañe: la priorización automática de redistribución sirve solo si hay cuadrillas y camionetas asignadas a esas zonas en los horarios pico, y si las unidades rotas vuelven rápido a la calle. Por eso el objetivo exige también dimensionar la capacidad operativa (turnos, cuadrillas y vehículos de reparto por franja horaria) y acortar el tiempo de retorno al servicio tras una reparación, apoyado en la clasificación automática de ingreso al depósito. |
| Calidad del servicio | Reducir los viajes iniciados no concretados de 22 % a < 2 % en 6 meses. |
| Eficiencia | Bajar el peso de la logística del 35 % a < 20 % del gasto operativo en 12 meses. |
| Cliente | Elevar la calificación de la app de 3,8 a > 4,5 y la retención mensual de 67 % a 80 % en 8 meses. |
| Sostenibilidad / regulación | Demostrar una reducción del 25 % de la huella de carbono logística y disminuir 50 % los reclamos vecinales por obstrucción, apoyando la renovación de la licencia municipal en 8 meses. La reducción de huella se produce porque hoy las camionetas recorren kilómetros en vacío buscando unidades a ciegas: con rutas optimizadas y prioridades generadas por el sistema se recorre menos distancia para mover la misma cantidad de vehículos, y menos kilómetros significa menos emisiones. La baja de reclamos vecinales viene de la validación de zona permitida al cierre del viaje, que evita que la unidad quede abandonada en la vereda, y de la detección de unidades inmovilizadas, que permite retirarlas antes de que el vecino denuncie. |

### B.11.5 Cómo se asegura el cumplimiento

| Aspecto | Contenido del Miro |
|---|---|
| Auditabilidad ante el municipio | La diferencia está en el origen del dato. Cada indicador se calcula sobre registros de telemetría y GPS fechados y asociados a un vehículo y un viaje concretos, de modo que el municipio pueda verificar la cifra contra el dato que la respalda. Además se acuerda de antemano cómo se calcula (factor de emisión por kilómetro y criterio de zona crítica), para que el resultado sea siempre el mismo sin importar quién arme el reporte. |
| Calificación de la app | Se trata como resultado, no como objetivo directo. Se monitorea sobre dos indicadores que sí dependen del proceso: el porcentaje de viajes no concretados y el tiempo de resolución de reclamos. También se mide la calificación por zona y por tipo de incidente, para ver si la mejora operativa se refleja en la percepción del usuario y corregir antes de los 8 meses. |
| Reducción de reclamos | Los de usuarios bajan al desaparecer su causa. Los vecinales por obstrucción se atacan con la detección automática de unidades inmovilizadas en vía pública, que dispara el retiro sin esperar la denuncia, y se miden sobre el registro georreferenciado del canal municipal para identificar zonas reincidentes. |

### B.11.6 Stakeholders / expectativas respecto de la propuesta

| Stakeholder | Expectativa |
|---|---|
| Usuarios | Encontrar unidades realmente disponibles, con batería y condiciones técnicas adecuadas; menos cancelaciones y soporte que resuelva. |
| Municipio y comunidad | Cumplimiento verificable del 85 % de disponibilidad, menos obstrucciones en vía pública y métricas ambientales trazables al dato de origen. |
| Operaciones / Logística | Planificación anticipada, rutas claras y menos kilómetros en vacío. |
| Mantenimiento / Recarga | Prioridades y estados digitales sincronizados con la app. |
| Customer Success | Reclamos contextualizados con telemetría en tiempo real. |
| Dirección / Finanzas | Menor costo operativo, KPI confiables y menor riesgo de perder la concesión. |

<a id="b12"></a>
## B.12 Diagrama BPMN del proceso (imagen del Miro)

Transcripción de la imagen. El diagrama no indica si es AS-IS o TO-BE.

**Pool:** "Proceso: Gestionar el servicio de movilidad urbana".

**Carriles:**

| Carril | Nombre en el diagrama |
|---|---|
| L1 | Cliente |
| L2 | Responsable de alquiler automatizado |
| L3 | Colaborador |
| L4 | Supervisor de logística |

**Eventos:**

| ID | Tipo | Nombre | Carril |
|---|---|---|---|
| BPMN-E01 | Inicio | Solicitud de movilidad urbana | L2 |
| BPMN-E02 | Fin | Viaje cancelado (después de "Enviar vehículo a recarga") | L3 |
| BPMN-E03 | Fin | Viaje cancelado (después de "Informar problema y cancelar viaje") | L2 |
| BPMN-E04 | Fin | Unidad disponible para un nuevo uso | L2 |

**Almacenes y objetos de datos:** DS01 Scooters · DS02 Bicicletas · DS03 Baterías · DS04 Medios de pago · DS05 Reportes de daños · DS06 Viajes · DS07 Cuentas corporativas · DS08 Reclamos · DS09 Cobros · DS10 Tareas · DS11 Reparaciones · DO01 Reporte de daño (objeto) · DO02 Reporte de ocupación territorial (objeto).

**Actividades, compuertas y flujo** (tipo según el ícono de la tarea; "lee/escribe" según la dirección de las asociaciones de datos):

| ID | Carril | Tipo | Elemento | Datos | Flujo siguiente |
|---|---|---|---|---|---|
| T01 | L2 | Servicio | Localizar vehículo | Lee DS01, DS02 | → T02 |
| T02 | L2 | Servicio | Verificar si la batería tiene suficiente carga | Lee DS01 | → G01 |
| G01 | L2 | XOR | (batería suficiente) | — | sí → T05; no → T03 |
| T03 | L2 | Servicio | Registrar necesidad de recarga | Escribe DS01, DS02, DS03 | → T04 |
| T04 | L3 | Manual | Enviar vehículo a recarga | — | → E02 |
| T05 | L1 | Manual | Verificar si el vehículo presenta daños visibles | — | → G02 |
| G02 | L1 | XOR | (daños visibles) | — | sí → T06; no → T07 |
| T06 | L1 | Usuario | Registrar reporte de daño | Escribe DO01, DS05 | → T07 |
| T07 | L2 | Servicio | Verificar validez medio de pago | Lee DS04 | → G03 |
| G03 | L2 | XOR | (medio de pago válido; rótulos no visibles en la imagen) | — | → T09 / → T08 |
| T08 | L2 | Servicio | Informar problema y cancelar viaje | Escribe DS06 | → E03 |
| T09 | L2 | Servicio | Desbloquear vehículo y registrar inicio de viaje | Escribe DS06 | → T10 |
| T10 | L2 | Servicio | Monitorear el viaje | Lee/escribe DS06 | → T11 |
| T11 | L1 | Usuario | Registrar finalización de viaje | Escribe DS06 | → T12 |
| T12 | L2 | Servicio | Verificar si está correctamente estacionado | Lee DS06 | → G04 |
| G04 | L2 | XOR | (correctamente estacionado) | — | sí → T14; no → T13 |
| T13 | L2 | Servicio | Informar al cliente y continuar facturando | Escribe DS06 | → T14 |
| T14 | L2 | Servicio | Verificar si es cliente corporativo | Lee DS06, DS07 | → G05 |
| G05 | L2 | XOR | (cliente corporativo) | — | no → T15; sí → T18 |
| T15 | L2 | Servicio | Verificar si existe algún reclamo | Lee DS08 | → G06 |
| G06 | L2 | XOR | (existe reclamo) | — | sí → T16; no → T17 |
| T16 | L2 | Servicio | Dejar cobro pendiente a revisión | Escribe DS09 | → T21 |
| T17 | L2 | Servicio | Realizar y registrar cobro | Escribe DS09 | → T21 |
| T18 | L2 | Servicio | Registrar viaje en facturación mensual | Escribe DS07 | → T19 |
| T19 | L2 | Servicio | Verificar si supera el cupo mensual | Lee DS07 | → G07 |
| G07 | L2 | XOR | (supera el cupo) | — | sí → T20; no → T21 |
| T20 | L2 | Servicio | Facturar excedente a tarifa individual | Escribe DS07 | → T21 |
| T21 | L2 | Servicio | Verificar si requiere recarga | Lee DS01 | → G08 |
| G08 | L2 | XOR | (requiere recarga) | — | sí → T22; no → T25 |
| T22 | L2 | Servicio | Informar necesidad de recarga | Escribe DS10, DS03 | → T23 |
| T23 | L3 | Manual | Recargar batería | — | → T24 |
| T24 | L3 | Usuario | Registrar correcta recarga | Escribe DS10, DS03 | → T25 |
| T25 | L2 | Servicio | Verificar si tiene daños registrados | Lee DS01, DS02 | → G09 |
| G09 | L2 | XOR | (daños registrados) | — | sí → T26; no → T29 |
| T26 | L2 | Servicio | Informar necesidad de reparación | Escribe DS10, DS11 | → T27 |
| T27 | L3 | Manual | Realizar las reparaciones pertinentes | — | → T28 |
| T28 | L3 | Usuario | Registrar la reparación | Escribe DS11, DS10 | → T29 |
| T29 | L2 | Servicio | Generar reportes de ocupación territorial | Lee DS01, DS02; genera DO02 | → T30 |
| T30 | L4 | Usuario | Consultar reporte de ocupación | Lee DO02 | → T31 |
| T31 | L4 | Usuario | Asignar rutas de redistribución | Escribe DS10 | → T32 |
| T32 | L3 | Usuario | Consultar vehículos a redistribuir | Lee DS10 | → T33 |
| T33 | L3 | Manual | Redistribuir vehículo | — | → T34 |
| T34 | L3 | Usuario | Registrar correcta redistribución | Escribe DS10 | → T35 |
| T35 | L2 | Servicio | Registrar vehículo como disponible | Escribe DS01, DS02 | → E04 |


---

# PARTE C — TABLERO MIRO: MATRIZ 4 (Entrega 4)

Fuente: tablero Miro del equipo «GRUPO 5 E-Move - GMP 4K4» (`https://miro.com/app/board/uXjVHxpS5nI=/`), leído con el conector de Miro el 2026-11-20. El texto de las celdas está copiado tal cual; las listas respetan los renglones originales y solo se agregó formato (negritas, numeración, tablas). Todo lo de esta parte es **propuesta del equipo: nada está implementado**.

<a id="c0"></a>
## C.0 Material y estado de revisión

- **Cuadro 1 — Diseño operativo y factibilidad.** Hay dos versiones en el tablero. La vigente se titula «1 DISEÑO OPERATIVO Y FACTIBILIDAD corregido» y está en C.1. La anterior quedó reemplazada: tiene encima una nota «Correcciones resueltas en la tabla de abajo» y 28 comentarios del docente; está en C.6.
- **Cuadro 2 — Resultados de la mejora** (C.2). Tiene al lado una nota «Revisión finalizada». Los 6 comentarios del docente figuran respondidos (C.2.8).
- **Cuadro 3 — Plan de mejora.** Tabla de tareas (C.3) y diagrama de Gantt (C.4). Comentario del docente sobre el Gantt (Germán, 2026-11-18): **«cuando presenten la planificación en la presentación, háganlo de forma resumida»**.
- **Convenciones y glosario de la Matriz 4** (C.5).
- La Etapa 3 del tablero (B.10 y B.11) no cambió: sigue diciendo que DO y FA son «propuestas de valor complementarias». En la Matriz 4 esas propuestas se desarrollan como **PV2** (DO) y **PV3** (FA).

<a id="c1"></a>
## C.1 Cuadro 1 — Diseño operativo y factibilidad (versión corregida, vigente)

Encabezado: «MATRIZ 4 - CUADRO 1: DISEÑO OPERATIVO Y FACTIBILIDAD Proceso: Gestionar el servicio de movilidad urbana (PROC-06)».

Área/dimensión donde impacta la mejora: «proceso operativo CORE (actividades, reglas de negocio y participantes) + tecnología de soporte + modelo de relación institucional con el municipio. Trazabilidad con la Matriz 3 (Etapa 3 M2).»

Columnas: PROPUESTA DE VALOR (Nombre) · QUÉ VAMOS A HACER (Detallado) · RECURSOS CRÍTICOS.

### C.1.1 PV1 — SIOFS

**Propuesta de valor**

PV1 — SIOFS
Sistema Integrado de Orquestación Inteligente de Flota y Servicio
Estrategia CAME de origen: DA-1 + FO-1
(D2, D4 → A1 ; F1, F3 → O1)

PALANCA PRINCIPAL
- Integrar + Automatizar / Digitalizar el núcleo del proceso.

EFECTO DIRECTO EN EL PROCESO
- Elimina la evaluación manual de reportes cada 4 h.
- Elimina el registro de taller en cuaderno y Excel.
- Incorpora la validación automática de aptitud de la unidad.
- Incorpora la clasificación automática al ingreso al depósito.

**Qué vamos a hacer — Pasos de implementación (como Ingenieros de Procesos)**

1. **MODELAR EL PROCESO TO-BE.** Rediseñar el flujo de PROC-06 eliminando las actividades T29-T31 (generar el reporte de ocupación cada 4 h, consultarlo y asignar rutas "a ojo") y reemplazarlas por la priorización automática de redistribución. Documentar el nuevo BPMN.
2. **FORMALIZAR LAS REGLAS DE NEGOCIO.** Convertir en reglas de sistema las condiciones hoy inexistentes: RN-01 (bloqueo con batería < 20 %), RN-03 (facturación continua fuera de zona permitida) y RN-06 (priorización automática cuando la disponibilidad de una zona cae por debajo del 85 %).
3. **DEFINIR EL MODELO DE DATOS ÚNICO.** Establecer el estado maestro del vehículo (ubicación, nivel de batería, estado de mantenimiento/recarga y reclamo asociado), con su diccionario de datos y catálogo de eventos.
4. **INTEGRAR LAS PLATAFORMAS AISLADAS.** Conectar por API el centro de monitoreo digital, el taller/recarga y el sistema de reclamos. Dar de baja el cuaderno de taller y la planilla diaria.
5. **IMPLEMENTAR EL BLOQUEO AUTOMÁTICO.** Toda unidad con batería insuficiente o falla registrada pasa a estado "No disponible" en la app sin intervención humana. Ataca la causa raíz del 22 % de viajes no concretados.
6. **IMPLEMENTAR EL TRIAGE DE DEPÓSITO.** Cada unidad retirada se etiqueta automáticamente como recarga, reparación o sólo redistribución antes de llegar al depósito, priorizando el retorno más rápido a la calle.
7. **INCORPORAR LA ANALÍTICA PREDICTIVA.** Motor de predicción de demanda por zona y franja horaria (hora, clima y agenda urbana) que genera órdenes de redistribución priorizadas.
8. **REDISEÑAR EL ROL DEL SUPERVISOR.** El Supervisor del Centro de Monitoreo deja de asignar rutas "a ojo" y por teléfono y pasa a gestionar excepciones sobre un tablero predictivo. Definir el procedimiento de excepción y escalamiento.
9. **INTEGRAR LA ATENCIÓN AL USUARIO.** Conectar Customer Success con la telemetría en tiempo real para resolver reclamos con evidencia del estado real del vehículo.
10. **CONSTRUIR TABLEROS Y CANAL AL MUNICIPIO.** Disponibilidad por zona crítica, huella de carbono por viaje y estado de unidades en vía pública, enviados de forma automática.
11. **EJECUTAR LA PRUEBA PILOTO.** 1 depósito y 2 zonas críticas (universitaria y bancaria) durante 6 semanas. Auditar contra la línea de base y ajustar parámetros.
12. **ESTANDARIZAR Y CAPACITAR.** Capacitar a supervisores, cuadrillas y técnicos, y documentar el proceso rediseñado en el Manual de Procesos de E-MOVE.

**Recursos críticos**

TECNOLÓGICOS E INFRAESTRUCTURA
- Plataforma de integración (API gateway / bus de eventos) sobre la infraestructura existente.
- Licencia del motor de analítica predictiva (compra o alianza con proveedor IoT/IA — O5).
- Licencias cloud y ampliación de la telemetría IoT.
- App móvil para cuadrillas.
- Herramienta de tableros / BI.
- Canal de datos acordado con el municipio.
- Controles de protección de datos de geolocalización exigidos por la Ley 25.326.

RECURSOS HUMANOS (roles involucrados)
- Ingeniero de Procesos — líder del proyecto.
- Tecnología e IT (PROC-10, 7 personas) — integración y canal de datos.
- Innovación y Tecnología (PROC-03) — modelo predictivo y validación periódica.
- Jefe de Operaciones y Logística (PROC-06, 22 personas).
- Supervisor del Centro de Monitoreo Digital.
- Referente de Taller y Depósito.
- Responsable de Experiencia de Usuario y Customer Success.
- Gestión de Sostenibilidad (PROC-04) — método de cálculo.
- Alianzas y Gestión Regulatoria (PROC-02) — acuerdo con el municipio.
- Talento Humano (PROC-11) — capacitación.

INVERSIÓN
- Presupuesto aprobado por Dirección General para desarrollo, integración, licencias y piloto.
- (*) Contratación del proveedor de analítica predictiva.
- Horas de IT y de consultoría de procesos.

### C.1.2 PV2 — Electrificación y ruteo dinámico

**Propuesta de valor**

PV2 — ELECTRIFICACIÓN Y RUTEO DINÁMICO
Logística de distribución con red de hubs
Estrategia CAME de origen: DO-1 + DO-2
(D1, D3 → O3, O4)

PALANCA PRINCIPAL
- Optimizar / Rediseñar el circuito logístico.
- Reemplazar el activo contaminante.

EFECTO DIRECTO EN EL PROCESO
- Elimina los recorridos a ciegas y los kilómetros en vacío.
- Convierte la recuperación de flota en recorridos planificados entre puntos fijos.
- Da sustento auditable al indicador ambiental que exige el municipio.

**Qué vamos a hacer — Pasos de implementación (como Ingenieros de Procesos)**

1. **MEDIR LA LÍNEA DE BASE AMBIENTAL Y LOGÍSTICA.** Kilómetros recorridos por utilitario, kilómetros en vacío, litros de combustible y toneladas de CO2e por viaje.
2. **ACORDAR EL MÉTODO DE CÁLCULO CON EL MUNICIPIO.** Factor de emisión por kilómetro y por tipo de vehículo, y criterio de zona crítica, para que el resultado sea el mismo sin importar quién arme el reporte.
3. **DISEÑAR LA RED DE HUBS.** Definir junto al municipio, universidades y empresas con convenio los puntos fijos de recarga y redistribución en zonas críticas. Especificar cargadores, anclajes y obra eléctrica.
4. **REDISEÑAR EL CIRCUITO DE REDISTRIBUCIÓN.** Pasar de la búsqueda unidad por unidad a recorridos planificados entre hubs, alimentados por las prioridades que genera el SIOFS.
5. **IMPLEMENTAR EL MÓDULO DE RUTEO DINÁMICO.** Optimización de recorridos integrada al SIOFS y a la app de cuadrilla. Reemplaza las instrucciones por radio y WhatsApp.
6. **DEFINIR EL PLAN DE REEMPLAZO DE LA FLOTA UTILITARIA.** Licitar y adquirir utilitarios eléctricos por tandas, comenzando por las cuadrillas de mayor kilometraje mensual.
7. **DEFINIR EL PROCEDIMIENTO DE CARGA Y EL DIMENSIONAMIENTO.** Carga de los utilitarios eléctricos y asignación de turnos y vehículos por franja horaria.
8. **EJECUTAR EL PILOTO.** 1 hub, 1 utilitario eléctrico y ruteo dinámico. Medir kilómetros por unidad movida y kg de CO2e por viaje contra la línea de base.
9. **DESPLEGAR Y DOCUMENTAR.** Extender el esquema al resto de la ciudad y documentar el procedimiento de cálculo ambiental auditable que se entrega al municipio.

**Recursos críticos**

TECNOLÓGICOS E INFRAESTRUCTURA
- (*) Software de ruteo y optimización de recorridos.
- GPS y telemetría en los utilitarios.
- (*) Cargadores y obra eléctrica en cada hub.
- Anclajes y señalización de los hubs.
- Integración con el SIOFS.

ACTIVOS
- (*) Utilitarios eléctricos (compra o leasing) para reemplazar progresivamente las camionetas a combustión.
- Convenios de uso del espacio público con el municipio, universidades y empresas.

RECURSOS HUMANOS (roles involucrados)
- Dirección estratégica y expansión (PROC-01) — define la prioridad de inversión y los criterios de asignación de recursos para la electrificación y la red de hubs.
- Compras y Abastecimiento (PROC-09) — licitación y adquisición.
- Operaciones y Logística — rediseño de recorridos y turnos.
- Gestión de Sostenibilidad (PROC-04) — factor de emisión y validación del indicador.
- Alianzas y Gestión Regulatoria (PROC-02) — acuerdo con el municipio.
- Gestión financiera (PROC-08) y Dirección General — evaluación y aprobación de la inversión.

INVERSIÓN
- Capital para la tanda inicial de utilitarios eléctricos.
- Infraestructura de hubs (cargadores y obra eléctrica).
- Licencia anual del software de ruteo.

### C.1.3 PV3 — Saturación preventiva y convivencia urbana

**Propuesta de valor**

PV3 — SATURACIÓN PREVENTIVA Y CONVIVENCIA URBANA
Plan de disponibilidad garantizada en zonas críticas
Estrategia CAME de origen: FA-1 + FA-2
(F2, F5, F1 → A1, A2, A3, A5)

PALANCA PRINCIPAL
- Estandarizar y anticipar la reposición de flota.
- Crear un canal de relación con vecinos y usuarios.

EFECTO DIRECTO EN EL PROCESO
- La reposición deja de ser reactiva y pasa a ejecutarse antes del pico.
- Se incorpora la validación de estacionamiento al cierre del viaje.
- Se incorpora el retiro proactivo de unidades inmovilizadas.

**Qué vamos a hacer — Pasos de implementación (como Ingenieros de Procesos)**

1. **DEFINIR EL MAPA DE ZONAS CRÍTICAS Y FRANJAS PICO.** Universidades, área bancaria y de oficinas, a partir de la demanda histórica y del modelo predictivo del SIOFS.
2. **CALCULAR EL STOCK MÍNIMO POR ZONA Y FRANJA.** Unidades necesarias para sostener una disponibilidad igual o mayor al 85 %, cargado como parámetro operativo del sistema (RN-06).
3. **REASIGNAR LA FLOTA DE 1.550 UNIDADES.** Distribuirla por zona según ese cálculo y definir la regla de reposición preventiva: la cuadrilla repone antes del inicio del pico, no después del faltante.
4. **DIMENSIONAR CUADRILLAS, TURNOS Y UTILITARIOS.** Por franja horaria, para sostener el nivel de reposición comprometido.
5. **IMPLEMENTAR LA VALIDACIÓN DE ZONA PERMITIDA AL CIERRE.** Geofencing (RN-03) y detección automática de unidades inmovilizadas en vía pública, que dispara el operativo de retiro sin esperar la denuncia.
6. **HABILITAR EL CANAL VECINAL.** QR en cada unidad para reportar obstrucción, con registro georreferenciado y un acuerdo de nivel de servicio de retiro. Identificar zonas reincidentes.
7. **LANZAR LA CAMPAÑA DE TRANSPARENCIA Y EL PROGRAMA DE REFERIDOS.** Publicar en la app y en redes el CO2 evitado, los kilómetros recorridos y la disponibilidad real por zona, con el dato que lo respalda.
8. **ESTABLECER LA REVISIÓN QUINCENAL.** Desempeño por zona y recalibración de los parámetros de saturación y de los turnos.

**Recursos críticos**

TECNOLÓGICOS E INFRAESTRUCTURA
- Módulo de geofencing y validación de estacionamiento al cierre del viaje.
- Detección automática de unidades inmovilizadas en vía pública.
- Módulo de campaña y de programa de referidos en la app.
- Tablero de disponibilidad por zona y franja horaria.
- Canal de reportes georreferenciado integrado con el canal municipal.

ACTIVOS
- (*) Stickers con QR para las 1.550 unidades de la flota.
- (*) Unidades de refuerzo y repuestos para sostener el stock mínimo en zonas críticas.
- (*) Pauta publicitaria de la campaña de transparencia.

RECURSOS HUMANOS (roles involucrados)
- Dirección estratégica y expansión (PROC-01) — aprueba el refuerzo de flota por zona y los criterios de asignación de recursos entre zonas críticas.
- Operaciones y Logística — cuadrillas, supervisores y refuerzo de turnos.
- Comercial y Alianzas (PROC-05) — campaña de transparencia y programa de referidos.
- Tecnología e IT (PROC-10).
- Customer Success.
- Talento Humano (PROC-11) — dimensionamiento y capacitación de los turnos adicionales.

INVERSIÓN
- Costo de los turnos adicionales en franjas pico.
- Producción de los QR y colocación en cada unidad.
- Pauta de la campaña de transparencia.

<a id="c2"></a>
## C.2 Cuadro 2 — Resultados de la mejora

Encabezado: «2 RESULTADOS DE LA MEJORA. ¿Cómo medimos que la mejora funcionó? Mecanismos para evaluar el desempeño de la mejora una vez implementada.»

Columnas: OBJETIVO DE LA MEJORA (SMART) — ¿Qué impacto específico se busca lograr en el proceso? · INDICADOR/ES — ¿Cómo y con qué fórmula se va a medir el éxito? · Origen o Fuente de los Datos — ¿De qué evento/registro primario surge la información para construir el indicador?

Las filas están en este orden en el tablero: O1, O2, O3, O5, O4, O6, O7. Ojo: acá «O» es **Objetivo**, no Oportunidad (ver C.5). En el tablero, cada celda de la columna de indicadores empieza con un rótulo «Para O1», «Para O2», etc. (en O1: «Para O1 - Ind. 1.1 …»); acá se omite porque el rótulo ya está en el título de cada objetivo.

Índice de objetivos e indicadores (reordenado del cuadro, sin datos nuevos):

| Objetivo | Línea de base → meta | Plazo | Indicadores |
|---|---|---|---|
| O1 Disponibilidad | < 60 % → mínimo 85 % en zonas críticas en franjas pico | 8 meses | 1.1 DZC (resultado) · 1.2 TFA (proceso) · 1.3 TVC (proceso) |
| O2 Calidad del servicio | 22 % → < 2 % de viajes no concretados | 6 meses | 2.1 TVNC (resultado) · 2.2 TBU (proceso) · 2.3 TUNA (proceso, control) |
| O3 Eficiencia | 35 % → < 20 % del gasto operativo | 12 meses | 3.1 PCL (resultado) · 3.2 TKV (proceso) |
| O4 Satisfacción | 3,8 → > 4,5 puntos (sobre 5) | 8 meses | 4.1 CPA (resultado) · 4.2 TMRR (proceso) |
| O5 Fidelización | 67 % → 80 % de retención mensual | 8 meses | 5.1 TRM (resultado) · 5.2 TRVF (proceso) |
| O6 Sostenibilidad | −25 % de huella logística por viaje vs. línea base del mes 1 | 8 meses | 6.1 HCV (resultado) · 6.2 TRDV (proceso) |
| O7 Espacio público | −50 % de reclamos vecinales vs. promedio del trimestre previo | 8 meses | 7.1 VDO (resultado) · 7.2 TCZP (proceso) · 7.3 TMRA (proceso) |

### C.2.1 O1 (Resultado - Disponibilidad)

**Objetivo:** Elevar la disponibilidad de unidades aptas en las zonas críticas (universidades, áreas bancarias y de oficinas) durante las franjas pico, de menos del 60 % a un mínimo del 85 %, en un plazo de 8 meses, antes del vencimiento de la licencia municipal.

**Indicadores**

- **1.1 Disponibilidad en Zonas Críticas (DZC) — Resultado.**
  Fórmula: DZC = (Unidades disponibles en la zona / Unidades requeridas por la zona en la franja) x 100.
  Unidad de medida: porcentaje por zona y por franja horaria.
  Meta: 85 % o más en cada zona crítica.
  Punto crítico: disponibilidad menor al 60 % en horario pico.
  Origen de los datos: las unidades disponibles surgen de la lectura de posición GPS y nivel de batería que cada unidad envía periódicamente por telemetría. La posición indica en qué zona crítica se encuentra, y el estado, según el modelo único de estados, indica si cuenta como "Disponible" (batería del 20 % o más, sin falla ni daño pendiente). Las unidades requeridas por la zona en la franja equivalen a la dotación que fija el mapa operativo a partir del histórico de uso. El cálculo se hace cada 15 minutos en las franjas pico.
  Registro en: plataforma de telemetría IoT (ya existe), consolidada en la plataforma SIOFS (nueva, desarrollo a medida tercerizado).
- **1.2 Tasa de Faltantes Anticipados (TFA) — Proceso.**
  Fórmula: TFA = (Faltantes avisados por el sistema antes de ocurrir / Total de faltantes ocurridos) x 100.
  Unidad de medida: porcentaje mensual.
  Punto crítico: el reporte de ocupación llega cada 4 horas y "la necesidad ya pasó".
  Origen de los datos: los faltantes avisados por el sistema antes de ocurrir surgen de cada aviso que emite el motor predictivo, con zona, franja y hora de emisión. El total de faltantes ocurridos surge de cada caída de la disponibilidad de una zona por debajo del 85 %, que es el mismo evento que dispara la orden de redistribución priorizada. Un faltante cuenta como anticipado si tuvo un aviso previo para esa zona y franja.
  Registro en: motor de analítica predictiva (nuevo, contratado como servicio a un proveedor externo de IoT e IA) y plataforma SIOFS.
- **1.3 Tiempo Medio de Vuelta a la Calle (TVC) — Proceso.**
  Fórmula: TVC = Suma de (Hora de puesta en zona habilitada menos Hora de retiro de la unidad) / Total de unidades retiradas.
  Unidad de medida: horas por unidad, abierto por categoría (recarga, reparación o solo redistribución).
  Punto crítico: el depósito recibe las unidades "todo mezclado" y tardan en volver al servicio.

**Origen o fuente de los datos (columna 3)**
- Para O1 - Ind. 1.1: Lectura de posición GPS y nivel de batería que cada unidad envía periódicamente, cruzada con su estado vigente en el modelo único de estados. Registro en: plataforma de telemetría IoT (ya existe), consolidada en la plataforma SIOFS (nueva, desarrollo a medida tercerizado).
- Para O1 - Ind. 1.2: Aviso de faltante emitido por el motor predictivo para una zona y franja, contrastado con la caída real de disponibilidad de esa zona. Registro en: motor de analítica predictiva (nuevo, contratado como servicio a un proveedor externo de IoT e IA) y tablero de excepciones del supervisor (módulo nuevo del SIOFS).
- Para O1 - Ind. 1.3: Registro de retiro con motivo que hace la cuadrilla al levantar la unidad, y confirmación de puesta en zona al dejarla nuevamente. Registro en: app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran) y terminal de registro del depósito (módulo nuevo del SIOFS, en tablets que se compran).

### C.2.2 O2 (Calidad del servicio)

**Objetivo:** Reducir el porcentaje de viajes iniciados que no se concretan por falta de unidad, batería insuficiente o falla no reportada, del 22 % a menos del 2 %, en un plazo de 6 meses.

**Indicadores**

- **2.1 Tasa de Viajes No Concretados (TVNC) — Resultado.**
  Fórmula: TVNC = (Viajes cancelados por unidad ausente, batería o falla / Total de intentos de inicio de viaje) x 100.
  Unidad de medida: porcentaje mensual, abierto por zona y por motivo.
  Meta: menos del 2 %.
  Punto crítico: el 22 % de los viajes se cancela por batería o falla.
  Origen de los datos: surge del evento de escaneo del código QR y su resultado, que registra si el viaje se inició o se canceló y, en ese caso, el motivo.
  Registro en: app móvil del usuario (ya existe, se modifica).
- **2.2 Tiempo Medio de Bloqueo de Unidades No Aptas (TBU) — Proceso.**
  Fórmula: TBU = Suma de (Hora en que la unidad deja de ofrecerse menos Hora en que se detecta la condición de no apta) / Total de unidades bloqueadas.
  Unidad de medida: minutos por unidad, abierto por tipo de condición.
  Meta: menos de 2 minutos desde la detección.
  Punto crítico: hoy no hay comunicación automática entre el taller y la app.
  Origen de los datos: la hora de detección surge de la lectura de telemetría que cruza por debajo del 20 % de batería, o del registro de la falla por parte del usuario o del técnico. La hora de bloqueo surge del cambio de estado a "No disponible" en el modelo único de estados.
  Registro en: plataforma de telemetría IoT (ya existe), app móvil del usuario y terminal de registro del depósito, consolidados en la plataforma SIOFS.
- **2.3 Tasa de Unidades No Aptas Ofrecidas (TUNA) — Proceso (control).**
  Fórmula: TUNA = (Unidades publicadas como "Disponible" que no cumplían el estándar de aptitud / Total de unidades publicadas como "Disponible") x 100.
  Unidad de medida: porcentaje diario.
  Meta: 0 %. Mide las fallas del bloqueo automático, y cada caso detectado se analiza para corregir su causa.
  Punto crítico: una unidad descargada o con el motor fallando sigue figurando como "Disponible" en la app.
  Origen de los datos: surge de un control automático que compara periódicamente el estado publicado de cada unidad contra su última lectura de telemetría y el registro de fallas abiertas. Detecta tres casos: unidades sin reportar telemetría dentro del plazo definido, unidades liberadas por el circuito de excepción que resultaron no aptas, y unidades habilitadas por el técnico que volvieron a fallar dentro de las 24 horas.
  Registro en: plataforma SIOFS (nueva, desarrollo a medida tercerizado), que cruza los datos de la telemetría IoT y de la terminal de registro del depósito.

**Origen o fuente de los datos (columna 3)**
- Para O2 - Ind. 2.1: Evento de escaneo del código QR y su resultado: viaje iniciado o cancelado, con el motivo de la cancelación. Registro en: app móvil del usuario, sistema ya existente e independiente, que se modifica para registrar el motivo de forma estructurada. El SIOFS consume el evento por integración (API).
- Para O2 - Ind. 2.2: La hora de detección surge de la lectura de telemetría que cruza por debajo del 20 % de batería, o del registro de la falla por parte del usuario o del técnico. La hora de bloqueo surge del cambio de estado a "No disponible" en el modelo único de estados. Registro en: plataforma de telemetría IoT y app móvil del usuario, sistemas ya existentes que el SIOFS consume por integración (API), y terminal de registro del depósito, módulo propio del SIOFS en tablets que se compran. El cambio de estado y el cálculo del tiempo ocurren dentro del SIOFS.
- Para O2 - Ind. 2.3: Control automático que compara periódicamente el estado publicado de cada unidad contra su última lectura de telemetría y el registro de fallas abiertas. Registro en: plataforma SIOFS, que ejecuta el control cruzando los datos que recibe por integración de la telemetría IoT con los que genera su propia terminal de depósito. Reemplaza al cuaderno del taller y al Excel de cierre diario, que se eliminan.

### C.2.3 O3 (Eficiencia)

**Objetivo:** Reducir la participación de los costos logísticos de redistribución en el gasto operativo total, del 35 % a menos del 20 %, en un plazo de 12 meses.

**Indicadores**

- **3.1 Peso del Costo Logístico (PCL) — Resultado.**
  Fórmula: PCL = (Costo de redistribución del mes / Gasto operativo total del mes) x 100.
  Unidad de medida: porcentaje mensual.
  Meta: menos del 20 %.
  Punto crítico: la logística absorbe el 35 % del gasto operativo.
- **3.2 Tasa de Kilómetros en Vacío (TKV) — Proceso.**
  Fórmula: TKV = (Km recorridos sin orden de retiro ni unidades cargadas / Km totales recorridos por los utilitarios) x 100.
  Unidad de medida: porcentaje mensual.
  Punto crítico: las cuadrillas recorren kilómetros "en vacío" con rutas asignadas "a ojo" por radio o WhatsApp.

**Origen o fuente de los datos (columna 3)**
- Para O3 - Ind. 3.1: Asiento contable de cada gasto logístico (combustible, horas de cuadrilla y mantenimiento de utilitarios) imputado al centro de costo de redistribución. Registro en: sistema contable de Administración y Finanzas (ya existe), con un centro de costo nuevo para la redistribución.
- Para O3 - Ind. 3.2: Registro de cada recorrido del utilitario (origen, destino y kilómetros reales) y confirmación de carga y descarga de unidades en cada parada de la hoja de ruta. Registro en: GPS de los utilitarios (nuevo: equipos que se compran, con abono a un servicio de rastreo vehicular) y app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran).

### C.2.4 O5 (Resultado - Fidelización)

**Objetivo:** Aumentar el índice de retención mensual de usuarios del 67 % al 80 %, en un plazo de 8 meses.

**Indicadores**

- **5.1 Tasa de Retención Mensual (TRM) — Resultado.**
  Fórmula: TRM = (Usuarios que viajaron en el mes y también en el mes anterior / Usuarios que viajaron en el mes anterior) x 100.
  Unidad de medida: porcentaje mensual.
  Meta: 80 %.
  Punto crítico: la retención bajó del 82 % al 67 %.
- **5.2 Tasa de Regreso tras Viaje Fallido (TRVF) — Proceso.**
  Fórmula: TRVF = (Usuarios con un viaje no concretado que vuelven a viajar dentro de los 30 días / Usuarios con un viaje no concretado) x 100.
  Unidad de medida: porcentaje mensual.
  Punto crítico: "la gente se frustra, califica mal la app y no vuelve a usar el servicio".

**Origen o fuente de los datos (columna 3)**
- Para O5 - Ind. 5.1: Evento de viaje iniciado, que identifica a cada usuario activo en el mes. Registro en: app móvil del usuario (ya existe, se modifica).
- Para O5 - Ind. 5.2: Evento de escaneo del código QR cancelado por batería o falla, seguido del próximo viaje iniciado por el mismo usuario. Registro en: app móvil del usuario (ya existe, se modifica).

### C.2.5 O4 (Satisfacción)

**Objetivo:** Elevar la calificación promedio de la aplicación de 3,8 a más de 4,5 puntos (sobre 5), en un plazo de 8 meses.

**Indicadores**

- **4.1 Calificación Promedio de la App (CPA) — Resultado.**
  Fórmula: CPA = Suma de las calificaciones de viaje del mes / Total de calificaciones recibidas en el mes.
  Unidad de medida: puntos sobre 5, abierto por zona y por tipo de incidente.
  Meta: más de 4,5 puntos.
  Punto crítico: la calificación cayó de 4,6 a 3,8.
- **4.2 Tiempo Medio de Resolución de Reclamos (TMRR) — Proceso.**
  Fórmula: TMRR = Suma de (Hora de cierre del reclamo menos Hora de apertura) / Total de reclamos cerrados.
  Unidad de medida: horas por reclamo, abierto por tipo y por zona.
  Punto crítico: el soporte no da respuestas resolutivas porque no ve la telemetría del vehículo.

**Origen o fuente de los datos (columna 3)**
- Para O4 - Ind. 4.1: Calificación que el usuario emite al cerrar cada viaje. Registro en: app móvil del usuario (ya existe, se modifica).
- Para O4 - Ind. 4.2: Apertura y cierre de cada caso de reclamo, con su tipo, la zona y la evidencia de telemetría asociada. Registro en: herramienta de gestión de reclamos (nueva: licencia que se compra como servicio en la nube y se integra con la telemetría a través del SIOFS).

### C.2.6 O6 (Resultado - Sostenibilidad)

**Objetivo:** Reducir un 25 % la huella de carbono de la logística de distribución, medida en toneladas de CO2 por viaje, respecto de la línea base calculada en el primer mes con el método acordado con el municipio, en un plazo de 8 meses.

**Indicadores**

- **6.1 Huella de Carbono Logística por Viaje (HCV) — Resultado.**
  Fórmula: HCV = Suma de (Km recorridos por cada utilitario x Factor de emisión por km) / Total de viajes de usuarios completados.
  Unidad de medida: toneladas de CO2 por viaje, mensual.
  Meta: reducción del 25 % respecto de la línea base.
  Punto crítico: camionetas a diésel que contradicen la propuesta "verde".
- **6.2 Tasa de Reportes con Dato Verificable (TRDV) — Proceso.**
  Fórmula: TRDV = (Indicadores enviados al municipio que pueden rastrearse hasta el registro de origen / Total de indicadores enviados) x 100.
  Unidad de medida: porcentaje por reporte.
  Meta: 100 %.
  Punto crítico: la huella se reporta en planillas Excel estimadas a mano.

**Origen o fuente de los datos (columna 3)**
- Para O6 - Ind. 6.1: Registro GPS de cada recorrido de los utilitarios (kilómetros reales) y evento de viaje de usuario finalizado y cobrado. El factor de emisión surge de la ficha de cada utilitario según su motorización. Registro en: GPS de los utilitarios (nuevo: equipos que se compran, con abono a un servicio de rastreo vehicular, que el SIOFS consume por integración), app móvil del usuario y pasarela de pagos (ya existen, se integran por API). El cálculo se hace en el SIOFS.
- Para O6 - Ind. 6.2: Cada envío de indicadores al municipio, con el vínculo de cada cifra a los registros de telemetría y GPS que la originan. Registro en: tablero de indicadores y canal de datos con el municipio, ambos módulos nuevos del SIOFS que desarrolla la escuadra externa, con el formato y la periodicidad acordados previamente con el municipio. Es el mismo canal por el que se reciben las denuncias vecinales georreferenciadas (O7).

### C.2.7 O7 (Resultado - Espacio público)

**Objetivo:** Disminuir un 50 % los reclamos vecinales por obstrucción de la vía pública, respecto del promedio mensual del trimestre previo informado por el municipio, en un plazo de 8 meses.

**Indicadores**

- **7.1 Variación de Denuncias por Obstrucción (VDO) — Resultado.**
  Fórmula: VDO = ((Denuncias del mes menos Promedio mensual de la línea base) / Promedio mensual de la línea base) x 100.
  Unidad de medida: porcentaje mensual, abierto por zona.
  Meta: reducción del 50 % o más.
  Punto crítico: denuncias por scooters abandonados en las veredas.
- **7.2 Tasa de Cierre en Zona Permitida (TCZP) — Proceso.**
  Fórmula: TCZP = (Viajes finalizados dentro de una zona habilitada / Total de viajes finalizados) x 100.
  Unidad de medida: porcentaje mensual.
  Punto crítico: hoy nada impide terminar el viaje y dejar la unidad en cualquier lugar.
- **7.3 Tiempo Medio de Retiro de Unidades Abandonadas (TMRA) — Proceso.**
  Fórmula: TMRA = Suma de (Hora de retiro por la cuadrilla menos Hora en que la unidad se marcó como inmovilizada) / Total de unidades retiradas.
  Unidad de medida: horas por unidad.
  Punto crítico: unidades que quedan en la vía pública hasta que un vecino denuncia.

**Origen o fuente de los datos (columna 3)**
- Para O7 - Ind. 7.1: Cada denuncia vecinal recibida, con su ubicación georreferenciada y su fecha. Registro en: canal de denuncias del municipio (lo administra el municipio; E-MOVE recibe cada denuncia por el canal de datos del SIOFS).
- Para O7 - Ind. 7.2: Posición GPS de la unidad en el evento de cierre de viaje, contrastada con el polígono de zonas habilitadas que provee el municipio. Registro en: módulo de geofencing (módulo nuevo del SIOFS), sobre el mapa de zonas habilitadas que provee el municipio.
- Para O7 - Ind. 7.3: Aviso de unidad inmovilizada (horas sin movimiento según la telemetría) y confirmación de retiro registrada por la cuadrilla. Registro en: plataforma de telemetría IoT (ya existe) y app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran).

### C.2.8 Comentarios del docente sobre el Cuadro 2 (todos respondidos)

| Comentario (Germán, 2026-11-03) | Respuesta (Salvador Matos, 2026-11-06) |
|---|---|
| «de dónde obtienen este dato?» | Resuelto |
| «este dato de dónde se obtiene?» | Resuelto |
| «esto tiene sentido? se van a ofrecer unidades como disponibles con este porcentaje de batería? o con una falla abierta?» | corregido |
| «esto por qué podría suceder?» | Aclarado |
| «este sistema es diferente al SIOFS? requiere integración o cómo lo van a obtener al dato?» | «Sí, son sistemas distintos. App móvil del usuario y plataforma de telemetría IoT: ya existen y son independientes del SIOFS. El dato nace ahí y el SIOFS lo consume por integración (API), en tiempo real. Es justamente una de las cosas que construye la escuadra externa: hoy esas plataformas funcionan aisladas. Además, la app necesita una modificación, porque hoy no registra de forma estructurada el motivo por el que se cancela un intento de viaje; sin eso no se puede abrir el indicador por motivo.…» (el texto está cortado así en el tablero) |
| «este canal de datos hay que desarrollarlo? recuerden contemplarlo en la matriz 1» | «Sí, hay que desarrollarlo, es un módulo nuevo del SIOFS que construye la escuadra externa.» |

<a id="c3"></a>
## C.3 Cuadro 3 — Plan de mejora: planificación de la implementación

Encabezado: «3 PLAN DE MEJORA — Planificación de la implementación (Gantt)».

| ID | Tarea / hito | Fase | Duración (semanas) | Mes (inicio - fin) | Responsable / dependencia |
|---|---|---|---|---|---|
| T1 | Conformar el equipo de proyecto y aprobar el presupuesto de la iniciativa | Fase 0 - Preparación y línea de base | 1 | M1 | Dirección General + Ingeniero de Procesos. Sin dependencias |
| T2 | Modelar el proceso TO-BE de PROC-06 y formalizar las reglas de negocio RN-01, RN-03 y RN-06 | Fase 0 | 2 | M1 | Ingeniero de Procesos + Jefe de Operaciones y Logística. Depende de T1 |
| T3 | Medir la línea de base: TVNC, IDZC, km en vacío, CO2e por viaje e ICL (en paralelo con T2) | Fase 0 | 2 | M1 | Gestión de Sostenibilidad + Gestión financiera + Tecnología e IT. Depende de T1 |
| T4 | Acordar con el municipio el factor de emisión por km y el criterio de zona crítica | Fase 0 | 3 | M1 | Alianzas y Gestión Regulatoria - PROC-02. Depende de T3 |
| C1 (*) | Contratación del proveedor de analítica predictiva IoT/IA y licencias cloud | Fase 0 - Compras | 3 | M1 | Compras y Abastecimiento - PROC-09 + Tecnología e IT. Depende de T1. Habilita T9 |
| HITO 1 | Proceso TO-BE aprobado, línea de base medida y método de cálculo ambiental acordado con el municipio | Fin Fase 0 | - | Fin M1 | Ingeniero de Procesos |
| T5 | Definir el modelo de datos único y el estado maestro del vehículo | Fase 1 - Diseño e integración del SIOFS | 2 | M2 | Tecnología e IT - PROC-10. Depende de T2 |
| T6 | Integrar por API el centro de monitoreo, el taller/recarga y el sistema de reclamos | Fase 1 | 4 | M2 - M3 | Tecnología e IT - PROC-10. Depende de T5 |
| T7 | Implementar el bloqueo automático de unidades no aptas (batería < 20 % o falla registrada) | Fase 1 | 2 | M3 | Tecnología e IT. Depende de T6. Ataca la causa raíz del 22 % |
| T8 | Implementar el módulo de triage de clasificación al ingreso al depósito | Fase 1 | 2 | M3 | Tecnología e IT + Referente de Taller. Depende de T6 |
| T9 | Entrenar y calibrar el motor predictivo de demanda por zona y franja (hora, clima, agenda urbana) | Fase 1 | 6 | M2 - M3 | Innovación y Tecnología - PROC-03 + proveedor. Depende de T5 y C1 |
| T10 | Desarrollar el módulo de ruteo dinámico y la app móvil de cuadrilla | Fase 1 | 4 | M3 | Tecnología e IT + proveedor. Depende de T9 |
| T11 | Integrar el sistema de atención de Customer Success con la telemetría en tiempo real | Fase 1 | 2 | M3 | Tecnología e IT + Customer Success. Depende de T6 |
| T12 | Construir los tableros operativos y el canal automático de reporte al municipio | Fase 1 | 3 | M3 | Tecnología e IT + Gestión de Sostenibilidad. Depende de T6 y T4 |
| C2 (*) | Licencias del motor de ruteo, ampliación de la telemetría IoT y herramienta de tableros/BI | Fase 1 - Compras | 4 | M2 | Compras - PROC-09. Habilita T10 y T12 |
| HITO 2 | SIOFS integrado y probado: bloqueo automático, triage, predicción, ruteo y tableros operativos | Fin Fase 1 | - | Fin M3 | Tecnología e IT |
| T13 | Capacitar al equipo piloto: supervisor de monitoreo, 1 cuadrilla y 1 taller | Fase 2 - Piloto | 1 | M4 | Talento Humano - PROC-11. Depende de T7 a T12 |
| T14 | Habilitar 2 hubs piloto en la zona universitaria y en el área bancaria | Fase 2 | 3 | M4 | Compras + Operaciones y Logística. Depende de T4 |
| T15 | Incorporar el primer utilitario eléctrico y equipar los utilitarios con GPS | Fase 2 | 3 | M4 | Compras - PROC-09. Depende de T1 |
| T16 | Ejecutar el piloto en 1 depósito y 2 zonas críticas | Fase 2 | 4 | M4 | Jefe de Operaciones y Logística. Depende de T13, T14 y T15 |
| T17 | Calcular el stock mínimo por zona y franja y parametrizar la saturación preventiva | Fase 2 | 2 | M4 | Ingeniero de Procesos + Operaciones. Depende de T9 |
| T18 | Auditar los resultados del piloto contra la línea de base y ajustar parámetros | Fase 2 | 1 | Fin M4 | Ingeniero de Procesos. Depende de T16 |
| C3 (*) | Cargadores y obra eléctrica de los 2 hubs piloto, 1 utilitario eléctrico y GPS para utilitarios | Fase 2 - Compras | 4 | M4 | Compras - PROC-09 + Finanzas - PROC-08. Habilita T14 y T15 |
| HITO 3 | Piloto auditado. Decisión GO / NO-GO del despliegue total | Fin Fase 2 | - | Fin M4 | Dirección General + Ingeniero de Procesos |
| T19 | Desplegar el SIOFS en los 3 depósitos y sobre la totalidad de la flota | Fase 3 - Despliegue total | 4 | M5 | Tecnología e IT + Operaciones. Depende de T18 |
| T20 | Capacitar a la totalidad de supervisores, cuadrillas y técnicos de taller | Fase 3 | 3 | M5 | Talento Humano - PROC-11. Depende de T18 |
| T21 | Activar el geofencing de cierre de viaje y el canal vecinal con QR | Fase 3 | 2 | M5 | Tecnología e IT + Alianzas y Gestión Regulatoria. Depende de T19 |
| T22 | Poner en marcha el plan de saturación logística preventiva en todas las zonas críticas | Fase 3 | 4 | M5 - M6 | Operaciones y Logística. Depende de T17 y T19 |
| T23 | Dar de baja el cuaderno de taller, la planilla diaria y el reporte de ocupación cada 4 h | Fase 3 | 1 | M6 | Operaciones + Gestión administrativa - PROC-07. Depende de T19 |
| T24 | Lanzar la campaña de transparencia en la app y en redes, y el programa de referidos | Fase 3 | 3 | M6 | Comercial y Alianzas - PROC-05. Depende de T19 |
| C4 (*) | Stickers con QR para las 1.550 unidades y pauta publicitaria de la campaña | Fase 3 - Compras | 3 | M5 | Compras - PROC-09. Habilita T21 y T24 |
| HITO 4 | Operación 100 % sobre el SIOFS. META DEL MES 6: viajes iniciados no concretados por debajo del 2 % | Fin Fase 3 | - | Fin M6 | Dirección General |
| T25 | Desplegar la red de hubs restantes de recarga y redistribución | Fase 4 - Consolidación ambiental y regulatoria | 8 | M6 - M8 | Operaciones y Logística + Compras. Depende de T14 y T18 |
| T26 | Reemplazo progresivo de utilitarios a combustión por eléctricos - tanda 1 | Fase 4 | 10 | M6 - M8 | Compras - PROC-09 + Gestión financiera - PROC-08. Depende de T18 |
| C5 (*) | Resto de hubs y cargadores, obra eléctrica y tanda de utilitarios eléctricos | Fase 4 - Compras | 10 | M6 - M8 | Compras - PROC-09 + Dirección General. Habilita T25 y T26 |
| T27 | Medir y sostener la disponibilidad en zonas críticas en horario pico por encima del 85 % | Fase 4 | 4 | M7 - M8 | Jefe de Operaciones + Ingeniero de Procesos. Depende de T22 |
| T28 | Presentar al municipio el expediente de renovación de la licencia con evidencia auditable | Fase 4 - CRÍTICA | 2 | M8 | Alianzas y Gestión Regulatoria - PROC-02. Depende de T12, T21 y T27 |
| HITO 5 | METAS DEL MES 8: licencia municipal renovada, disponibilidad >= 85 %, huella de carbono logística -25 %, reclamos vecinales -50 %, calificación de la app > 4,5 y retención 80 % | Fin Fase 4 | - | M8 | Dirección General + Alianzas y Gestión Regulatoria |
| T29 | Monitoreo quincenal de los KPI por zona y recalibración de parámetros y turnos | Fase 5 - Evaluación y estandarización | 16 | M9 - M12 | Ingeniero de Procesos + Operaciones. Depende de T19 |
| T30 | Estandarizar y documentar el proceso en el Manual de Procesos y actualizar el BPMN TO-BE | Fase 5 | 4 | M9 - M10 | Ingeniero de Procesos + Gestión administrativa - PROC-07. Depende de T29 |
| T31 | Evaluación de cierre: ICL, HCLV, calificación de la app y retención contra las metas comprometidas | Fase 5 | 3 | M12 | Dirección General + Finanzas + Sostenibilidad. Depende de T29 |
| HITO 6 | META DEL MES 12: costo logístico por debajo del 20 % del gasto operativo y proceso estandarizado y documentado | Fin Fase 5 | - | Fin M12 | Dirección General |

Fases: Fase 0 Preparación y línea de base (M1) · Fase 1 Diseño e integración del SIOFS (M2–M3) · Fase 2 Piloto (M4) · Fase 3 Despliegue total (M5–M6) · Fase 4 Consolidación ambiental y regulatoria (M6–M8) · Fase 5 Evaluación y estandarización (M9–M12).

<a id="c4"></a>
## C.4 Diagrama de Gantt (M1 a M12)

Grilla del tablero con una fila por tarea, compra o hito y una columna por mes. Los nombres de las tareas son los del Gantt (más cortos que los de la tabla C.3). Referencias del propio Gantt: «██████ Tarea · ◼◼◼◼◼◼ Compra o contratación (*) · ◆ Hito».

Comentario del docente (Germán, 2026-11-18): «cuando presenten la planificación en la presentación, háganlo de forma resumida».

| ID | Tarea / hito (texto del Gantt) | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| T1 | Conformar equipo y aprobar presupuesto | ▇ |  |  |  |  |  |  |  |  |  |  |  |
| T2 | Modelar el proceso TO-BE y formalizar reglas | ▇ |  |  |  |  |  |  |  |  |  |  |  |
| T3 | Medir la línea de base de los KPI | ▇ |  |  |  |  |  |  |  |  |  |  |  |
| T4 | Acordar el método de cálculo ambiental con el municipio | ▇ |  |  |  |  |  |  |  |  |  |  |  |
| C1 (*) | Contratar proveedor de analítica predictiva y licencias cloud | ◼ |  |  |  |  |  |  |  |  |  |  |  |
| HITO 1 | TO-BE aprobado, línea de base medida y método acordado | ◆ |  |  |  |  |  |  |  |  |  |  |  |
| T5 | Definir modelo de datos único y estado maestro del vehículo |  | ▇ |  |  |  |  |  |  |  |  |  |  |
| T6 | Integrar monitoreo + taller + reclamos por API |  | ▇ | ▇ |  |  |  |  |  |  |  |  |  |
| T7 | Bloqueo automático de unidades no aptas |  |  | ▇ |  |  |  |  |  |  |  |  |  |
| T8 | Triage de clasificación al ingreso al depósito |  |  | ▇ |  |  |  |  |  |  |  |  |  |
| T9 | Entrenar y calibrar el motor predictivo de demanda |  | ▇ | ▇ |  |  |  |  |  |  |  |  |  |
| T10 | Módulo de ruteo dinámico y app de cuadrilla |  |  | ▇ |  |  |  |  |  |  |  |  |  |
| T11 | Integrar Customer Success con la telemetría |  |  | ▇ |  |  |  |  |  |  |  |  |  |
| T12 | Tableros y canal automático de reporte al municipio |  |  | ▇ |  |  |  |  |  |  |  |  |  |
| C2 (*) | Licencias de ruteo, telemetría IoT y herramienta de BI |  | ◼ |  |  |  |  |  |  |  |  |  |  |
| HITO 2 | SIOFS integrado y probado |  |  | ◆ |  |  |  |  |  |  |  |  |  |
| T13 | Capacitar al equipo piloto |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| T14 | Habilitar 2 hubs piloto |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| T15 | Primer utilitario eléctrico y GPS en utilitarios |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| T16 | Ejecutar el piloto en 1 depósito y 2 zonas críticas |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| T17 | Calcular stock mínimo por zona y franja |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| T18 | Auditar el piloto contra la línea de base |  |  |  | ▇ |  |  |  |  |  |  |  |  |
| C3 (*) | Cargadores y obra de 2 hubs, 1 utilitario eléctrico, GPS |  |  |  | ◼ |  |  |  |  |  |  |  |  |
| HITO 3 | Piloto auditado. Decisión GO / NO-GO |  |  |  | ◆ |  |  |  |  |  |  |  |  |
| T19 | Desplegar el SIOFS en los 3 depósitos y toda la flota |  |  |  |  | ▇ |  |  |  |  |  |  |  |
| T20 | Capacitar a supervisores, cuadrillas y técnicos |  |  |  |  | ▇ |  |  |  |  |  |  |  |
| T21 | Activar geofencing de cierre y canal vecinal con QR |  |  |  |  | ▇ |  |  |  |  |  |  |  |
| T22 | Poner en marcha la saturación logística preventiva |  |  |  |  | ▇ | ▇ |  |  |  |  |  |  |
| T23 | Dar de baja cuaderno, planilla y reporte cada 4 h |  |  |  |  |  | ▇ |  |  |  |  |  |  |
| T24 | Campaña de transparencia y programa de referidos |  |  |  |  |  | ▇ |  |  |  |  |  |  |
| C4 (*) | Stickers QR para 1.550 unidades y pauta de campaña |  |  |  |  | ◼ |  |  |  |  |  |  |  |
| HITO 4 | Operación 100 % sobre SIOFS. META M6: viajes no concretados < 2 % |  |  |  |  |  | ◆ |  |  |  |  |  |  |
| T25 | Desplegar la red de hubs restantes |  |  |  |  |  | ▇ | ▇ | ▇ |  |  |  |  |
| T26 | Reemplazo de utilitarios a combustión por eléctricos - tanda 1 |  |  |  |  |  | ▇ | ▇ | ▇ |  |  |  |  |
| C5 (*) | Resto de hubs, obra eléctrica y tanda de utilitarios eléctricos |  |  |  |  |  | ◼ | ◼ | ◼ |  |  |  |  |
| T27 | Medir y sostener la disponibilidad >= 85 % en zonas críticas |  |  |  |  |  |  | ▇ | ▇ |  |  |  |  |
| T28 | Presentar el expediente de renovación de la licencia |  |  |  |  |  |  |  | ▇ |  |  |  |  |
| HITO 5 | METAS M8: licencia renovada, 85 % disponibilidad, -25 % CO2e, -50 % reclamos, app > 4,5 |  |  |  |  |  |  |  | ◆ |  |  |  |  |
| T29 | Monitoreo quincenal de KPI y recalibración |  |  |  |  |  |  |  |  | ▇ | ▇ | ▇ | ▇ |
| T30 | Estandarizar en el Manual de Procesos y actualizar el BPMN |  |  |  |  |  |  |  |  | ▇ | ▇ |  |  |
| T31 | Evaluación de cierre contra las metas comprometidas |  |  |  |  |  |  |  |  |  |  |  | ▇ |
| HITO 6 | META M12: costo logístico < 20 % y proceso estandarizado |  |  |  |  |  |  |  |  |  |  |  | ◆ |

Referencias: ▇ tarea · ◼ compra o contratación (*) · ◆ hito.

<a id="c5"></a>
## C.5 Convenciones y glosario de la Matriz 4

| Término | Qué significa y de dónde sale |
|---|---|
| **Códigos de las propuestas** | |
| PV1 / PV2 / PV3 | "Propuesta de Valor" 1, 2 y 3: las tres iniciativas de mejora que desarrolla la Matriz 4. Vienen de la Etapa 3, donde cada una se derivó de una estrategia CAME distinta. |
| SIOFS | Sistema Integrado de Orquestación Inteligente de Flota y Servicio. Es el nombre que el grupo le puso a la PV1. |
| **De dónde salen las letras: FODA → CAME** | |
| F1, F2, F3 ... | Fortalezas numeradas de la matriz FODA del proceso (Etapa 2). F1 = infraestructura tecnológica ya integrada; F3 = la telemetría IoT ya genera datos en tiempo real. |
| D1, D2, D3 ... | Debilidades del FODA. D1 = logística con camionetas a combustión; D2 = falta de integración entre taller, monitoreo y app; D3 = redistribución reactiva y manual; D4 = unidades rotas o descargadas figuran "disponibles". |
| O1, O2, O3 ... | Oportunidades del FODA (factores externos positivos). O1 = tendencia a modelos predictivos con IA; O3 = profesionalizar la trazabilidad ambiental; O4 = el municipio quiere ordenar el espacio público. |
| A1, A2, A3 ... | Amenazas del FODA. A1 = competidor internacional con IA; A2 = vencimiento de la licencia en 8 meses; A5 = cambiar de servicio no le cuesta nada al usuario. |
| ATENCIÓN con O1, O2, O3 | En el FODA y en el CAME, "O" es Oportunidad. En el Cuadro 2 de esta matriz, en cambio, O1/O2/O3 son los Objetivos de la mejora. Son dos numeraciones distintas que usan la misma letra. |
| F1, F3 → O1 | Se lee: "apoyándose en las fortalezas F1 y F3 para aprovechar la oportunidad O1". Ese cruce es lo que origina la estrategia. |
| D2, D4 → A1 | Se lee: "corrigiendo las debilidades D2 y D4 para afrontar la amenaza A1". |
| CAME | Corregir debilidades, Afrontar amenazas, Mantener fortalezas, Explotar oportunidades. Es la matriz de la Etapa 3 que convierte el FODA en estrategias concretas. |
| FO / DO / FA / DA | Los cuatro cuadrantes del CAME. FO = ofensiva (Fortaleza + Oportunidad). DO = reorientación (Debilidad + Oportunidad). FA = defensiva (Fortaleza + Amenaza). DA = supervivencia (Debilidad + Amenaza). FO-1, DA-1, DO-2, etc. son las estrategias numeradas dentro de cada cuadrante. |
| **Reglas y procesos** | |
| RN-01, RN-03, RN-06 ... | "Regla de Negocio". Son las reglas del servicio relevadas en la Etapa 2 (términos y condiciones). RN-01: una unidad con menos del 20 % de batería no puede ofrecerse en alquiler. RN-03: si el usuario no estaciona en zona permitida, el viaje se sigue facturando. RN-06: si la disponibilidad de una zona cae por debajo del 85 %, se prioriza la redistribución hacia esa zona. |
| PROC-01 ... PROC-11 | Los procesos del mapa de procesos de E-MOVE. PROC-06 "Gestionar el servicio de movilidad urbana" es el que elegimos mejorar. PROC-01 dirección estratégica, PROC-02 alianzas y regulatoria, PROC-03 innovación y tecnología, PROC-04 sostenibilidad, PROC-05 comercialización, PROC-07 administración, PROC-08 financiera, PROC-09 compras, PROC-10 IT y ciberseguridad, PROC-11 talento humano. |
| **Del BPMN** | |
| TO-BE | El proceso "como va a quedar" una vez implementada la mejora. "Modelar el TO-BE" = dibujar el BPMN nuevo, con las actividades que se eliminan ya sacadas y las nuevas incorporadas. |
| AS-IS | El proceso tal como funciona hoy, antes de la mejora. Es el BPMN que ya está en el tablero. |
| T09, T11, T29, T30, T31 | Número de actividad dentro del BPMN del proceso. T29 a T31 son las tres actividades que la mejora elimina: generar el reporte de ocupación cada 4 h, consultarlo y asignar las rutas a mano. |
| DS06, DS08 | Almacenes de datos del BPMN. DS06 = Viajes. DS08 = Reclamos. |
| DO02 | Objeto de datos del BPMN: el reporte de ocupación territorial que hoy se emite cada 4 horas. |
| OUT-06 | Salida número 6 del SIPOC del proceso: las calificaciones y comentarios por viaje que se entregan a Gestión de comercialización. |
| SIPOC | Proveedores, Entradas, Proceso, Salidas, Clientes. Herramienta de la Etapa 2 para delimitar el proceso. |
| **Del plan de mejora (Cuadro 3)** | |
| T1, T2, T3 ... | Tarea del plan de implementación, numeradas en orden de ejecución. No confundir con las T del BPMN: acá T es tarea del proyecto, allá es actividad del proceso. |
| C1, C2, C3 ... | Compra o contratación dentro del plan. |
| (*) | Marca de compra o contratación. La consigna pide listar todo lo que hay que comprar o contratar y señalar con asterisco la actividad relacionada. |
| HITO 1 ... HITO 6 | Un hito es un punto de control, no una tarea: no tiene duración ni responsable de ejecución. Es la fecha en la que se verifica que una fase cerró bien y se decide si se avanza. HITO 3, por ejemplo, es la decisión GO / NO-GO del despliegue. |
| GO / NO-GO | Decisión de continuar o frenar el despliegue según los resultados del piloto. |
| M1 ... M12 | Mes 1 a mes 12 del proyecto, contados desde el arranque, no desde enero. |
| Dependencia | Qué tarea tiene que estar terminada para poder empezar ésta. "Depende de T6" significa que no arranca hasta que T6 cierre. |
| **Del Cuadro 2 (resultados)** | |
| O1, O2, O3, O4 | Objetivo de la mejora número 1, 2, 3 y 4 de esa propuesta de valor. |
| SMART | Específico, Medible, Alcanzable, Relevante y con Tiempo. Es el formato en el que la cátedra pide que esté redactado cada objetivo. |
| Indicador de resultado | Mide el impacto final de la mejora (si se logró el objetivo). Ej.: tasa de viajes no concretados. |
| Indicador de proceso | Mide si el proceso nuevo se está ejecutando como fue diseñado, antes de que se vea el resultado. Ej.: porcentaje de unidades no aptas bloqueadas automáticamente. |
| Línea de base | El valor del indicador ANTES de la mejora. Sin línea de base no se puede demostrar el avance. |
| TVNC | Tasa de Viajes No Concretados. |
| IDZC | Índice de Disponibilidad en Zona Crítica. |
| TMLR | Tiempo Medio de Latencia de Redistribución. |
| TMRR | Tiempo Medio de Resolución de Reclamos. |
| HCLV | Huella de Carbono Logística por Viaje. |
| ICL | Índice de Costo Logístico. |
| TKV | Tasa de Kilómetros en Vacío. |
| KPI | Indicador clave de desempeño. |
| CO2e | Dióxido de carbono equivalente: la unidad estándar para medir emisiones. |
| **Términos técnicos que aparecen en los pasos** | |
| Geofencing | Cerco virtual trazado por GPS. Permite detectar automáticamente si el usuario estacionó dentro o fuera de la zona permitida al cerrar el viaje. |
| Triage | Clasificación por prioridad al ingreso. Acá: etiquetar cada unidad que llega al depósito como recarga, reparación o sólo redistribución, antes de que llegue. |
| Hub | Punto fijo en la vía pública, con cargadores y anclajes, donde las cuadrillas dejan y retiran unidades. Reemplaza la búsqueda unidad por unidad. |
| Telemetría IoT | Los datos que cada vehículo envía solo en tiempo real: posición GPS, nivel de batería y estado técnico. |
| API | La vía por la que dos sistemas que hoy están aislados se pasan datos entre sí automáticamente. |
| Km en vacío | Kilómetros que recorre la camioneta sin llevar ninguna unidad a bordo. Es costo y emisiones puros. |
| Estado maestro del vehículo | Un único registro por vehículo que concentra ubicación, batería, estado de mantenimiento y reclamos. Hoy ese dato está partido en tres sistemas. |

<a id="c6"></a>
## C.6 Cuadro 1 — versión anterior (reemplazada por la corregida)

Está en el tablero arriba de una nota «Correcciones resueltas en la tabla de abajo»: la versión vigente es la de C.1. Se transcribe porque tiene detalles que la versión corregida resume (tercerización del desarrollo, asesoría legal y verificador ambiental externos, servidores, suscripciones de clima y agenda urbana).

Encabezado: «1 DISEÑO OPERATIVO Y FACTIBILIDAD. Considerando que la mejora puede alcanzar distintas dimensiones de un negocio: a un proceso, a un producto, el mercado, a cambios en el modelo de negocio (por ej tercerización) en la estrategia, etc, analice el área o dimensión donde impacta la mejora que realizará (se relaciona con lo detallado en la Matriz 3 de la etapa 3)».

**Nota adhesiva junto a «Recursos críticos»:** «Se decide tercerizar el desarrollo de la plataforma, porque las 7 personas de Tecnología e IT están abocadas al mantenimiento del servicio actual y el plazo de 8 meses de la licencia no permite formar un equipo propio. El área conserva la especificación de los requerimientos, el control de su cumplimiento y la aceptación de los entregables.»

En esta versión el cuadro tenía siete filas, que su propio texto llama «agrupaciones»; la primera es el SIOFS:

**1. Implementar un Sistema Integrado de Orquestación Inteligente de Flota y Servicio (SIOFS) — Plataforma única de datos de flota y servicio.**
- Qué vamos a hacer: Definir el modelo único de estado del vehículo, con una lista cerrada de estados y las transiciones válidas entre ellos, de modo que exista una sola definición de "Disponible" para toda la organización. Además, cada dato va a tener un solo dueño, lo que elimina los registros paralelos: se da de baja el cuaderno del taller y la planilla de cierre diario, y se determinan los roles responsables de actualizar la ubicación, la batería y el estado técnico de los vehículos, a los que se suma la incidencia reportada por el usuario, que hoy vive en el sistema de reclamos sin conexión con el estado de la unidad. Definidos esos dueños, se acuerda el protocolo de registro en el punto de ocurrencia, es decir, en qué instante del ciclo cada actor confirma el cambio de estado y con qué evidencia lo respalda, ya sea al retirar la unidad, al ingresarla al depósito, al terminar la recarga o la reparación, o al redistribuirla, reemplazando así la carga diferida al cierre del día. Como la plataforma concentra la ubicación y los recorridos de personas, se define también el tratamiento de datos personales y de geolocalización que exige la Ley N.º 25.326, estableciendo quién accede a cada dato y cuánto tiempo se conserva. Por último, se ejecuta una prueba piloto en un único depósito durante un período acotado para auditar la consistencia entre el estado que informa el sistema y el estado físico real de las unidades, y con ese resultado se documenta el procedimiento de registro único de estado de flota en el Manual de Procesos.
- Recursos críticos: Tecnológicos e infraestructura: plataforma de integración de telemetría, taller y reclamos, con licencias e infraestructura de servidores, y terminales móviles para el registro en campo. La telemetría de las 1.550 unidades ya es un activo disponible. Recursos humanos: Tecnología e IT (7) especifica y controla el cumplimiento; escuadra externa de desarrollo ejecuta la integración. Operaciones (22) como dueño del dato en campo, Administración y Finanzas (6) por la trazabilidad documental, ingeniero de procesos para el modelo de estados y asesoría legal externa por la Ley N.º 25.326, dado que no hay área legal propia. Inversión: licencias e infraestructura de la plataforma, terminales móviles para el registro en campo, honorarios de la escuadra externa por la construcción de la integración, que es el frente de mayor peso del programa, honorarios de la asesoría legal en protección de datos y presupuesto del piloto.

**2. Redistribución predictiva con rutas optimizadas.**
- Qué vamos a hacer: Definir el mapa operativo de la anticipación, segmentando la ciudad en zonas de demanda, identificando las críticas y dividiendo el día en franjas horarias, para que la predicción y la medición del 85 % se hagan sobre la misma unidad geográfica y temporal. Establecer el criterio de anticipación, fijando las variables que estiman el faltante, entre ellas el histórico de uso, la hora, el clima y la agenda urbana, la antelación con la que se emite el aviso, la precisión mínima que habilita movilizar una cuadrilla, la periodicidad con la que se revalida esa precisión y el rol responsable de hacerlo. Decidir si la analítica se desarrolla internamente o se incorpora mediante una alianza con un proveedor de IoT e inteligencia artificial. Formalizar en el reglamento operativo la regla de priorización automática, de modo que al caer una zona por debajo del 85 % se dispare una orden de redistribución priorizada sin intervención del supervisor. Rediseñar el circuito de asignación, reemplazando la evaluación manual de reportes por un tablero en vivo donde el supervisor gestiona excepciones, y entregando a la cuadrilla la hoja de ruta ya ordenada en su dispositivo. Dimensionar la capacidad que sostiene esa priorización, definiendo turnos, cuadrillas y vehículos de reparto por franja horaria, y capacitar a supervisores y cuadrillas en el nuevo modo de trabajo. Ejecutar una prueba piloto en una zona crítica durante un ciclo completo, comparando disponibilidad y kilómetros recorridos contra una zona de control, y documentar el procedimiento en el Manual de Procesos.
- Recursos críticos: Tecnológicos e infraestructura: motor de analítica predictiva y de ruteo contratado como servicio, suscripciones de pronóstico meteorológico y agenda urbana, tablero de excepciones y dispositivos móviles en cuadrillas. Recursos humanos: Tecnología e IT (7) define las variables de demanda y valida periódicamente la precisión del modelo; proveedor externo de IoT e inteligencia artificial aporta el motor. Supervisores del centro de monitoreo, cuadrillas de Operaciones (22), Dirección General (3) para aprobar el dimensionamiento y Recursos Humanos (2) para turnos y capacitación. Inversión: contrato del proveedor de analítica bajo modalidad de servicio, suscripciones de pronóstico meteorológico y agenda urbana, dispositivos móviles para cuadrillas, honorarios de la escuadra externa por el tablero de excepciones y su integración, eventual ampliación de cuadrillas y vehículos según resulte del dimensionamiento, y presupuesto del piloto.

**3. Bloqueo automático de unidades no aptas.**
- Qué vamos a hacer: Definir el estándar de aptitud que debe cumplir un vehículo para ofrecerse en la aplicación, fijando el nivel mínimo de batería, la ausencia de falla mecánica abierta y la ausencia de daño reportado sin resolver. Formalizar en el reglamento operativo la regla de bloqueo, de modo que toda unidad por debajo del 20 % de batería o con una falla registrada deje de ofrecerse automáticamente y quede derivada a recarga o reparación. Rediseñar la habilitación de retorno al servicio, estableciendo que una unidad vuelva al estado disponible únicamente cuando el técnico registre la conformidad del trabajo realizado. Definir el circuito de excepción, determinando qué rol puede desbloquear una unidad fuera del criterio automático, con qué justificación y bajo qué registro, para que un falso positivo de telemetría no inmovilice flota en condiciones.
- Recursos críticos: Tecnológicos e infraestructura: se apoya en activos ya disponibles, la telemetría de batería y la plataforma de la primera agrupación. Solo suma la terminal de registro de conformidad en depósito. Recursos humanos: Tecnología e IT (7) especifica y acepta la regla, que la escuadra implementa sobre la plataforma. Técnicos de Mantenimiento y Recarga dentro de Operaciones (22), jefatura de Operaciones como titular del circuito de excepción y Administración y Finanzas (6) por el reglamento operativo. Inversión: es la de menor inversión en activos, porque no incorpora equipamiento más allá de la terminal de depósito. El costo se concentra en los honorarios de la escuadra por la implementación de la regla y en las horas de especificación y control de IT.

**4. Clasificación de unidades al ingreso del depósito.**
- Qué vamos a hacer: Definir las categorías de ingreso y el criterio objetivo que determina cada una, de modo que toda unidad retirada quede rotulada como recarga, reparación o solo redistribución antes de llegar al depósito. Establecer la regla de priorización de la cola de taller, ordenando la atención según el tiempo estimado de retorno al servicio y la necesidad de la zona de origen, para que salga primero lo que antes vuelve a estar operativo. Es necesario rediseñar la dispocision del deposito y el circuito de recepción del mismo, separando areas por categoria. Fijar el tiempo de retorno al servicio como indicador propio del depósito, definiendo cómo se mide desde el retiro hasta la nueva puesta en zona habilitada y qué valor objetivo debe alcanzar. Capacitar a las cuadrillas en el retiro con registro de motivo y a los técnicos en la atención por cola priorizada.
- Recursos críticos: Tecnológicos e infraestructura: reacondicionamiento de los tres depósitos con áreas señalizadas por categoría, cargadores concentrados y puesto de registro de ingreso. Recursos humanos: es la agrupación con menor intervención externa. Operaciones (22) con jefes de depósito y técnicos, cuadrillas para el registro de motivo en el retiro, Compras y Abastecimiento (3) para señalización y cargadores, Recursos Humanos (2) para la capacitación e ingeniero de procesos para la distribución física. Inversión: obra menor de reacondicionamiento en los tres depósitos, señalización, cargadores y terminales de registro de ingreso. Es la única agrupación sin honorarios de escuadra externa. (En el tablero la línea «Inversión» aparece dos veces; la primera dice: «obra menor en los tres depósitos, señalización, cargadores y terminales».)

**5. Cierre de viaje con validación de zona permitida.**
- Qué vamos a hacer: Acordar con el municipio el polígono georreferenciado de zonas habilitadas de estacionamiento, junto con el procedimiento y la frecuencia con que se actualiza, de modo que la validación opere sobre un límite consensuado entre ambas partes. Formalizar en el reglamento operativo la regla de cierre, estableciendo que el viaje continúa facturándose hasta que la unidad quede en zona permitida, y definir el aviso que recibe el usuario antes de que eso ocurra, para que la regla corrija la conducta y no solo la penalice. Definir el circuito de retiro de unidades inmovilizadas, fijando a partir de cuántas horas sin movimiento en vía pública una unidad se marca para retiro y cómo esa orden se incorpora a la planificación de la cuadrilla. Acordar con el municipio el canal de comunicación y el formato en la que se contaran las denuncias vecinales por obstrucción, nosotros proponemos agruparlas georreferencialmente, estableciendo una base de informacíón para poder atacar y reducir el 50% identificando las zonas reincidentes.
- Recursos críticos: Tecnológicos e infraestructura: módulo de geofencing, capa cartográfica de zonas habilitadas provista por el municipio, detección de unidades inmovilizadas y canal de denuncias georreferenciadas. Recursos humanos: Comercial y Alianzas (5), con la Directora de Alianzas y Gestión Regulatoria al frente, siendo el municipio la contraparte crítica. Tecnología e IT (7) controla el geofencing que ejecuta la escuadra, cuadrillas de Operaciones (22) para el retiro y asesoría legal externa para la cláusula de facturación continuada. Inversión: honorarios de la escuadra por el módulo de geofencing y la notificación al usuario, honorarios de la asesoría legal por la cláusula de facturación continuada, eventual costo de la capa cartográfica y horas de especificación y control de IT.

**6. Indicadores automáticos y reporte auditable al municipio.**
- Qué vamos a hacer: Definir el método de cálculo de cada indicador comprometido, fijando el factor de emisión por kilómetro, el criterio con que se delimita una zona crítica y la fórmula de huella de carbono por viaje, de manera que el resultado sea el mismo sin importar quién arme el reporte. Incorporar al proceso la captura del kilómetro logístico, estableciendo que cada movimiento de cuadrilla registre origen, destino y distancia real recorrida, y abrir ese dato por zona y por viaje para que Gestión Financiera pueda controlar el costo logístico real. Acordar con el municipio el protocolo de reporte, consensuando qué indicadores se envían, con qué periodicidad, en qué formato y bajo qué criterio de verificación, y dejarlo asentado como anexo del trámite de renovación. Establecer la cadena de trazabilidad del dato, definiendo que todo indicador publicado pueda descomponerse hasta los registros de telemetría y GPS fechados y asociados a un vehículo y un viaje concretos.
- Recursos críticos: Tecnológicos e infraestructura: tablero con trazabilidad hasta el dato de origen, canal de datos con el municipio y equipamiento GPS en los utilitarios de redistribución, que hoy no lo tienen. Recursos humanos: Sostenibilidad junto a Comercial y Alianzas (5) para el método de cálculo y el acuerdo con el municipio, Tecnología e IT (7) como contraparte del desarrollo, Administración y Finanzas (6) para el costo logístico por zona y viaje, Dirección General (3) como aval y verificador ambiental externo que valide el método. Inversión: equipamiento GPS para los utilitarios de redistribución, honorarios de la escuadra por los tableros y el canal de datos con el municipio, honorarios del verificador ambiental independiente y horas de IT.

**7. Soporte resolutivo con telemetría en tiempo real.**
- Qué vamos a hacer: Tipificar los motivos de reclamo y asociar a cada uno la evidencia que lo resuelve, determinando qué dato de telemetría permite cerrar el caso sin pedirle información al usuario. Definir los protocolos de resolución en primer contacto, estableciendo para cada tipo qué decisión toma el agente con la evidencia a la vista y qué casos se resuelven de forma automática sin intervención humana. Formalizar en el reglamento operativo la regla de cobro en disputa, dejando el cobro del viaje reclamado pendiente de revisión hasta su resolución y fijando el plazo máximo de esa revisión. Establecer el acuerdo de nivel de servicio, definiendo el tiempo máximo de resolución por tipo de reclamo y midiéndolo por zona y por tipo de incidente, dado que es uno de los dos indicadores sobre los que se monitorea la calificación de la aplicación.
- Recursos críticos: Tecnológicos e infraestructura: integración del sistema de atención con la telemetría sobre la plataforma de la primera agrupación, y herramienta de gestión de casos con medición de tiempos de resolución. Recursos humanos: el Responsable de Experiencia de Usuario y Customer Success como titular de los protocolos y del nivel de servicio, con el equipo de soporte repartido hoy entre Tecnología e IT (7) y Comercial y Alianzas (5). Administración y Finanzas son recursos necesarios por que hay que redefinir los casos de cobro en excepciones. Inversión: Honorarios de la escuadra por la integración del sistema de atención con la telemetría y horas de IT.

**Comentarios del docente sobre esta versión** (Germán, 2026-11-03; sin respuesta en los hilos; la nota del tablero dice «Correcciones resueltas en la tabla de abajo»):
- «plantean que actualmente no hay una lista cerrada de estados?»
- «cómo que tenga un solo dueño a nivel organización, provoca la eliminación de registros paralelos? no entiendo el planteo de causa y efecto que realizan»
- «esta actualización es a través del sistema? el mismo rol va a actualizar todo esto?»
- «no es una actualización automática? la va a realizar un rol de la organización?»
- «y cómo va a ser? alguna propuesta respecto a qué se usará como evidencia?»
- «esto de acordar, se va a registrar en algún lado? va a ser un documento?»
- «esta definición de estados y dueños, se va a impactar en el sistema? hay que hacer cambios o modificaciones en el sistema actual?»
- «y esta plataforma, hay que desarrollarla? realizar cambios? comprarla? no veo nada en el plan de implementación»
- «y esto, cómo lo van a contemplar en el plan? van a realizar alguna compra, licenciamiento?»
- «todo esto que mencionan aquí, no lo veo como actividades en la columna izquierda... todo esto es parte del plan de implementación»
- «no entiendo en detalle qué implica para ustedes, definir este mapa operativo. Qué conlleva, sólo identificar zonas y tiempos? o se implementa de alguna forma?»
- «qué sería la precisión mínima que están refiriendo aquí?»
- «esta orden de redistribución, no existe actualmente... hay que desarrollarla?»
- «una hoja de ruta que va a estar sistematizada?»
- «estas, son para establecer el criterio de anticipación?»
- «necesito que en este punto, sean más de definir ítems, como tareas a realizar. Al estar contado de esta manera, no es fácil interpretar cuáles serán las distintas actividades que conforman el plan de implementación. Pueden definir un nombre de la actividad, y luego explicarla. Les digo esto porque no quiero que saquen información, sólo que la estructuren diferente»
- «este estándar, se va a automatizar?»
- «entonces, esta regla de bloqueo que estará en el reglamento, se va a sistematizar? harán cambios en el sistema?»
- «qué cambios al sistema tienen que hacer?»
- «y esto qué implica? cómo se realizara este rediseño?»
- «este tiempo estimado ya está definido? el sistema soporta esto?»
- «esta clasificación y esta propuesta, implica cambios en los sistemas?»
- «todo esto, implica desarrollo o cambios en los sistemas?»
- «este circuito, va a ser nuevo? implica cambios operativos?»
- «cómo se va a incorporar?»
- «cómo será?»
- «hay que comprarlos? dónde está contemplado?»
- «y esta actividad, dónde esta contemplada en la columna izquierda?»


<a id="c7"></a>
## C.7 Documento consolidado de la Matriz 4 (Markdown del equipo)

Fuente: `referencias/matriz4-documento-consolidado.md` («Rediseño del Proceso CORE `PROC-06` — Gestionar el servicio de movilidad urbana»), recibido el 2026-11-20. Reúne los tres cuadros de la Matriz 4 en un solo documento. Sus secciones 1 y 2 repiten C.1 y C.2 con aclaraciones de redacción: que T29–T31 son actividades «del AS-IS», que O5 en los recursos del PV1 es la «oportunidad O5 del FODA», que la Ley 25.326 es de «protección de datos personales» y que el indicador 1.2 TFA tiene la meta «no explicitada». Lo que agrega y no está en el tablero se copia acá tal cual.

### C.7.1 Encabezado ejecutivo (dos filas)

| Campo | Detalle |
|---|---|
| **Horizonte de implementación** | 12 meses (`M1`–`M12`) |
| **Alcance del documento** | 3 Propuestas de Valor · 29 pasos de implementación · 7 objetivos SMART · 17 indicadores · 31 tareas · 5 compras/contrataciones críticas · 6 hitos de control |

### C.7.2 Vista consolidada por fases

Atención: el documento numera las fases de 1 a 6 y les cambia el nombre; el tablero (C.3) las numera de 0 a 5. Ver C.7.5.

| Fase | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 · Preparación y línea de base | ■ ◆ | | | | | | | | | | | |
| F2 · Construcción del SIOFS | | ■ | ■ ◆ | | | | | | | | | |
| F3 · Piloto y GO / NO-GO | | | | ■ ◆ | | | | | | | | |
| F4 · Despliegue sobre SIOFS | | | | | ■ | ■ ◆ | | | | | | |
| F5 · Hubs, electrificación y licencia | | | | | | ■ | ■ | ■ ◆ | | | | |
| F6 · Estabilización y cierre | | | | | | | | | ■ | ■ | ■ | ■ ◆ |

### C.7.3 Resumen de los 6 hitos de control

| Hito | Momento | Criterio de cumplimiento | Objetivos que se verifican |
|

### C.7.4 Síntesis de trazabilidad (Propuestas de Valor × Objetivos)

**Referencias:** ● impacto directo (la PV ejecuta la palanca que mueve el KPI) · ◐ impacto habilitante o indirecto · — sin impacto directo. Los números indican los KPIs afectados.

| Propuesta de Valor | O1 Disponibilidad | O2 Calidad | O3 Eficiencia | O4 Satisfacción | O5 Fidelización | O6 Sostenibilidad | O7 Espacio público | Tareas y compras del Gantt |
|---|---|---|---|---|---|---|---|---|
| **PV1 — SIOFS** | ● 1.1 · 1.2 · 1.3 | ● 2.1 · 2.2 · 2.3 | ◐ 3.2 | ● 4.1 · 4.2 | ● 5.2 | ◐ 6.2 | ◐ 7.2 | `T2`, `T5`–`T9`, `T11`–`T13`, `T16`, `T18`–`T20`, `T23` · `C1`, `C2` |
| **PV2 — Electrificación y Ruteo Dinámico** | ◐ 1.1 | — | ● 3.1 · 3.2 | — | — | ● 6.1 · 6.2 | — | `T4`, `T10`, `T14`, `T15`, `T25`, `T26` · `C2`, `C3`, `C5` |
| **PV3 — Saturación Preventiva y Convivencia Urbana** | ● 1.1 | ◐ 2.1 | ◐ (tensión) | ◐ 4.1 | ● 5.1 | — | ● 7.1 · 7.2 · 7.3 | `T17`, `T21`, `T22`, `T24`, `T27`, `T29` · `C4` |
| **Transversales** | | | | | | | | `T1`, `T3`, `T28`, `T30`, `T31` |

**Lectura de la matriz:**
- `O1` y `O2` descansan en PV1 (bloqueo automático, predicción y triage), con PV3 como palanca operativa de stock mínimo y reposición antes del pico.
- `O3` y `O6` dependen de PV2. `O3` es el único objetivo a 12 meses, coherente con la tanda de electrificación (`T26`) y la maduración del ruteo dinámico.
- `O7` se apoya casi por completo en PV3 (geofencing, canal vecinal con QR y retiro proactivo), con el canal de datos municipal de PV1 como soporte.
- **Tensión a gestionar:** PV3 suma el costo de turnos adicionales en franjas pico, lo que presiona sobre `O3`. El equilibrio depende de que PV2 reduzca los kilómetros en vacío.

### C.7.5 Diferencias entre el documento y el tablero

El tablero es la versión revisada por el docente (nota «Revisión finalizada» y correcciones resueltas), así que ante una diferencia vale el tablero.

| Tema | Tablero (C.3 y C.4) | Documento (sección 3) |
|---|---|---|
| Numeración y nombre de las fases | Fase 0 Preparación y línea de base · Fase 1 Diseño e integración del SIOFS · Fase 2 Piloto · Fase 3 Despliegue total · Fase 4 Consolidación ambiental y regulatoria · Fase 5 Evaluación y estandarización | FASE 1 Preparación, línea de base y acuerdos · FASE 2 Construcción e integración del SIOFS · FASE 3 Piloto y decisión GO / NO-GO · FASE 4 Despliegue y operación 100 % sobre SIOFS · FASE 5 Escalamiento: red de hubs, electrificación y renovación de licencia · FASE 6 Estabilización, estandarización y cierre |
| Duración de las tareas | En semanas (por ejemplo, T1 = 1, T9 = 6, T26 = 10, T29 = 16) | En meses activos según el Gantt (por ejemplo, T1 = «1 mes», T9 = «2 meses») |
| T21 (geofencing y canal vecinal con QR) | M5 en la tabla y en el Gantt | M6 |
| T30 (Manual de Procesos y BPMN TO-BE) | M9 – M10 en la tabla y en el Gantt | M11 – M12 |
| Texto del HITO 5 | Incluye «retención 80 %» | No la incluye en el texto del hito; sí menciona O5 en el resumen de hitos |

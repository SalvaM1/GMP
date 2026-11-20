# Rediseño del Proceso CORE `PROC-06` — Gestionar el servicio de movilidad urbana

**E-MOVE · Matriz 4: Diseño Operativo y Factibilidad · Resultados de la Mejora · Plan de Implementación**

---

## Encabezado Ejecutivo

| Campo | Detalle |
|---|---|
| **Organización** | E-MOVE |
| **Proceso impactado** | `PROC-06` — Gestionar el servicio de movilidad urbana (proceso CORE) |
| **Área / dimensión donde impacta la mejora** | Proceso operativo CORE (actividades, reglas de negocio y participantes) + tecnología de soporte + modelo de relación institucional con el municipio |
| **Trazabilidad** | Matriz 3 (Etapa 3 M2) → Estrategias CAME → Matriz 4: Cuadro 1 (Diseño operativo y factibilidad), Cuadro 2 (Resultados de la mejora) y Cuadro 3 (Plan de mejora — Gantt) |
| **Horizonte de implementación** | 12 meses (`M1`–`M12`) |
| **Alcance del documento** | 3 Propuestas de Valor · 29 pasos de implementación · 7 objetivos SMART · 17 indicadores · 31 tareas · 5 compras/contrataciones críticas · 6 hitos de control |

### Situación de partida y metas comprometidas

| Objetivo | Dimensión | Línea de base (AS-IS) | Meta (TO-BE) | Plazo |
|---|---|---|---|---|
| `O1` | Resultado — Disponibilidad | < 60 % de unidades aptas en zonas críticas durante franjas pico | ≥ 85 % | 8 meses (antes del vencimiento de la licencia municipal) |
| `O2` | Calidad del servicio | 22 % de viajes iniciados no concretados | < 2 % | 6 meses |
| `O3` | Eficiencia | Costo logístico de redistribución = 35 % del gasto operativo total | < 20 % | 12 meses |
| `O4` | Satisfacción | Calificación de la app: 3,8 / 5 (cayó desde 4,6) | > 4,5 / 5 | 8 meses |
| `O5` | Resultado — Fidelización | Retención mensual: 67 % (bajó desde 82 %) | 80 % | 8 meses |
| `O6` | Resultado — Sostenibilidad | t CO₂ por viaje de la logística de distribución, calculada en el primer mes con el método acordado con el municipio | −25 % | 8 meses |
| `O7` | Resultado — Espacio público | Promedio mensual de reclamos vecinales por obstrucción del trimestre previo (informado por el municipio) | −50 % | 8 meses |

### Convenciones de nomenclatura

- **`PV1`–`PV3`**: Propuestas de Valor del Cuadro 1.
- **Códigos CAME / FODA** (`DA-1`, `FO-1`, `DO-1`, `DO-2`, `FA-1`, `FA-2` y los factores F/O/D/A numerados): provienen de la Matriz 3. En esa notación **`O` = Oportunidad** del FODA (p. ej., `F1, F3 → O1`) y no debe confundirse con los **Objetivos SMART `O1`–`O7`** del Cuadro 2. Tipos de cruce: FO = ofensivas · FA = defensivas · DO = de reorientación · DA = de supervivencia.
- **`RN-01`, `RN-03`, `RN-06`**: reglas de negocio que se formalizan como reglas de sistema.
- **`T29`–`T31` en PV1 (paso 1)**: actividades del BPMN AS-IS de `PROC-06` que se eliminan. **No son** las tareas `T29`–`T31` del Gantt (Cuadro 3).
- **(\*) / `C1`–`C5`**: compras o contrataciones críticas.
- **`PROC-xx`**: procesos del mapa de procesos de E-MOVE.

---

## Sección 1 — Diseño Operativo y Factibilidad (Matriz 4 · Cuadro 1)

Para cada Propuesta de Valor se detalla **qué vamos a hacer** (pasos de implementación desde la Ingeniería de Procesos) y los **recursos críticos** que la hacen factible. Los ítems marcados con (\*) son compras o contrataciones críticas que se reflejan en el Gantt (`C1`–`C5`).

### PV1 — SIOFS: Sistema Integrado de Orquestación Inteligente de Flota y Servicio

> **Estrategia CAME de origen:** `DA-1` + `FO-1` · Cruce FODA: (D2, D4 → A1 ; F1, F3 → O1)
>
> **Palanca principal:** Integrar + Automatizar / Digitalizar el núcleo del proceso.
>
> **Efecto directo en el proceso:**
> - Elimina la evaluación manual de reportes cada 4 h.
> - Elimina el registro de taller en cuaderno y Excel.
> - Incorpora la validación automática de aptitud de la unidad.
> - Incorpora la clasificación automática al ingreso al depósito.

#### Pasos de implementación

1. **MODELAR EL PROCESO TO-BE.** Rediseñar el flujo de `PROC-06` eliminando las actividades `T29`–`T31` del AS-IS (generar el reporte de ocupación cada 4 h, consultarlo y asignar rutas "a ojo") y reemplazarlas por la priorización automática de redistribución. Documentar el nuevo BPMN.
2. **FORMALIZAR LAS REGLAS DE NEGOCIO.** Convertir en reglas de sistema las condiciones hoy inexistentes:
   - `RN-01` — bloqueo con batería < 20 %.
   - `RN-03` — facturación continua fuera de zona permitida.
   - `RN-06` — priorización automática cuando la disponibilidad de una zona cae por debajo del 85 %.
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

#### Recursos críticos

**Tecnológicos e infraestructura**
- Plataforma de integración (API gateway / bus de eventos) sobre la infraestructura existente.
- Licencia del motor de analítica predictiva (compra o alianza con proveedor IoT/IA — oportunidad `O5` del FODA).
- Licencias cloud y ampliación de la telemetría IoT.
- App móvil para cuadrillas.
- Herramienta de tableros / BI.
- Canal de datos acordado con el municipio.
- Controles de protección de datos de geolocalización exigidos por la **Ley 25.326** (Protección de Datos Personales).

**Recursos humanos (roles involucrados)**
- **Ingeniero de Procesos** — líder del proyecto.
- **Tecnología e IT** (`PROC-10`, 7 personas) — integración y canal de datos.
- **Innovación y Tecnología** (`PROC-03`) — modelo predictivo y validación periódica.
- **Jefe de Operaciones y Logística** (`PROC-06`, 22 personas).
- **Supervisor del Centro de Monitoreo Digital.**
- **Referente de Taller y Depósito.**
- **Responsable de Experiencia de Usuario y Customer Success.**
- **Gestión de Sostenibilidad** (`PROC-04`) — método de cálculo.
- **Alianzas y Gestión Regulatoria** (`PROC-02`) — acuerdo con el municipio.
- **Talento Humano** (`PROC-11`) — capacitación.

**Inversión**
- Presupuesto aprobado por Dirección General para desarrollo, integración, licencias y piloto.
- (\*) Contratación del proveedor de analítica predictiva.
- Horas de IT y de consultoría de procesos.

---

### PV2 — Electrificación y Ruteo Dinámico: Logística de distribución con red de hubs

> **Estrategia CAME de origen:** `DO-1` + `DO-2` · Cruce FODA: (D1, D3 → O3, O4)
>
> **Palanca principal:**
> - Optimizar / Rediseñar el circuito logístico.
> - Reemplazar el activo contaminante.
>
> **Efecto directo en el proceso:**
> - Elimina los recorridos a ciegas y los kilómetros en vacío.
> - Convierte la recuperación de flota en recorridos planificados entre puntos fijos.
> - Da sustento auditable al indicador ambiental que exige el municipio.

#### Pasos de implementación

1. **MEDIR LA LÍNEA DE BASE AMBIENTAL Y LOGÍSTICA.** Kilómetros recorridos por utilitario, kilómetros en vacío, litros de combustible y toneladas de CO₂e por viaje.
2. **ACORDAR EL MÉTODO DE CÁLCULO CON EL MUNICIPIO.** Factor de emisión por kilómetro y por tipo de vehículo, y criterio de zona crítica, para que el resultado sea el mismo sin importar quién arme el reporte.
3. **DISEÑAR LA RED DE HUBS.** Definir junto al municipio, universidades y empresas con convenio los puntos fijos de recarga y redistribución en zonas críticas. Especificar cargadores, anclajes y obra eléctrica.
4. **REDISEÑAR EL CIRCUITO DE REDISTRIBUCIÓN.** Pasar de la búsqueda unidad por unidad a recorridos planificados entre hubs, alimentados por las prioridades que genera el SIOFS.
5. **IMPLEMENTAR EL MÓDULO DE RUTEO DINÁMICO.** Optimización de recorridos integrada al SIOFS y a la app de cuadrilla. Reemplaza las instrucciones por radio y WhatsApp.
6. **DEFINIR EL PLAN DE REEMPLAZO DE LA FLOTA UTILITARIA.** Licitar y adquirir utilitarios eléctricos por tandas, comenzando por las cuadrillas de mayor kilometraje mensual.
7. **DEFINIR EL PROCEDIMIENTO DE CARGA Y EL DIMENSIONAMIENTO.** Carga de los utilitarios eléctricos y asignación de turnos y vehículos por franja horaria.
8. **EJECUTAR EL PILOTO.** 1 hub, 1 utilitario eléctrico y ruteo dinámico. Medir kilómetros por unidad movida y kg de CO₂e por viaje contra la línea de base.
9. **DESPLEGAR Y DOCUMENTAR.** Extender el esquema al resto de la ciudad y documentar el procedimiento de cálculo ambiental auditable que se entrega al municipio.

#### Recursos críticos

**Tecnológicos e infraestructura**
- (\*) Software de ruteo y optimización de recorridos.
- GPS y telemetría en los utilitarios.
- (\*) Cargadores y obra eléctrica en cada hub.
- Anclajes y señalización de los hubs.
- Integración con el SIOFS.

**Activos**
- (\*) Utilitarios eléctricos (compra o leasing) para reemplazar progresivamente las camionetas a combustión.
- Convenios de uso del espacio público con el municipio, universidades y empresas.

**Recursos humanos (roles involucrados)**
- **Dirección estratégica y expansión** (`PROC-01`) — define la prioridad de inversión y los criterios de asignación de recursos para la electrificación y la red de hubs.
- **Compras y Abastecimiento** (`PROC-09`) — licitación y adquisición.
- **Operaciones y Logística** — rediseño de recorridos y turnos.
- **Gestión de Sostenibilidad** (`PROC-04`) — factor de emisión y validación del indicador.
- **Alianzas y Gestión Regulatoria** (`PROC-02`) — acuerdo con el municipio.
- **Gestión financiera** (`PROC-08`) **y Dirección General** — evaluación y aprobación de la inversión.

**Inversión**
- Capital para la tanda inicial de utilitarios eléctricos.
- Infraestructura de hubs (cargadores y obra eléctrica).
- Licencia anual del software de ruteo.

---

### PV3 — Saturación Preventiva y Convivencia Urbana: Plan de disponibilidad garantizada en zonas críticas

> **Estrategia CAME de origen:** `FA-1` + `FA-2` · Cruce FODA: (F2, F5, F1 → A1, A2, A3, A5)
>
> **Palanca principal:**
> - Estandarizar y anticipar la reposición de flota.
> - Crear un canal de relación con vecinos y usuarios.
>
> **Efecto directo en el proceso:**
> - La reposición deja de ser reactiva y pasa a ejecutarse antes del pico.
> - Se incorpora la validación de estacionamiento al cierre del viaje.
> - Se incorpora el retiro proactivo de unidades inmovilizadas.

#### Pasos de implementación

1. **DEFINIR EL MAPA DE ZONAS CRÍTICAS Y FRANJAS PICO.** Universidades, área bancaria y de oficinas, a partir de la demanda histórica y del modelo predictivo del SIOFS.
2. **CALCULAR EL STOCK MÍNIMO POR ZONA Y FRANJA.** Unidades necesarias para sostener una disponibilidad igual o mayor al 85 %, cargado como parámetro operativo del sistema (`RN-06`).
3. **REASIGNAR LA FLOTA DE 1.550 UNIDADES.** Distribuirla por zona según ese cálculo y definir la regla de reposición preventiva: la cuadrilla repone antes del inicio del pico, no después del faltante.
4. **DIMENSIONAR CUADRILLAS, TURNOS Y UTILITARIOS.** Por franja horaria, para sostener el nivel de reposición comprometido.
5. **IMPLEMENTAR LA VALIDACIÓN DE ZONA PERMITIDA AL CIERRE.** Geofencing (`RN-03`) y detección automática de unidades inmovilizadas en vía pública, que dispara el operativo de retiro sin esperar la denuncia.
6. **HABILITAR EL CANAL VECINAL.** QR en cada unidad para reportar obstrucción, con registro georreferenciado y un acuerdo de nivel de servicio de retiro. Identificar zonas reincidentes.
7. **LANZAR LA CAMPAÑA DE TRANSPARENCIA Y EL PROGRAMA DE REFERIDOS.** Publicar en la app y en redes el CO₂ evitado, los kilómetros recorridos y la disponibilidad real por zona, con el dato que lo respalda.
8. **ESTABLECER LA REVISIÓN QUINCENAL.** Desempeño por zona y recalibración de los parámetros de saturación y de los turnos.

#### Recursos críticos

**Tecnológicos e infraestructura**
- Módulo de geofencing y validación de estacionamiento al cierre del viaje.
- Detección automática de unidades inmovilizadas en vía pública.
- Módulo de campaña y de programa de referidos en la app.
- Tablero de disponibilidad por zona y franja horaria.
- Canal de reportes georreferenciado integrado con el canal municipal.

**Activos**
- (\*) Stickers con QR para las 1.550 unidades de la flota.
- (\*) Unidades de refuerzo y repuestos para sostener el stock mínimo en zonas críticas.
- (\*) Pauta publicitaria de la campaña de transparencia.

**Recursos humanos (roles involucrados)**
- **Dirección estratégica y expansión** (`PROC-01`) — aprueba el refuerzo de flota por zona y los criterios de asignación de recursos entre zonas críticas.
- **Operaciones y Logística** — cuadrillas, supervisores y refuerzo de turnos.
- **Comercial y Alianzas** (`PROC-05`) — campaña de transparencia y programa de referidos.
- **Tecnología e IT** (`PROC-10`).
- **Customer Success.**
- **Talento Humano** (`PROC-11`) — dimensionamiento y capacitación de los turnos adicionales.

**Inversión**
- Costo de los turnos adicionales en franjas pico.
- Producción de los QR y colocación en cada unidad.
- Pauta de la campaña de transparencia.

---

## Sección 2 — Matriz de Evaluación y Resultados (Objetivos SMART y KPIs · Cuadro 2)

**¿Cómo medimos que la mejora funcionó?** Mecanismos para evaluar el desempeño de la mejora una vez implementada. Para cada objetivo se define el impacto específico buscado en el proceso (SMART), cómo y con qué fórmula se mide el éxito (indicadores) y de qué evento o registro primario surge la información para construir cada indicador.

> **Definición operativa de unidad "Disponible"** (modelo único de estados): batería del 20 % o más, sin falla ni daño pendiente.

### O1 — Resultado · Disponibilidad

> **Objetivo SMART:** Elevar la disponibilidad de unidades aptas en las zonas críticas (universidades, áreas bancarias y de oficinas) durante las franjas pico, de menos del 60 % a un mínimo del 85 %, en un plazo de 8 meses, antes del vencimiento de la licencia municipal.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **1.1 DZC** — Disponibilidad en Zonas Críticas | Resultado | $DZC = \dfrac{\text{Unidades disponibles en la zona}}{\text{Unidades requeridas por la zona en la franja}} \times 100$ <br><br>**Unidad:** % por zona y por franja horaria. | **Meta:** ≥ 85 % en cada zona crítica. <br>**Punto crítico:** disponibilidad < 60 % en horario pico. | **Evento primario:** lectura de posición GPS y nivel de batería que cada unidad envía periódicamente por telemetría, cruzada con su estado vigente en el modelo único de estados. La posición indica en qué zona crítica se encuentra; el estado indica si cuenta como "Disponible". Las unidades requeridas equivalen a la dotación que fija el mapa operativo a partir del histórico de uso. El cálculo se hace cada 15 minutos en las franjas pico. <br>**Registro en:** plataforma de telemetría IoT (ya existe), consolidada en la plataforma SIOFS (nueva, desarrollo a medida tercerizado). |
| **1.2 TFA** — Tasa de Faltantes Anticipados | Proceso | $TFA = \dfrac{\text{Faltantes avisados por el sistema antes de ocurrir}}{\text{Total de faltantes ocurridos}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** *no explicitada.* <br>**Punto crítico:** el reporte de ocupación llega cada 4 horas y "la necesidad ya pasó". | **Evento primario:** cada aviso de faltante que emite el motor predictivo, con zona, franja y hora de emisión (numerador); cada caída de la disponibilidad de una zona por debajo del 85 %, que es el mismo evento que dispara la orden de redistribución priorizada (denominador). Un faltante cuenta como anticipado si tuvo un aviso previo para esa zona y franja. <br>**Registro en:** motor de analítica predictiva (nuevo, contratado como servicio a un proveedor externo de IoT e IA), plataforma SIOFS y tablero de excepciones del supervisor (módulo nuevo del SIOFS). |
| **1.3 TVC** — Tiempo Medio de Vuelta a la Calle | Proceso | $TVC = \dfrac{\sum \left(\text{Hora de puesta en zona habilitada} - \text{Hora de retiro de la unidad}\right)}{\text{Total de unidades retiradas}}$ <br><br>**Unidad:** horas por unidad, abierto por categoría (recarga, reparación o solo redistribución). | **Meta:** *no explicitada.* <br>**Punto crítico:** el depósito recibe las unidades "todo mezclado" y tardan en volver al servicio. | **Evento primario:** registro de retiro con motivo que hace la cuadrilla al levantar la unidad, y confirmación de puesta en zona al dejarla nuevamente. <br>**Registro en:** app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran) y terminal de registro del depósito (módulo nuevo del SIOFS, en tablets que se compran). |

### O2 — Calidad del servicio

> **Objetivo SMART:** Reducir el porcentaje de viajes iniciados que no se concretan por falta de unidad, batería insuficiente o falla no reportada, del 22 % a menos del 2 %, en un plazo de 6 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **2.1 TVNC** — Tasa de Viajes No Concretados | Resultado | $TVNC = \dfrac{\text{Viajes cancelados por unidad ausente, batería o falla}}{\text{Total de intentos de inicio de viaje}} \times 100$ <br><br>**Unidad:** % mensual, abierto por zona y por motivo. | **Meta:** < 2 %. <br>**Punto crítico:** el 22 % de los viajes se cancela por batería o falla. | **Evento primario:** escaneo del código QR y su resultado: viaje iniciado o cancelado y, en ese caso, el motivo de la cancelación. <br>**Registro en:** app móvil del usuario (sistema ya existente e independiente), que se modifica para registrar el motivo de forma estructurada. El SIOFS consume el evento por integración (API). |
| **2.2 TBU** — Tiempo Medio de Bloqueo de Unidades No Aptas | Proceso | $TBU = \dfrac{\sum \left(\text{Hora en que la unidad deja de ofrecerse} - \text{Hora en que se detecta la condición de no apta}\right)}{\text{Total de unidades bloqueadas}}$ <br><br>**Unidad:** minutos por unidad, abierto por tipo de condición. | **Meta:** < 2 minutos desde la detección. <br>**Punto crítico:** hoy no hay comunicación automática entre el taller y la app. | **Evento primario:** la hora de detección surge de la lectura de telemetría que cruza por debajo del 20 % de batería, o del registro de la falla por parte del usuario o del técnico. La hora de bloqueo surge del cambio de estado a "No disponible" en el modelo único de estados. <br>**Registro en:** plataforma de telemetría IoT y app móvil del usuario (sistemas ya existentes que el SIOFS consume por integración API) y terminal de registro del depósito (módulo propio del SIOFS, en tablets que se compran). El cambio de estado y el cálculo del tiempo ocurren dentro del SIOFS. |
| **2.3 TUNA** — Tasa de Unidades No Aptas Ofrecidas | Proceso (control) | $TUNA = \dfrac{\text{Unidades publicadas como Disponible que no cumplían el estándar de aptitud}}{\text{Total de unidades publicadas como Disponible}} \times 100$ <br><br>**Unidad:** % diario. | **Meta:** 0 %. Mide las fallas del bloqueo automático; cada caso detectado se analiza para corregir su causa. <br>**Punto crítico:** una unidad descargada o con el motor fallando sigue figurando como "Disponible" en la app. | **Evento primario:** control automático que compara periódicamente el estado publicado de cada unidad contra su última lectura de telemetría y el registro de fallas abiertas. Detecta tres casos: (a) unidades sin reportar telemetría dentro del plazo definido; (b) unidades liberadas por el circuito de excepción que resultaron no aptas; (c) unidades habilitadas por el técnico que volvieron a fallar dentro de las 24 horas. <br>**Registro en:** plataforma SIOFS (nueva, desarrollo a medida tercerizado), que ejecuta el control cruzando los datos que recibe por integración de la telemetría IoT con los que genera su propia terminal de depósito. Reemplaza al cuaderno del taller y al Excel de cierre diario, que se eliminan. |

### O3 — Eficiencia

> **Objetivo SMART:** Reducir la participación de los costos logísticos de redistribución en el gasto operativo total, del 35 % a menos del 20 %, en un plazo de 12 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **3.1 PCL** — Peso del Costo Logístico | Resultado | $PCL = \dfrac{\text{Costo de redistribución del mes}}{\text{Gasto operativo total del mes}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** < 20 %. <br>**Punto crítico:** la logística absorbe el 35 % del gasto operativo. | **Evento primario:** asiento contable de cada gasto logístico (combustible, horas de cuadrilla y mantenimiento de utilitarios) imputado al centro de costo de redistribución. <br>**Registro en:** sistema contable de Administración y Finanzas (ya existe), con un centro de costo nuevo para la redistribución. |
| **3.2 TKV** — Tasa de Kilómetros en Vacío | Proceso | $TKV = \dfrac{\text{Km recorridos sin orden de retiro ni unidades cargadas}}{\text{Km totales recorridos por los utilitarios}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** *no explicitada.* <br>**Punto crítico:** las cuadrillas recorren kilómetros "en vacío" con rutas asignadas "a ojo" por radio o WhatsApp. | **Evento primario:** registro de cada recorrido del utilitario (origen, destino y kilómetros reales) y confirmación de carga y descarga de unidades en cada parada de la hoja de ruta. <br>**Registro en:** GPS de los utilitarios (nuevo: equipos que se compran, con abono a un servicio de rastreo vehicular) y app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran). |

### O4 — Satisfacción

> **Objetivo SMART:** Elevar la calificación promedio de la aplicación de 3,8 a más de 4,5 puntos (sobre 5), en un plazo de 8 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **4.1 CPA** — Calificación Promedio de la App | Resultado | $CPA = \dfrac{\text{Suma de las calificaciones de viaje del mes}}{\text{Total de calificaciones recibidas en el mes}}$ <br><br>**Unidad:** puntos sobre 5, abierto por zona y por tipo de incidente. | **Meta:** > 4,5 puntos. <br>**Punto crítico:** la calificación cayó de 4,6 a 3,8. | **Evento primario:** calificación que el usuario emite al cerrar cada viaje. <br>**Registro en:** app móvil del usuario (ya existe, se modifica). |
| **4.2 TMRR** — Tiempo Medio de Resolución de Reclamos | Proceso | $TMRR = \dfrac{\sum \left(\text{Hora de cierre del reclamo} - \text{Hora de apertura}\right)}{\text{Total de reclamos cerrados}}$ <br><br>**Unidad:** horas por reclamo, abierto por tipo y por zona. | **Meta:** *no explicitada.* <br>**Punto crítico:** el soporte no da respuestas resolutivas porque no ve la telemetría del vehículo. | **Evento primario:** apertura y cierre de cada caso de reclamo, con su tipo, la zona y la evidencia de telemetría asociada. <br>**Registro en:** herramienta de gestión de reclamos (nueva: licencia que se compra como servicio en la nube y se integra con la telemetría a través del SIOFS). |

### O5 — Resultado · Fidelización

> **Objetivo SMART:** Aumentar el índice de retención mensual de usuarios del 67 % al 80 %, en un plazo de 8 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **5.1 TRM** — Tasa de Retención Mensual | Resultado | $TRM = \dfrac{\text{Usuarios que viajaron en el mes y también en el mes anterior}}{\text{Usuarios que viajaron en el mes anterior}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** 80 %. <br>**Punto crítico:** la retención bajó del 82 % al 67 %. | **Evento primario:** viaje iniciado, que identifica a cada usuario activo en el mes. <br>**Registro en:** app móvil del usuario (ya existe, se modifica). |
| **5.2 TRVF** — Tasa de Regreso tras Viaje Fallido | Proceso | $TRVF = \dfrac{\text{Usuarios con un viaje no concretado que vuelven a viajar dentro de los 30 días}}{\text{Usuarios con un viaje no concretado}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** *no explicitada.* <br>**Punto crítico:** "la gente se frustra, califica mal la app y no vuelve a usar el servicio". | **Evento primario:** escaneo del código QR cancelado por batería o falla, seguido del próximo viaje iniciado por el mismo usuario. <br>**Registro en:** app móvil del usuario (ya existe, se modifica). |

### O6 — Resultado · Sostenibilidad

> **Objetivo SMART:** Reducir un 25 % la huella de carbono de la logística de distribución, medida en toneladas de CO₂ por viaje, respecto de la línea base calculada en el primer mes con el método acordado con el municipio, en un plazo de 8 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **6.1 HCV** — Huella de Carbono Logística por Viaje | Resultado | $HCV = \dfrac{\sum \left(\text{Km recorridos por cada utilitario} \times \text{Factor de emisión por km}\right)}{\text{Total de viajes de usuarios completados}}$ <br><br>**Unidad:** toneladas de CO₂ por viaje, mensual. | **Meta:** reducción del 25 % respecto de la línea base. <br>**Punto crítico:** camionetas a diésel que contradicen la propuesta "verde". | **Evento primario:** registro GPS de cada recorrido de los utilitarios (kilómetros reales) y evento de viaje de usuario finalizado y cobrado. El factor de emisión surge de la ficha de cada utilitario según su motorización. <br>**Registro en:** GPS de los utilitarios (nuevo: equipos que se compran, con abono a un servicio de rastreo vehicular, que el SIOFS consume por integración), app móvil del usuario y pasarela de pagos (ya existen, se integran por API). El cálculo se hace en el SIOFS. |
| **6.2 TRDV** — Tasa de Reportes con Dato Verificable | Proceso | $TRDV = \dfrac{\text{Indicadores enviados al municipio que pueden rastrearse hasta el registro de origen}}{\text{Total de indicadores enviados}} \times 100$ <br><br>**Unidad:** % por reporte. | **Meta:** 100 %. <br>**Punto crítico:** la huella se reporta en planillas Excel estimadas a mano. | **Evento primario:** cada envío de indicadores al municipio, con el vínculo de cada cifra a los registros de telemetría y GPS que la originan. <br>**Registro en:** tablero de indicadores y canal de datos con el municipio, ambos módulos nuevos del SIOFS que desarrolla la escuadra externa, con el formato y la periodicidad acordados previamente con el municipio. Es el mismo canal por el que se reciben las denuncias vecinales georreferenciadas (`O7`). |

### O7 — Resultado · Espacio público

> **Objetivo SMART:** Disminuir un 50 % los reclamos vecinales por obstrucción de la vía pública, respecto del promedio mensual del trimestre previo informado por el municipio, en un plazo de 8 meses.

| Código y Nombre del KPI | Tipo (Resultado/Proceso) | Fórmula | Meta vs. Punto Crítico | Origen y Registro de Datos |
|---|---|---|---|---|
| **7.1 VDO** — Variación de Denuncias por Obstrucción | Resultado | $VDO = \dfrac{\text{Denuncias del mes} - \text{Promedio mensual de la línea base}}{\text{Promedio mensual de la línea base}} \times 100$ <br><br>**Unidad:** % mensual, abierto por zona. | **Meta:** reducción del 50 % o más (VDO ≤ −50 %). <br>**Punto crítico:** denuncias por scooters abandonados en las veredas. | **Evento primario:** cada denuncia vecinal recibida, con su ubicación georreferenciada y su fecha. <br>**Registro en:** canal de denuncias del municipio (lo administra el municipio; E-MOVE recibe cada denuncia por el canal de datos del SIOFS). |
| **7.2 TCZP** — Tasa de Cierre en Zona Permitida | Proceso | $TCZP = \dfrac{\text{Viajes finalizados dentro de una zona habilitada}}{\text{Total de viajes finalizados}} \times 100$ <br><br>**Unidad:** % mensual. | **Meta:** *no explicitada.* <br>**Punto crítico:** hoy nada impide terminar el viaje y dejar la unidad en cualquier lugar. | **Evento primario:** posición GPS de la unidad en el evento de cierre de viaje, contrastada con el polígono de zonas habilitadas que provee el municipio. <br>**Registro en:** módulo de geofencing (módulo nuevo del SIOFS), sobre el mapa de zonas habilitadas que provee el municipio. |
| **7.3 TMRA** — Tiempo Medio de Retiro de Unidades Abandonadas | Proceso | $TMRA = \dfrac{\sum \left(\text{Hora de retiro por la cuadrilla} - \text{Hora en que la unidad se marcó como inmovilizada}\right)}{\text{Total de unidades retiradas}}$ <br><br>**Unidad:** horas por unidad. | **Meta:** *no explicitada.* <br>**Punto crítico:** unidades que quedan en la vía pública hasta que un vecino denuncia. | **Evento primario:** aviso de unidad inmovilizada (horas sin movimiento según la telemetría) y confirmación de retiro registrada por la cuadrilla. <br>**Registro en:** plataforma de telemetría IoT (ya existe) y app de cuadrillas (módulo nuevo del SIOFS, en celulares que se compran). |

---

## Sección 3 — Plan de Implementación y Cronograma (Gantt M1–M12 · Cuadro 3)

**Referencias:** Tarea · Compra o contratación crítica (\*) · ◆ Hito de control. Trimestres: Q1 = `M1`–`M3` · Q2 = `M4`–`M6` · Q3 = `M7`–`M9` · Q4 = `M10`–`M12`.

| ID | Tarea / Hito / Compra | Trimestre / Meses activos | Duración | Tipo |
|---|---|---|---|---|
| **FASE 1** | **Preparación, línea de base y acuerdos** | | | |
| `T1` | Conformar equipo y aprobar presupuesto | Q1 · `M1` | 1 mes | Tarea |
| `T2` | Modelar el proceso TO-BE y formalizar reglas | Q1 · `M1` | 1 mes | Tarea |
| `T3` | Medir la línea de base de los KPI | Q1 · `M1` | 1 mes | Tarea |
| `T4` | Acordar el método de cálculo ambiental con el municipio | Q1 · `M1` | 1 mes | Tarea |
| `C1` | Contratar proveedor de analítica predictiva y licencias cloud | Q1 · `M1` | 1 mes | Compra crítica (\*) |
| **◆ HITO 1** | **TO-BE aprobado, línea de base medida y método acordado** | Q1 · fin de `M1` | — | Hito |
| **FASE 2** | **Construcción e integración del SIOFS** | | | |
| `T5` | Definir modelo de datos único y estado maestro del vehículo | Q1 · `M2` | 1 mes | Tarea |
| `T6` | Integrar monitoreo + taller + reclamos por API | Q1 · `M2`–`M3` | 2 meses | Tarea |
| `T7` | Bloqueo automático de unidades no aptas | Q1 · `M3` | 1 mes | Tarea |
| `T8` | Triage de clasificación al ingreso al depósito | Q1 · `M3` | 1 mes | Tarea |
| `T9` | Entrenar y calibrar el motor predictivo de demanda | Q1 · `M2`–`M3` | 2 meses | Tarea |
| `T10` | Módulo de ruteo dinámico y app de cuadrilla | Q1 · `M3` | 1 mes | Tarea |
| `T11` | Integrar Customer Success con la telemetría | Q1 · `M3` | 1 mes | Tarea |
| `T12` | Tableros y canal automático de reporte al municipio | Q1 · `M3` | 1 mes | Tarea |
| `C2` | Licencias de ruteo, telemetría IoT y herramienta de BI | Q1 · `M2` | 1 mes | Compra crítica (\*) |
| **◆ HITO 2** | **SIOFS integrado y probado** | Q1 · fin de `M3` | — | Hito |
| **FASE 3** | **Piloto y decisión GO / NO-GO** | | | |
| `T13` | Capacitar al equipo piloto | Q2 · `M4` | 1 mes | Tarea |
| `T14` | Habilitar 2 hubs piloto | Q2 · `M4` | 1 mes | Tarea |
| `T15` | Primer utilitario eléctrico y GPS en utilitarios | Q2 · `M4` | 1 mes | Tarea |
| `T16` | Ejecutar el piloto en 1 depósito y 2 zonas críticas | Q2 · `M4` | 1 mes | Tarea |
| `T17` | Calcular stock mínimo por zona y franja | Q2 · `M4` | 1 mes | Tarea |
| `T18` | Auditar el piloto contra la línea de base | Q2 · `M4` | 1 mes | Tarea |
| `C3` | Cargadores y obra de 2 hubs, 1 utilitario eléctrico, GPS | Q2 · `M4` | 1 mes | Compra crítica (\*) |
| **◆ HITO 3** | **Piloto auditado. Decisión GO / NO-GO** | Q2 · fin de `M4` | — | Hito |
| **FASE 4** | **Despliegue y operación 100 % sobre SIOFS** | | | |
| `T19` | Desplegar el SIOFS en los 3 depósitos y toda la flota | Q2 · `M5` | 1 mes | Tarea |
| `T20` | Capacitar a supervisores, cuadrillas y técnicos | Q2 · `M5` | 1 mes | Tarea |
| `T21` | Activar geofencing de cierre y canal vecinal con QR | Q2 · `M6` | 1 mes | Tarea |
| `T22` | Poner en marcha la saturación logística preventiva | Q2 · `M5`–`M6` | 2 meses | Tarea |
| `T23` | Dar de baja cuaderno, planilla y reporte cada 4 h | Q2 · `M6` | 1 mes | Tarea |
| `T24` | Campaña de transparencia y programa de referidos | Q2 · `M6` | 1 mes | Tarea |
| `C4` | Stickers QR para 1.550 unidades y pauta de campaña | Q2 · `M5` | 1 mes | Compra crítica (\*) |
| **◆ HITO 4** | **Operación 100 % sobre SIOFS. META M6: viajes no concretados < 2 %** | Q2 · fin de `M6` | — | Hito |
| **FASE 5** | **Escalamiento: red de hubs, electrificación y renovación de licencia** | | | |
| `T25` | Desplegar la red de hubs restantes | Q2–Q3 · `M6`–`M8` | 3 meses | Tarea |
| `T26` | Reemplazo de utilitarios a combustión por eléctricos — tanda 1 | Q2–Q3 · `M6`–`M8` | 3 meses | Tarea |
| `C5` | Resto de hubs, obra eléctrica y tanda de utilitarios eléctricos | Q2–Q3 · `M6`–`M8` | 3 meses | Compra crítica (\*) |
| `T27` | Medir y sostener la disponibilidad ≥ 85 % en zonas críticas | Q3 · `M7`–`M8` | 2 meses | Tarea |
| `T28` | Presentar el expediente de renovación de la licencia | Q3 · `M8` | 1 mes | Tarea |
| **◆ HITO 5** | **METAS M8: licencia renovada, 85 % disponibilidad, −25 % CO₂e, −50 % reclamos, app > 4,5** | Q3 · fin de `M8` | — | Hito |
| **FASE 6** | **Estabilización, estandarización y cierre** | | | |
| `T29` | Monitoreo quincenal de KPI y recalibración | Q3–Q4 · `M9`–`M12` | 4 meses | Tarea |
| `T30` | Estandarizar en el Manual de Procesos y actualizar el BPMN | Q4 · `M11`–`M12` | 2 meses | Tarea |
| `T31` | Evaluación de cierre contra las metas comprometidas | Q4 · `M12` | 1 mes | Tarea |
| **◆ HITO 6** | **META M12: costo logístico < 20 % y proceso estandarizado** | Q4 · fin de `M12` | — | Hito |

### Vista consolidada por fases

| Fase | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 · Preparación y línea de base | ■ ◆ | | | | | | | | | | | |
| F2 · Construcción del SIOFS | | ■ | ■ ◆ | | | | | | | | | |
| F3 · Piloto y GO / NO-GO | | | | ■ ◆ | | | | | | | | |
| F4 · Despliegue sobre SIOFS | | | | | ■ | ■ ◆ | | | | | | |
| F5 · Hubs, electrificación y licencia | | | | | | ■ | ■ | ■ ◆ | | | | |
| F6 · Estabilización y cierre | | | | | | | | | ■ | ■ | ■ | ■ ◆ |

### Resumen de los 6 hitos de control

| Hito | Momento | Criterio de cumplimiento | Objetivos que se verifican |
|---|---|---|---|
| **◆ HITO 1** | Fin de `M1` | TO-BE aprobado, línea de base medida y método acordado. | Habilita la medición de `O1`–`O7` (línea de base) y el método de cálculo de `O6`. |
| **◆ HITO 2** | Fin de `M3` | SIOFS integrado y probado. | Habilitante técnico de `O1`, `O2` y `O4`. |
| **◆ HITO 3** | Fin de `M4` | Piloto auditado. Decisión GO / NO-GO. | Puerta de decisión para el despliegue a escala. |
| **◆ HITO 4** | Fin de `M6` | Operación 100 % sobre SIOFS. Viajes no concretados < 2 %. | `O2` |
| **◆ HITO 5** | Fin de `M8` | Licencia renovada, 85 % disponibilidad, −25 % CO₂e, −50 % reclamos, app > 4,5. | `O1`, `O4`, `O6`, `O7` (`O5` vence en el mismo plazo de 8 meses). |
| **◆ HITO 6** | Fin de `M12` | Costo logístico < 20 % y proceso estandarizado. | `O3` |

---

## Sección 4 — Síntesis de Trazabilidad (Propuestas de Valor × Objetivos)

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

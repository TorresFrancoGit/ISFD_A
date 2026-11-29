# Plan de Desarrollo: Seguimiento Académico — Profesorado de Educación Secundaria en Biología (Diseño Curricular 2022)

## 1. Objetivo del Proyecto
Crear una aplicación web interactiva para visualizar la totalidad del plan de estudios del **Profesorado de Educación Secundaria en Biología** (Provincia de Buenos Aires — Resolución 3605/22, 4 años, 3.008 hs reloj), gestionar el estado académico de cada unidad curricular y calcular automáticamente la disponibilidad de cursada y exámenes finales según el régimen de correlatividades.

---

## 2. Estados Académicos y Código de Colores

Cada unidad curricular tendrá un estado editable por el usuario y un estado derivado calculado por el motor de correlatividades:

| Estado | Descripción | Color |
| :--- | :--- | :--- |
| **Acreditada** | Materia con final aprobado o promocionada (permite cargar nota final). | **Verde** |
| **Cursada aprobada** | Cursada regularizada, pendiente de examen final. | **Azul celeste** |
| **Sin cursar (Habilitada)** | Aún no cursada, pero cumple todas las correlatividades para cursarse (y para rendir *Final libre* si es Asignatura). | **Rojo** |
| **Bloqueada por correlativas** | No puede cursarse porque falta aprobar la cursada o acreditación de una o más correlativas. | **Naranja** |

> **Regla de Final Libre:** Los formatos **Taller, Seminario, Ateneo y Práctica Docente** no admiten condición de libre, por lo que permanecen en **Rojo** (habilitada para cursar) o **Naranja** (bloqueada). La opción de marcar **"Final libre"** estará habilitada **únicamente en Asignaturas**.

---

## 3. Estructura Curricular y Datos Base (3.008 hs)

La carrera se organiza en **4 años académicos**, **1 unidad curricular optativa** por fuera de año, y **3 Campos de Formación**:
- **CFG:** Campo de la Formación General (704 hs — 23.40%)
- **CFE:** Campo de la Formación Específica (1.664 hs — 55.32%)
- **CPD:** Campo de la Práctica Docente (576 hs — 19.15%)
- **UCO:** Unidad Curricular Optativa (64 hs — 2.13%)

### Resumen de Unidades Curriculares y Correlatividades

#### Primer Año (672 hs) — *Sin correlatividades previas*
| Unidad Curricular | Campo | Régimen | Formato | Carga Horaria |
| :--- | :--- | :--- | :--- | :--- |
| Pedagogía | CFG | Anual | Asignatura | 64 hs |
| Educación y transformaciones sociales contemporáneas | CFG | Anual | Asignatura | 64 hs |
| Educación sexual integral (ESI) | CFG | Cuatrimestral | Taller | 32 hs |
| Cultura digital y educación | CFG | Cuatrimestral | Taller | 32 hs |
| Matemática y Ciencias Naturales I | CFE | Anual | Asignatura | 64 hs |
| Introducción a la Física y elementos de astronomía | CFE | Anual | Asignatura | 96 hs |
| Química y Actividad experimental I | CFE | Anual | Asignatura | 96 hs |
| Introducción a los sistemas biológicos | CFE | Anual | Asignatura | 96 hs |
| Práctica Docente I | CPD | Anual | Taller + Terreno | 128 hs |

#### Segundo Año (736 hs)
| Unidad Curricular | Campo | Régimen | Formato | Hs | Req. Cursada Aprobada | Req. Acreditada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Didáctica y currículum | CFG | Anual | Asignatura | 64 | Pedagogía | — |
| Psicología del aprendizaje | CFG | Anual | Asignatura | 64 | — | — |
| Análisis de las instituciones educativas | CFG | Cuat. | Asignatura | 32 | — | — |
| Pensamiento político pedagógico latinoamericano | CFG | Anual | Asignatura | 64 | Pedagogía | — |
| Fisicoquímica de sistemas biológicos | CFE | Anual | Asignatura | 96 | Intro. a la Física y elem. de astronomía; Química y Act. exp. I | — |
| Introducción a la biología celular y molecular | CFE | Anual | Asignatura | 64 | Intro. a los sistemas biológicos | — |
| Fundamentos de evolución y biodiversidad | CFE | Anual | Asignatura | 96 | Intro. a los sistemas biológicos | — |
| Didáctica de las Ciencias Naturales | CFE | Anual | Asignatura | 64 | **Una opción entre:** Intro. a los sistemas biológicos / Química y Act. exp. I / Intro. a la Física y elem. de astronomía | — |
| Ciencias de la Tierra | CFE | Cuat. | Taller | 32 | Intro. a los sistemas biológicos; Química y Act. exp. I | — |
| Educación Ambiental | CFE | Cuat. | Taller | 32 | Intro. a los sistemas biológicos | — |
| Práctica Docente II | CPD | Anual | Taller + Terreno | 128 | — | Práctica Docente I; Educ. y transf. soc. contemp.; Intro. a los sistemas biológicos |

#### Tercer Año (768 hs)
| Unidad Curricular | Campo | Régimen | Formato | Hs | Req. Cursada Aprobada | Req. Acreditada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Política educativa argentina | CFG | Anual | Asignatura | 64 | Pensamiento político pedagógico latinoamericano | — |
| Problemas filosóficos de la educación | CFG | Anual | Asignatura | 64 | — | — |
| Trayectorias educativas de jóvenes y adultos | CFG | Cuat. | Asignatura | 32 | ESI; Cultura digital y educación | — |
| Química Biológica | CFE | Anual | Taller | 64 | Fisicoquímica de sist. biológicos; Intro. a la biología celular y molecular | — |
| Biología de Plantas y Algas | CFE | Anual | Asignatura | 64 | Fund. de evolución y biodiversidad; Química y Act. exp. I | — |
| Biología de los Animales | CFE | Anual | Asignatura | 96 | Fund. de evolución y biodiversidad; Química y Act. exp. I | — |
| Biología humana y Salud | CFE | Anual | Asignatura | 96 | Fisicoquímica de sist. biológicos; Intro. a la biología celular y molecular; ESI | — |
| Biología celular | CFE | Cuat. | Asignatura | 32 | Fisicoquímica de sist. biológicos; Intro. a la biología celular y molecular | — |
| Didáctica de la Biología | CFE | Anual | Asignatura | 64 | Didáctica de las Cs. Naturales + (**Una opción entre:** Fund. de evolución y biodiversidad / Intro. a la biología celular y molecular) | — |
| Biología de microorganismos y hongos | CFE | Cuat. | Asignatura | 32 | Fisicoquímica de sist. biológicos; Intro. a la biología celular y molecular | — |
| Práctica Docente III | CPD | Anual | Taller + Terreno | 160 | **Todas las de 1° Año** + (**Una opción entre:** Intro. a la biología celular y molecular / Fund. de evolución y biodiversidad) | Práctica Docente II; Didáctica de las Cs. Naturales; Didáctica y currículum |

#### Cuarto Año (768 hs)
| Unidad Curricular | Campo | Régimen | Formato | Hs | Req. Cursada Aprobada | Req. Acreditada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Reflexión filosófico-política de la práctica docente | CFG | Anual | Taller | 64 | Problemas filosóficos de la educación | Práctica Docente III |
| Derechos, interculturalidad y ciudadanía | CFG | Cuat. | Seminario | 32 | Educación y transformaciones sociales contemporáneas | — |
| Espacio de Opción Institucional (EOI — CFG) | CFG | Cuat. | Taller | 32 | — | — |
| Historia y epistemología de la Biología | CFE | Anual | Asignatura | 64 | ESI; Fund. de evolución y biodiversidad | — |
| Evolución | CFE | Anual | Asignatura | 64 | Fund. de evolución y biodiversidad; Ciencias de la Tierra; Biología celular | — |
| Genética | CFE | Anual | Asignatura | 96 | Fund. de evolución y biodiversidad; Biología celular; Química Biológica | — |
| Ecología | CFE | Anual | Asignatura | 96 | Ciencias de la Tierra; Fund. de evolución y biodiversidad | — |
| Didáctica de la Biología e investigación educativa | CFE | Anual | Ateneo | 64 | Didáctica de la Biología | Práctica Docente III |
| Educación y salud | CFE | Cuat. | Taller | 32 | Biología humana y Salud; Trayectorias educativas de jóvenes y adultos | — |
| Problemáticas socio-ambientales | CFE | Cuat. | Seminario | 32 | Didáctica de las Cs. Naturales; Ciencias de la Tierra; Educación Ambiental | — |
| Espacio de Opción Institucional (EOI — CFE) | CFE | Cuat. | A definir | 32 | — | — |
| Práctica Docente IV | CPD | Anual | Taller + Terreno | 160 | **Todas las de 2° Año** | Práctica Docente III; Trayectorias educ. de jóvenes y adultos; Didáctica de la Biología |

#### Unidad Curricular por Fuera de Año (64 hs)
| Unidad Curricular | Campo | Régimen | Formato | Hs | Req. Cursada Aprobada | Req. Acreditada |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Unidad Curricular Optativa (UCO) | UCO | Anual | Taller | 64 | **Todas las de 1° y 2° Año** | — |

---

## 4. Funcionalidades Planeadas de la App

1. **Mapa Curricular Visual (Malla por Años):**
   - Columnas organizadas por año (1° a 4° + Optativa), con tarjetas de materias diferenciadas por color según su estado y correlatividad.
   - Indicadores visuales en cada tarjeta: campo de formación, régimen (Anual / Cuat.), formato, carga horaria y badge de *"Final libre"* si corresponde.
2. **Motor Reactivo de Correlatividades:**
   - Al marcar una materia como *Cursada aprobada* o *Acreditada*, se recalculan en tiempo real todas las materias dependientes (pasando de **Naranja** a **Rojo** cuando se desbloquean).
   - Al hacer hover o seleccionar una materia, resaltar sus **correlativas previas** (qué necesita) y **materias que habilita** (qué desbloquea).
3. **Panel de Detalle de Materia:**
   - Selector rápido de estado (*Sin cursar*, *Cursada aprobada*, *Acreditada*).
   - Toggle / checkbox de *Final libre* (habilitado **solo para Asignaturas**).
   - Lista clara de requisitos cumplidos (tilde verde) y pendientes (aviso naranja) según el régimen oficial de correlatividades (distinguiendo entre requisito de *cursada aprobada* y requisito de *materia acreditada*).
   - Campo de **Nota final** (para materias acreditadas) y notas personales opcionales.
   - Edición del nombre personalizado para **UCO** (ubicación habitual en 3° año) y los dos **EOI** de 4° año según la oferta del instituto.
4. **Dashboard de Progreso:**
   - **Porcentaje de avance** de la carrera (materias acreditadas sobre el total y horas reloj completadas sobre 3.008 hs).
   - **Promedio parcial** calculado dinámicamente sobre las materias acreditadas con nota cargada.
   - Contador de materias por estado: Acreditadas (Verde), Cursadas aprobadas (Azul celeste), Habilitadas para cursar (Rojo), Bloqueadas (Naranja).
   - Filtros rápidos: *"¿Qué puedo cursar ahora?"*, *"Finales pendientes"*, *"Solo CFE / CFG / CPD"*.
5. **Persistencia y Respaldo:**
   - Guardado automático en `localStorage` del navegador.
   - Botones de **Exportar / Importar JSON** para respaldar o transferir el progreso entre PC y celular.

---

## 5. Arquitectura y Stack Tecnológico Definido

- **Frontend:** **React + Vite + Tailwind CSS** (diseño responsivo adaptado a escritorio y móvil).
- **Persistencia:** `localStorage` + exportación/importación en formato JSON.

---

## 6. Próximos Pasos de Implementación

1. **Inicializar proyecto:** Crear la app con Vite + React + Tailwind CSS.
2. **Modelar datos (`curriculum.ts` / `curriculum.js`):** Cargar las 41 unidades curriculares con año, campo, régimen, formato, carga horaria y reglas de correlatividad (incluyendo reglas `ALL_YEAR_1`, `ALL_YEAR_2`, `ONE_OF` y requisitos mixtos de cursada/acreditación).
3. **Motor de correlatividades:** Función pura que evalúe disponibilidad, desbloqueos y estadísticas (porcentaje de avance y promedio parcial).
4. **Interfaz y componentes:**
   - Header / Dashboard con progreso, porcentaje, promedio parcial y botones de Exportar/Importar JSON.
   - Malla curricular por columnas (1°, 2°, 3° —incluyendo UCO— y 4°) con el código de colores (Verde, Azul celeste, Rojo, Naranja).
   - Modal/Panel lateral de detalle para cambiar estado, cargar nota final, marcar *Final libre* (solo Asignaturas) y editar nombres de UCO/EOI.
5. **Pruebas y verificación:** Verificar todas las reglas de correlatividades contra el Diseño Curricular 2022 y probar la vista responsive en PC y móvil.

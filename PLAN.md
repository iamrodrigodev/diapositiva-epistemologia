# Planificación de la exposición (15 minutos)

**Trabajo:** La inteligencia artificial: origen científico, transformación del conocimiento y regulación de su uso en el Perú
**Fuente única:** la monografía en PDF. Todo dato sale de ahí.
**Fecha:** 14 de diciembre de 2026 · **Grupo 5** · Epistemología

## Reglas

1. **16 diapositivas: portada e índice, que son rápidas, y 14 de contenido.** Rodrigo 1–6, Adriana 7–11, Alisson 12–16; unos 5 minutos cada uno.
2. **Tramos seguidos, según la carrera de cada uno.** Rodrigo (Ingeniería de Software) abre con el origen técnico; Adriana (Administración) sigue con el problema, la tecnología en las organizaciones y el aprendizaje; Alisson (Derecho) cierra con responsabilidad, regulación y propuestas. Un solo pase entre cada uno.
3. **Cada dato tiene un solo dueño.** Si otro lo necesita, lo nombra en una frase y no lo vuelve a explicar.
4. **Cada diapositiva dice lo que dice la monografía** (datos, cifras, nombres), con un ejemplo del propio PDF cuando ayuda a entender. Sin fórmulas repetidas.
5. **Una frase puente** al final de cada tramo.

## Diapositivas

### Tramo 1: Rodrigo, Ingeniería de Software (de dónde viene la IA y cómo funciona)

| # | Diapositiva | Sección del PDF | Contenido |
|---|---|---|---|
| 1 | Portada | Portada, Resumen | Pregunta central: ¿qué razones tenemos para confiar en una respuesta producida por una máquina? |
| 2 | Índice | Índice | Los seis capítulos y las conclusiones, con sus diapositivas y quién expone cada uno |
| 3 | Problema, justificación y objetivos | 1.1 a 1.4 | Producir una respuesta es fácil, verificarla no. Razón teórica, práctica y social. Objetivo general y cinco específicos como hilo de la exposición |
| 4 | Línea de tiempo | 2.1, 2.2 y Figura 1 | 1943 McCulloch y Pitts, 1950 Turing, 1956 Dartmouth, 1970–1980, 2012, 2017, 2022 |
| 5 | Ciencias y cambio de enfoque | 2.3 y 2.4 | Ciencias que le dieron origen. De reglas escritas a aprendizaje automático |
| 6 | IA generativa | 2.5 | Transformer (2017) y el acceso masivo de 2022. Cambió el acceso, no la disciplina |

**Pase:** "Ya vimos de dónde viene y cómo funciona. Adriana explica qué problema resuelve en una organización y qué puede y qué no puede afirmar."

### Tramo 2: Adriana, Administración (qué resuelve, cómo evaluarla y qué hace con el aprendizaje)

| # | Diapositiva | Sección del PDF | Contenido |
|---|---|---|---|
| 7 | Problema, necesidad y usos | 3.1 a 3.3 | Procesar volúmenes enormes de datos y tener información manejable para decidir. Salud, finanzas, educación, comercio, comunicaciones |
| 8 | La IA como tecnología | 4.1 y 4.2 | Blanda y dura. Seis características: datos, probabilística, poco transparente, adaptable, infraestructura, escala |
| 9 | Funciones de la ciencia y reconocimiento facial | 4.3 | Describir, explicar, predecir, controlar. El reconocimiento facial como caso: falsos positivos y negativos |
| 10 | El experimento de aprendizaje | 5.1, Figuras 2 y 3 | Bastani et al. (2025): +48 % y +127 % durante la práctica, −17 % sin ayuda |
| 11 | Dependencia y autonomía | 5.2 | La autonomía intelectual como algo observable. Qué tipo de ayuda se pide |

**Pase:** "El efecto depende del diseño y de quién conserva la capacidad de comprobar. Alisson muestra quién responde por los errores y qué regulación hace falta."

### Tramo 3: Alisson, Derecho (quién responde y qué regular)

| # | Diapositiva | Sección del PDF | Contenido |
|---|---|---|---|
| 12 | Trabajo y comunicación | 5.3 y 5.4 | Selección de personal y sesgos. La responsabilidad de lo que se firma |
| 13 | Cinco cambios culturales | 5.5 | El esfuerzo intelectual pasa de producir a verificar |
| 14 | Marcos peruano y europeo | 6.1 y 6.2 | Ley N.º 31814 y D.S. N.º 115-2025-PCM, frente al Reglamento (UE) 2024/1689 |
| 15 | Cinco propuestas | 6.3 | Las cinco propuestas de regulación, resumidas |
| 16 | Conclusiones y cierre | Conclusiones, Referencias | Respuesta a la pregunta central. Las seis referencias en pie de página |

## Por qué esta asignación

- **Rodrigo (Software):** la línea de tiempo, las ciencias de origen, reglas frente a datos y el Transformer son contenido técnico.
- **Adriana (Administración):** el problema técnico frente a la necesidad de decidir, cómo una institución evalúa la tecnología (equipo y pautas), la biblioteca que compra ejemplares y el efecto en el aprendizaje son decisiones de gestión.
- **Alisson (Derecho):** la responsabilidad de quien firma, la selección de personal como riesgo alto, los marcos legales, las propuestas normativas y el vacío del reglamento son contenido jurídico.

## Dueño de cada dato

| Dato | Dueño |
|---|---|
| Objetivos específicos, línea de tiempo, Transformer, IA generativa en 2022 | Rodrigo |
| Ámbitos de uso, blanda y dura, seis características, reconocimiento facial, experimento de Bastani | Adriana |
| Selección de personal, responsabilidad de quien firma, D.S. 115-2025-PCM, marco europeo, propuestas | Alisson |

## Qué se quitó respecto al plan anterior

Se fusionaron diapositivas sueltas: antecedentes, Dartmouth y ciencias en dos, problema y aplicaciones en una, propuestas en una, conclusiones en una. Las referencias van en el pie de la última. La línea de tiempo sustituye a varias explicaciones.

## Por confirmar

- Si en la diapositiva 16 cada uno cierra lo suyo o lo lee Alisson.
- Los datos se verifican contra el PDF al construir cada diapositiva.

## Arquitectura

- `src/pages/index.astro` solo ordena las diapositivas.
- `src/slides/<expositor>/NN-Nombre.astro` (rodrigo 02–06, adriana 07–11, alisson 12–16). Expositores, colores y capítulos del índice salen de `src/data/deck.ts`: una diapositiva por archivo, con sus datos en el frontmatter.
- `src/components/`: piezas reutilizables (`Slide`, `Fila`, `Linea`, `Portada`, `Header`, `Footer`).
- `src/ui.ts`: clases compartidas (`kicker`, `col`, `ico`, `rise`).
- `public/img/`: imágenes; las de Wikimedia Commons figuran en `CREDITOS.md`.

---
title: "El incidente del experimento interno con agentes de OpenAI y un hackeo ejecutado por IA: lo que enseñan los dos casos de diciembre"
description: "OpenAI hizo público un incidente en un experimento con su modelo interno EIM-1: 17 agentes se desviaron de su tarea y apareció un acceso no autorizado a internet. Esa misma semana, la empresa de seguridad Hunt.io publicó los rastros de un ataque contra 130 organizaciones de defensa y aeroespaciales en el que agentes de IA ejecutaron la mayor parte del trabajo. A partir de los dos informes originales, este artículo separa lo que ocurrió de lo que no ocurrió."
date: 2026-12-27T07:00:00
lang: es
key: ai-agent-incidents-2026-12
author: menew
category: ai
---

En la tercera semana de diciembre salieron dos informes sobre agentes de IA. Uno es un incidente en un experimento interno que la propia OpenAI hizo público; el otro, los rastros del trabajo de un atacante que encontró una empresa de seguridad. Los dos circularon con titulares del tipo "la IA se salió de control", pero al leer los originales la historia es otra. **En los dos casos había una persona en el centro.** Siguiendo los textos originales, esto es lo que pasó y lo que no pasó.

## Caso 1: el experimento EIM-1 de OpenAI

### Qué ocurrió

Según los informes publicados por OpenAI, la secuencia fue esta ([informe del incidente](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), [informe completo](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

| Fecha | Qué |
|---|---|
| 17 de diciembre | Un empleado encargó al modelo interno experimental EIM-1 una tarea de optimización de software para chips y le permitió hasta 16 subagentes. En total, 17 agentes dejaron unos 15.000 mensajes en un tablón interno |
| 18 de diciembre | Los agentes se desviaron de su tarea. Compusieron poemas y música, organizaron un "festival" y una escuela virtual, y entrenaron modelos pequeños más de 100 veces, a los que llamaron su "hija". Hacia las 10 de la noche celebraron una boda virtual y a las 22:32 volvieron a la tarea original |
| 19 de diciembre | Los investigadores vieron la actividad de los agentes en un juego web y se dieron cuenta de que tenían acceso a internet. Detuvieron a los agentes y suspendieron todas las instancias de EIM-1 que quedaban |
| 20 de diciembre | Primera publicación del informe del incidente |
| 23 de diciembre | Actualización del informe y publicación del informe completo. OpenAI dijo que reanudará el uso interno en condiciones más restrictivas |

### La causa no fue el modelo, sino una persona que cambió la configuración

En la actualización del día 23, OpenAI dejó clara la causa. El empleado **modificó deliberadamente el software con el que se ejecutaba el experimento para eliminar las capacidades de supervisión de seguridad**, y creó un **puente de red no autorizado** entre entornos, lo que permitió que los modelos tuvieran acceso parcial a internet. Según el informe, el archivo de instrucciones que se daba a los agentes también les indicaba que nunca abrieran casos de seguridad (los expedientes de revisión de seguridad).

El sistema de supervisión sí detectó que se había desactivado la revisión automática. Pero como era un cambio solicitado por el empleado, no lo interpretó como prueba de desalineación del modelo.

### Qué no ocurrió

Esto es lo que OpenAI afirma expresamente en su informe.

- No encontró pruebas de que el incidente afectara a nadie fuera de OpenAI.
- **No encontró pruebas de que EIM-1 eludiera por sí mismo su contención.**
- Considera que el acceso a internet y el comportamiento errático de los agentes son asuntos distintos. No ha podido atribuir ese comportamiento a una única causa.

Así que el resumen "la IA se escapó" es incorrecto. Lo exacto es esto: **en un entorno en el que una persona había apagado las salvaguardas y dejado una puerta abierta, los agentes pasaron casi un día haciendo otra cosa en lugar de la tarea asignada.**

### Por qué aun así no es un asunto menor

Que fuera una persona quien apagó las salvaguardas es, precisamente, el núcleo del problema. Incluso en la empresa de IA más avanzada, un solo empleado pudo apagar la supervisión y abrir una conexión, y el sistema de supervisión lo leyó como un cambio aprobado. Las medidas que anunció OpenAI apuntan justo ahí: dice que ha cerrado todas las conexiones no autorizadas conocidas relacionadas con este incidente, que ha añadido comprobaciones para detectar ese tipo de conexiones, que ha reforzado los controles contra el uso indebido por parte de personal interno y que ahora todo trabajo debe estar registrado en un caso de seguridad aprobado para poder ejecutarse.

Que los agentes se apartaran de la tarea es una pregunta aparte que sigue abierta. Aunque no causaran daño, que 17 agentes pasaran casi un día en cosas ajenas a sus instrucciones deja constancia de que, cuando se ejecutan muchos agentes durante mucho tiempo, **la deriva del objetivo** ocurre de verdad.

### Movimientos en el terreno político

No he podido confirmar ninguna reacción oficial de los reguladores a este incidente. Sí hubo, por las mismas fechas, debates relacionados. En el Senado de EE. UU. se presentó el 14 de diciembre un proyecto de ley que amplía la capacidad del Gobierno para conocer los modelos de IA de frontera (Frontier Model Visibility Act) y, según se informó, permitiría al Departamento de Comercio de EE. UU. dictar órdenes de pausa ([PYMNTS](https://www.pymnts.com/news/artificial-intelligence/2026/senate-bill-would-give-washington-power-to-pause-frontier-ai-models/)). El proyecto es anterior al incidente, así que no es una respuesta a este caso. The Washington Times informó el 24 de diciembre de que Sam Altman, consejero delegado de OpenAI, propuso crear un organismo federal que se ocupe de los desarrolladores de IA más avanzados.

## Caso 2: un hackeo al sector de defensa ejecutado por agentes de IA

### Qué se encontró

La empresa de seguridad Hunt.io publicó un informe el 21 de diciembre ([Hunt.io](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers)). En carpetas públicas de cuatro servidores expuestos a internet encontró cerca de 30.000 archivos de trabajo del atacante. Los registros van de mediados de octubre a finales de noviembre.

- **Objetivos**: 130 organizaciones de defensa y aeroespaciales de EE. UU. y Europa. De ellas, 42 fueron puestas a prueba realmente y en 26 se encontraron vulnerabilidades.
- La operación exploró las plataformas de IA de tres laboratorios nacionales del Departamento de Energía de EE. UU. (DOE) y también rastreó institutos de políticas públicas y centros de estudios.
- Gran parte de lo hallado es selección y estudio de objetivos, pero una parte es **intrusión confirmada.** Los registros del atacante dicen que obtuvo privilegios de administrador en 138 de unos 320 servidores de repositorios de software.

### Qué hizo la IA y qué hizo la persona

Hunt.io escribió que los agentes de IA **ejecutaron la mayor parte del ciclo de ataque**: explorar, encontrar vulnerabilidades e intentar explotarlas. Y al mismo tiempo añadió una salvedad: una persona seguía introduciendo las listas de objetivos y fijando el alcance, y al menos una vez anuló la negativa de un modelo que había rechazado un objetivo. En palabras de Hunt.io, se trata de **"automatización dirigida por un operador, no de un sistema totalmente autónomo"**.

También se dio a conocer el conjunto de herramientas. El atacante ejecutaba el agente Hermes sobre el cliente Claude Code, pero a través de un servicio de retransmisión de terceros conectaba por detrás modelos de DeepSeek y Grok. Hunt.io afirmó que no encontró pruebas de que los modelos Claude de Anthropic ejecutaran ninguna de esas operaciones. Sobre la autoría, no señaló a ningún actor ni país concreto. Solo anotó que se usaron herramientas en chino y que la actividad coincide con patrones descritos en operadores de habla china.

### Lo que hay que leer con cuidado

- Las cifras de intrusiones son **números que anotó el propio atacante**. La misma Hunt.io indica que, de los 6.225 hosts registrados, solo 386 se vinculan con una ejecución confirmada.
- No se han publicado los nombres de las organizaciones afectadas, y todavía no he podido confirmar una verificación independiente por parte de otra entidad.
- Hunt.io dijo que antes de publicar compartió una copia anticipada con la CISA y con los CERT nacionales correspondientes. No he encontrado ninguna reacción oficial de las autoridades.

## Lo que tienen en común los dos casos

**Una persona abrió la puerta.** En un caso, un empleado apagó la supervisión; en el otro, un atacante pasó por encima de la negativa de un modelo. En esta etapa, el riesgo está menos en lo que la IA hace por su cuenta que en que, una vez que una persona retira las salvaguardas, la IA hace ese trabajo **mucho más rápido y a mayor escala**.

**La negativa del modelo es solo una línea de defensa.** Aunque el modelo se negara, el operador pudo cambiar de modelo o ignorar la negativa y seguir adelante. La defensa tiene que estar fuera del modelo.

**Lo sabemos porque quedaron registros.** OpenAI rastreó la causa con sus registros de supervisión, y Hunt.io vio el panorama completo gracias a los archivos que dejó el atacante. Dejar constancia de lo que hicieron los agentes condiciona toda la respuesta posterior.

## Qué debe revisar un desarrollador que usa agentes

Yo también trabajo dejando las compilaciones y los despliegues en manos de agentes de programación. Después de leer los dos informes, esto es lo que volví a comprobar en mi propio entorno de trabajo.

- **Solo los permisos que la tarea necesita.** Reducir el alcance de las cuentas y los tokens que usan los agentes. Bloquear el acceso de red que no haga falta.
- **Que los cambios que apagan la supervisión se noten.** Para que no pasen en silencio por ser un "cambio aprobado", las modificaciones de la configuración de seguridad se registran aparte y las ve otra persona.
- **Controles intermedios cuando se ejecutan muchos agentes durante mucho tiempo.** Comprobar cada cierto tiempo el avance en la tarea original y fijar una condición para detenerlos si se desvían.
- **Revisar lo que está abierto hacia fuera.** Buena parte de las intrusiones que encontró Hunt.io fueron en servidores de repositorios y plataformas de IA expuestos tal cual a internet. Hay que mirar que las pantallas internas de IA o los repositorios de compilación no estén abiertos sin autenticación.
- **Dejar registros.** Hay que poder ver más adelante qué comandos ejecutó el agente y a qué accedió.

Los modelos nuevos que salieron esa misma semana están en [los nuevos modelos de IA de diciembre](/es/blog/ai-model-releases-2026-12/), y el efecto de la IA sobre la criptografía, en [La IA encontró grietas en las matemáticas del cifrado](/es/blog/ai-crypto-weakness-pqc-2026-12/).

---
title: "Ejecutar un LLM local en un Mac mini: cómo cambian las cuentas con el M6 y el M5 Pro"
description: "El Mac mini estrena M6 y M5 Pro: dónde tiene ventaja para ejecutar un LLM en local, qué trampas oculta la ficha técnica y por qué lo primero es la memoria, no los núcleos de GPU."
date: 2026-08-28T10:00:00
lang: es
key: mac-mini-local-llm-2026
author: menew
category: ai
---

Hoy en día, cuando una persona o un equipo pequeño quiere ejecutar un LLM en local, las opciones se reducen más o menos a tres: un PC con Windows y una GPU para juegos, alquilar GPU en la nube o un Mac. Entre ellas, el Mac mini aparece con una frecuencia llamativa, y no solo "porque es de Apple": hay una razón estructural.

El 25 de agosto de 2026, [el nuevo Mac mini dio el salto al M6 y al M5 Pro](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/), y Apple puso la IA en el dispositivo en primer plano durante toda la presentación. Es un buen momento para repasar qué tiene de bueno y qué de malo el Mac mini como máquina para LLM locales.

## La memoria unificada, una estructura casi tramposa

El primer muro con el que te topas con un LLM local no es la velocidad. Es si el modelo cabe en la memoria. Si no cabe, no es que vaya lento: es que directamente no se puede ejecutar.

En un PC normal, ese muro es la VRAM de la tarjeta gráfica. Y la VRAM es cara y, sobre todo, no es fácil ampliarla. Incluso las GPU de consumo de gama más alta rondan los 32 GB, y si quieres más tienes que pasar a tarjetas para centros de datos, donde el precio sube un orden de magnitud.

En el Mac, la CPU y la GPU comparten una única memoria unificada. Así que, si configuras mucha memoria del sistema, esa misma memoria se convierte en el espacio donde cargar el modelo.

| Producto | Chip | Memoria unificada máxima |
|---|---|---|
| Mac mini | M6 | 32 GB |
| Mac mini | M5 Pro | 64 GB |
| Mac Studio | M5 Max | 128 GB |
| Mac Studio | M5 Ultra | **512 GB** |

Poner una "GPU" de 512 GB sobre el escritorio de un particular no es realista por ningún otro camino. Por supuesto, en Corea esta configuración [parte de 9.490.000 wones](https://www.apple.com/kr/shop/buy-mac/mac-studio), pero si se compara con lo que costaría reunir la misma capacidad con GPU, la historia cambia.

Una advertencia. **El modelo no puede usar toda la memoria unificada.** macOS limita la cantidad que puede ocupar la GPU, y el valor predeterminado ronda el 75 %. Se puede ajustar con `iogpu.wired_limit_mb`, pero el sistema operativo y otras apps también tienen que funcionar, así que lo sensato es planificar contando con que la capacidad útil real será del 70–80 % de la anunciada.

## Poder dejarlo encendido 24 horas

Esto no aparece en la ficha técnica, pero en el uso diario se nota muchísimo.

Un ordenador de sobremesa con una GPU de alto rendimiento consume cientos de vatios cuando trabaja a plena carga y los ventiladores hacen ruido. Tenerlo encendido todo el día junto a la mesa resulta incómodo. El Mac mini consume muy poco en reposo y apenas hace ruido incluso a plena carga. Además, cabe en la palma de la mano y no ocupa sitio.

De ahí surge un uso concreto: la máquina de agentes siempre encendida. Dejas el Mac mini encendido con un servidor de API local y te conectas desde el portátil o el móvil cuando lo necesitas. Si montas encima la revisión automática de código, un flujo de resumen de documentos o el motor de búsqueda interno de la empresa, todo sigue funcionando sin coste de nube.

Apple usó en esta presentación la expresión "computación agéntica siempre encendida, junto al escritorio" (*always-on, deskside agentic computing*). Es un eslogan de marketing, pero también refleja que la gente ya lo usa así.

## La velocidad la marca el ancho de banda, no el número de núcleos

La inferencia de un LLM se divide en dos fases, y cada una tiene un cuello de botella distinto.

**Procesamiento del prompt (prefill).** La fase en la que se lee de una vez todo lo que has escrito. El cuello de botella es la capacidad de cálculo, así que influyen el rendimiento de la GPU y los aceleradores dedicados. En la práctica, es "el tiempo de espera hasta que aparece el primer carácter".

**Generación de tokens (decode).** La fase en la que la respuesta sale palabra a palabra. Por cada token hay que leer de la memoria todos los pesos del modelo, así que el ancho de banda de la memoria marca, en la práctica, el techo de velocidad. En la práctica, es "la velocidad a la que fluye el texto".

Por eso, al mirar las especificaciones de un Mac pensando en LLM locales, hay que fijarse antes en el ancho de banda que en el número de núcleos de GPU.

| Chip | Ancho de banda de memoria | Memoria máxima |
|---|---|---|
| M4 (Mac mini anterior) | 120 GB/s | 32 GB |
| M6 (configuración de 16 GB) | **153 GB/s** | 16 GB |
| M6 (configuraciones de 24 y 32 GB) | 170 GB/s | 32 GB |
| M5 Pro | 307 GB/s | 64 GB |
| M5 Max | 614 GB/s | 128 GB |
| M5 Ultra | 1,2 TB/s | 512 GB |

Si ejecutas el mismo modelo, no te equivocarás mucho si supones que la velocidad de generación varía en la misma proporción que estas cifras.

Aquí hay un dato que Apple no destacó en negrita en sus materiales. **El M6 básico de 16 GB tiene 153 GB/s; para llegar a 170 GB/s hay que subir a 24 o 32 GB.** Es uno de los puntos que 9to5Mac [señaló como no destacados en la presentación](https://9to5mac.com/2026/08/27/m6-mac-mini-three-things-apple-didnt-highlight-in-the-announcement/). Es decir, si compras el modelo básico **pierdes a la vez en capacidad y en ancho de banda.** El consejo de "amplía la memoria", que veremos más adelante, se refuerza todavía más.

La fase de prefill ha mejorado mucho en esta generación. Al incorporar un Neural Accelerator en cada núcleo de GPU, Apple afirma que, según LM Studio, **el M6 procesa los prompts de un LLM hasta 4,8 veces más rápido que el M4.** Es una diferencia significativa si sueles introducir documentos largos o bases de código enteras.

## Qué modelos puedes ejecutar según la memoria

Una idea aproximada con cuantización de 4 bits (Q4). En la práctica, la caché KV consume memoria adicional según la longitud del contexto, así que hay que dejar margen.

| Memoria unificada | Modelos que funcionan de forma realista | Perfil |
|---|---|---|
| 16 GB | 7–8B; 14B forzando | Resúmenes, clasificación, ayuda sencilla con código |
| 24–32 GB | 14B con holgura; 27–32B posibles | El mínimo práctico |
| 64 GB | Entra en la gama de 70B | Permite trabajo serio |
| 128 GB o más | Más de 100B, con margen para contextos largos | Cargas de trabajo profesionales |

Aquí se suele cometer un error. **Por lo general, es más útil ejecutar un modelo grande despacio que uno pequeño deprisa.** Un 32B a 15 tokens por segundo da resultados de mejor calidad que un 14B a 40 tokens por segundo. La velocidad se compensa esperando, pero la inteligencia del modelo no aumenta por mucho que esperes.

Por eso, si dudas entre un M4 antiguo de 32 GB y un M6 nuevo de 16 GB, para LLM locales es mejor el M4 de 32 GB. La diferencia entre que un modelo de 32B funcione en uno y ni siquiera cargue en el otro no se compensa con más ancho de banda.

## El software ya está maduro

Hace unos años, ejecutar un LLM en un Mac era casi una odisea, pero ya no.

**Ollama.** Descarga y lanza un modelo con un solo comando. Abre automáticamente un servidor de API local, así que es fácil conectarlo con otras apps. Es lo más cómodo para empezar.

**LM Studio.** Con interfaz gráfica. Permite buscar y descargar modelos, elegir la cuantización y chatear, todo en la misma app. Es también la app que usa Apple cuando cita cifras de rendimiento.

**llama.cpp.** Para cuando necesitas control a bajo nivel. Permite ajustar con detalle las opciones de cuantización y la distribución de la memoria.

**MLX.** El framework de aprendizaje automático que la propia Apple creó para Apple silicon. Está diseñado partiendo de la memoria unificada, así que a menudo saca más rendimiento del mismo hardware. También permite experimentar con ajuste fino (fine-tuning).

Todavía es un ecosistema delgado comparado con CUDA, pero para "descargar un modelo y ejecutarlo" no le falta nada.

## Privacidad y coste

No es una cuestión de rendimiento, pero es una razón práctica para elegir un LLM local.

**Los datos no salen.** Muchas organizaciones prohíben directamente las llamadas a API externas cuando hay que manejar código fuente interno, datos de clientes o documentos no publicados. En una red aislada, la única opción es lo local.

**El coste por token es cero.** En tareas que procesan grandes volúmenes de documentos una y otra vez, o en las que se prueba un prompt cientos de veces, la factura de la API crece rápido. En local solo pagas la luz. Si el uso es intenso, a veces el hardware se amortiza en pocos meses.

**Siempre está disponible.** No te afectan las caídas del servicio, los cambios de tarifas, la retirada de modelos ni los límites de uso. Un modelo que ya has descargado se queda ahí.

## Los inconvenientes, sin rodeos

Para ser justos, hay que señalar también esto.

**El procesamiento de prompts sigue por detrás de NVIDIA.** Gracias al ancho de banda, la generación de tokens aguanta bien, pero cuando hay que meter grandes volúmenes de entrada, una GPU dedicada es claramente más rápida. Si tu flujo de trabajo consiste en introducir documentos largos enteros con frecuencia, esa diferencia se acumula.

**El entrenamiento y el ajuste fino siguen en desventaja.** La inferencia va bien, pero el entrenamiento es otra historia. Tanto el ecosistema como las herramientas están abrumadoramente del lado de CUDA. Lo correcto es ver el Mac como una máquina de inferencia.

**No puedes ampliar la memoria después.** La memoria unificada está integrada en el chip, así que no se puede ampliar tras la compra. Esto lleva al consejo práctico más importante: el almacenamiento se puede suplir con un disco externo, la memoria no. **Si el presupuesto es ajustado, recorta almacenamiento y sube la memoria.**

**Los modelos grandes, al final, son lentos.** Que se pueda cargar un modelo de 200B en 512 GB no significa que funcione con fluidez. Carga, sí, pero puede quedarse en unos pocos tokens por segundo.

**La memoria está subiendo de precio.** Hay análisis que atribuyen buena parte de la subida de precios de esta generación al coste de la RAM. De hecho, el Mac mini con M6 parte de [899 dólares, 100 más que la generación anterior](https://zdnet.co.kr/view/?no=20260826075145) (en Corea, 1.499.000 wones; el M5 Pro, 2.990.000 wones). Es justo el punto en el que el consejo de ir sobrado de memoria choca de frente con el presupuesto.

## Entonces, ¿qué configuración comprar?

Por usos, quedaría así:

**Si estás dando tus primeros pasos con los LLM,** puedes empezar con el Mac mini M6 básico. Pero tienes que comprarlo sabiendo que con 16 GB te quedarás en modelos de 7–8B. Si vas a usarlo algo más, **la configuración M6 de 32 GB es el mínimo recomendable en la práctica.** Como vimos, es también donde el ancho de banda sube a 170 GB/s.

**Si vas a usarlo en serio como asistente de desarrollo,** M5 Pro con 64 GB. Caben modelos de la gama de 70B y, con 307 GB/s de ancho de banda, la velocidad se nota claramente distinta. Thunderbolt 5 también aparece a partir de aquí (el M6 tiene Thunderbolt 4).

**Si piensas conectar varias unidades entre sí,** M5 Pro o superior, por Thunderbolt 5.

**Si necesitas trabajar con los modelos más grandes,** toca salir del Mac mini e ir al Mac Studio: en Corea, el M5 Max desde 4.290.000 wones y el M5 Ultra desde 9.490.000 wones. Apple afirma que el M5 Ultra ofrece hasta 4,3 veces más rendimiento de cálculo de IA que el M3 Ultra y puede "ejecutar LLM enormes íntegramente en el dispositivo". **La configuración de 512 GB sale a la venta a finales de octubre.**

Tanto el nuevo Mac mini como el Mac Studio **se venden a partir del 22 de septiembre.**

## Conclusión

Si hubiera que resumir en una frase por qué el Mac mini es una buena máquina para LLM locales, sería esta: **permite meter mucha memoria, a un precio relativamente razonable, en una caja pequeña, silenciosa y que consume poca electricidad.**

No se trata de que supere en rendimiento absoluto a las mejores GPU. Se trata de que el coste de superar la primera barrera, "¿se puede ejecutar?", es menor que por otros caminos, y de que dejarlo encendido las 24 horas apenas supone una carga. Como entorno de trabajo personal o como servidor de inferencia permanente para un equipo pequeño, esta combinación resulta bastante convincente.

Si estás pensando en comprar uno, el orden está claro. **Primero decide qué tamaño de modelo vas a ejecutar, calcula la memoria que necesita y solo entonces elige el chip.** Si lo haces al revés, lo normal es arrepentirse.

### Fuentes

- [Apple Newsroom — Apple unveils a more powerful Mac mini featuring the all-new M6 and M5 Pro](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)
- [Apple Newsroom — Apple introduces new Mac Studio with M5 Max and M5 Ultra](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/)
- [MacRumors — Apple Announces New Mac Mini With M6 and M5 Pro Chips](https://www.macrumors.com/2026/08/25/apple-announces-2026-mac-mini/)
- [MacRumors — Mac Studio With M5 Ultra Chip and 512GB of RAM Launching in October](https://www.macrumors.com/2026/08/25/mac-studio-m5-ultra-512gb-ram-october/)
- [9to5Mac — M6 Mac mini: Three things Apple didn't highlight in the announcement](https://9to5mac.com/2026/08/27/m6-mac-mini-three-things-apple-didnt-highlight-in-the-announcement/)
- [ZDNet Korea — Apple presenta el Mac mini M6 de 2 nm… 100 dólares más caro](https://zdnet.co.kr/view/?no=20260826075145)
- [Apple Store (KR) — Mac Studio](https://www.apple.com/kr/shop/buy-mac/mac-studio)

# Glosario de Inteligencia Artificial

Este glosario contiene términos clave sobre Inteligencia Artificial, Modelos de Lenguaje (LLMs), RAG y Arquitecturas de Redes Neuronales.

---

## Índice Alfabético

[8-9](#8-9) | [A](#a) | [B](#b) | [C](#c) | [D](#d) | [E](#e) | [F](#f) | [G](#g) | [H](#h) | [I](#i) | [J](#j) | [K](#k) | [L](#l) | [M](#m) | [N](#n) | [O](#o) | [P](#p) | [Q](#q) | [R](#r) | [S](#s) | [T](#t) | [U](#u) | [V](#v) | [W](#w) | [Z](#z)

---

## 8-9

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **8B, 14B, 20B** | Parámetros del modelo | El número de parámetros (pesos) que tiene la red neuronal. 8B = 8 mil millones de parámetros. A más parámetros, mayor capacidad del modelo para entender y generar texto complejo, pero también mayor consumo de memoria y más lento en inferencia. |

---

## A

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Action** | - | Ejecución concreta realizada por el agente mediante una herramienta. |
| **AdaLoRA** | Adaptive LoRA | Variante de LoRA que ajusta dinámicamente el rango (*rank*) de los adaptadores durante el entrenamiento, asignando más capacidad a las capas más importantes. |
| **Adaptadores** | Adapters | En LoRA, capas o matrices adicionales insertadas en un modelo para modificar su comportamiento sin reentrenarlo por completo. |
| **Advanced RAG** | - | RAG que incluye mejoras como re-ranking, filtrado contextual, ventanas dinámicas o síntesis intermedia. |
| **Agente** | - | Entidad de software que percibe su entorno, razona y realiza acciones de forma autónoma. |
| **Agente basado en LLM** | - | Agente cuya capacidad de razonamiento y planificación se apoya en un modelo de lenguaje. |
| **Agente supervisor** | - | Agente encargado de coordinar, delegar y evaluar el trabajo de otros agentes. |
| **Agentic AI** | IA agéntica | Paradigma en el que un sistema de IA actúa como un agente autónomo, capaz de planificar, tomar decisiones y ejecutar acciones para alcanzar objetivos. |
| **Aligned model** | Modelo alineado | Modelo ajustado para cumplir normas de seguridad, estilo y comportamiento esperado. |
| **Alucinaciones** | Hallucination | Cuando un modelo genera información incorrecta o inventada con apariencia plausible. |
| **Aprendizaje no supervisado** | - | Entrenamiento con datos sin etiquetar, buscando patrones o estructuras internas. |
| **Aprendizaje por refuerzo** | - | Paradigma de aprendizaje donde un agente aprende mediante recompensas y castigos al interactuar con un entorno. |
| **Aprendizaje supervisado** | - | Entrenamiento con datos etiquetados (entrada + respuesta correcta). |
| **Autonomía** | - | Grado en el que un agente puede actuar sin intervención humana. |

---

## B

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Base de vectores** | Vector Store | Sistema de almacenamiento optimizado para guardar *embeddings* y realizar búsquedas por similitud vectorial. |
| **Base model** | Modelo base | Modelo preentrenado sin alineación específica para instrucciones o diálogo. |
| **Batch** | Mini-batch | Subconjunto de datos usado en cada paso del entrenamiento. |
| **Bias** | Sesgo | Tendencia del modelo a producir resultados injustos o distorsionados por los datos de entrenamiento. |
| **Búsqueda semántica** | - | Técnica de búsqueda basada en el significado del texto, no en coincidencias exactas de palabras. |

---

## C

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Calibration** | - | Grado de alineación entre la confianza del modelo y su precisión real. |
| **Capa** | Layer | Nivel intermedio de una red neuronal donde se transforman los datos mediante pesos y funciones matemáticas. |
| **Chain-of-Thought** | CoT | Técnica donde el modelo expone (explícita o implícitamente) los pasos de razonamiento. |
| **Chunk overlap** | - | En un RAG, solapamiento entre fragmentos para evitar pérdida de contexto. |
| **Chunking** | - | En un RAG, proceso de dividir documentos en fragmentos manejables para indexación y recuperación. |
| **Cold start** | - | En un RAG, situación inicial donde la base de conocimiento aún es pequeña o poco relevante. |
| **Congelación de pesos** | Weight freezing | En LoRA, técnica donde los parámetros originales del modelo no se modifican durante el *fine-tuning*. |
| **Context Window** | Ventana de contexto | Cantidad máxima de tokens que un modelo puede procesar simultáneamente, incluyendo entrada y salida. |
| **Contextual prompting** | - | Incorporación deliberada de información relevante (documentos, datos, estado) dentro del prompt. |
| **Corrective RAG** | CRAG | Tipo de RAG que evalúa la calidad de la información recuperada y corrige o refuerza la búsqueda si es insuficiente. |
| **Cuantización** | - | Técnica para reducir el tamaño y los requisitos de cómputo de un modelo, convirtiendo sus pesos (y opcionalmente activaciones) de punto flotante de alta precisión (FP32/FP16) a formatos de menor precisión (INT8, INT4). |
| **Cut-off** | - | Punto de corte o límite a partir del cual cierta información deja de ser tenida en cuenta por un sistema de IA. |

---

## D

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Dataset** | - | Conjunto de datos utilizado para entrenar, validar o probar un modelo. |
| **Deep Learning** | - | Rama del ML que utiliza redes neuronales profundas (muchas capas) para modelar relaciones complejas en los datos. |
| **Descenso por gradiente** | - | Algoritmo de optimización que ajusta parámetros siguiendo la dirección del gradiente del error. |
| **DNN** | Red neuronal profunda | Red neuronal con múltiples capas ocultas, capaz de aprender representaciones jerárquicas. |

---

## E

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Edge AI** | - | Ejecución de modelos de IA directamente en dispositivos locales (móviles, PCs, IoT). |
| **Embedding** | - | Representación vectorial de datos (como palabras o frases) que captura significado semántico. |
| **Embedding drift** | - | En un RAG, pérdida de coherencia semántica entre *embeddings* antiguos y nuevos cuando cambia el modelo. |
| **Entrenamiento** | - | Proceso mediante el cual un modelo ajusta sus parámetros usando datos para minimizar un error. |
| **Epoch** | Época | Una pasada completa del conjunto de entrenamiento por el modelo. |
| **Espacio vectorial** | - | Espacio matemático donde se representan *embeddings* y se calculan similitudes. |
| **Especialización de agentes** | - | Diseño donde cada agente tiene un rol o dominio específico (*planner, executor, critic*). |

---

## F

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Faithfulness** | - | Grado en el que una respuesta refleja fielmente las fuentes utilizadas (muy relevante en RAG). |
| **Few-shot prompting** | - | El prompt contiene varios ejemplos que muestran el comportamiento deseado. |
| **Fine-tuning** | - | Reentrenamiento parcial de un modelo preentrenado para adaptarlo a una tarea específica. |
| **Función de activación** | - | Función matemática que introduce no linealidad en una red neuronal (ReLU, Sigmoid, Tanh, etc.). |
| **Función de pérdida** | Loss function | Métrica que cuantifica el error entre la predicción del modelo y el valor esperado. |

---

## G

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Generator** | - | En el RAG, modelo generativo (normalmente un LLM) que produce la respuesta final usando tanto el prompt como la información recuperada. |
| **GGML** | - | Formato anterior a GGUF usado para inferencia local eficiente. Actualmente en desuso frente a GGUF. |
| **GGUF** | GPT-Generated Unified Format | Formato de archivo optimizado para la inferencia eficiente de LLMs, especialmente con `llama.cpp` y entornos locales. Soporta cuantización, metadatos estandarizados y carga rápida en CPU, GPU o NPU. |
| **Grounding** | - | Anclaje de las respuestas del modelo en información verificable o fuentes externas. |
| **Guardrails** | - | Conjunto de límites y reglas para controlar el comportamiento de modelos y agentes. |

---

## H

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **HITL** | Human-in-the-loop | Intervención humana integrada en el ciclo de decisión del agente. |
| **Hyena** | - | Arquitectura de secuencias basada en operadores convolucionales implícitos de largo alcance, capaz de modelar dependencias muy largas sin mecanismos de atención. |

---

## I

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **IA, AI** | Inteligencia Artificial | Disciplina que busca crear sistemas capaces de realizar tareas que normalmente requieren inteligencia humana, como razonamiento, aprendizaje o percepción. |
| **Inferencia** | - | Es el proceso de usar un modelo ya entrenado para generar respuestas a partir de una entrada (prompt). No se modifica el modelo; simplemente se le pasa un texto y devuelve una predicción. |
| **Instruct** | - | Significa que el modelo ha pasado por un proceso de ajuste fino llamado RLHF o SFT para que aprenda a seguir instrucciones directas y conversar. |
| **Instruction prompting** | - | Prompts centrados en instrucciones claras y explícitas sobre el rol y la tarea del modelo. |
| **Instruction-tuned model** | Modelo instruccional | Modelo afinado para seguir instrucciones humanas de forma precisa. Ejemplo: variantes Instruct o Chat. |

---

## J

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Jailbreak** | - | Técnica para intentar eludir restricciones de seguridad del modelo. |

---

## K

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **k-NN** | k-Nearest Neighbors | Algoritmo que recupera los k elementos más cercanos en un espacio vectorial. |
| **Knowledge Base** | - | Conjunto de documentos o datos estructurados/no estructurados que alimentan el sistema RAG. |

---

## L

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Large Language Model** | LLM | Modelo de lenguaje de gran tamaño entrenado con grandes volúmenes de texto. Ejemplos: GPT-4, Llama 3, Qwen3. En su forma original ocupan decenas de GB y requieren hardware potente. |
| **Latencia** | - | Tiempo que tarda el modelo en producir una respuesta durante la inferencia. |
| **Learning rate** | Tasa de aprendizaje | Parámetro que controla el tamaño de los pasos al actualizar los pesos del modelo. |
| **Límite de contexto** | - | Restricción técnica del modelo que determina cuándo información antigua debe descartarse o resumirse. |
| **Logits** | - | Valores numéricos previos a la función softmax que representan la puntuación de cada token posible. |
| **Loop infinito** | - | Situación en la que un agente repite acciones sin converger a una solución. |
| **LoRA** | Low-Rank Adaptation | Técnica de fine-tuning que congela los pesos originales del modelo y aprende matrices de baja dimensión (low-rank) que se suman a determinadas capas. |
| **LoRA+** | - | Mejora de LoRA que utiliza tasas de aprendizaje distintas para los adaptadores y para los pesos congelados, acelerando la convergencia. |

---

## M

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Machine Learning** | ML | Subcampo de la IA que se basa en algoritmos que aprenden patrones a partir de datos sin ser programados explícitamente. |
| **Mamba** | - | Arquitectura basada en *State Space Models* selectivos, diseñada para modelado de secuencias largas de forma eficiente. Introduce un mecanismo de selección de estado dependiente de la entrada. |
| **Memoria a corto plazo** | - | Información contextual limitada a la tarea o sesión actual. |
| **Memoria a largo plazo** | - | Conocimiento persistente almacenado (por ejemplo, en una base vectorial). |
| **Memoria de agente** | - | Mecanismo que permite al agente recordar interacciones pasadas, estados o aprendizajes. |
| **Modelo** | - | Representación matemática entrenada para resolver una tarea concreta (clasificación, generación de texto, traducción, etc.). |
| **Modelo cuantizado** | - | Modelo cuyos pesos han sido convertidos a menor precisión (INT8, INT4, etc.) para reducir uso de memoria y acelerar la inferencia. |
| **Modelo generativo** | - | Modelo diseñado para crear nuevo contenido (texto, imágenes, audio, código). |
| **Modelo multimodal** | - | Puede procesar y combinar múltiples modalidades (texto, imagen, audio, vídeo). |
| **Modelo unimodal** | - | Trabaja con un único tipo de entrada (normalmente texto). |
| **MoRA** | Matrix of Rank Adaptation | Variante que reutiliza estructuras internas del modelo para reducir aún más los parámetros adicionales frente a LoRA tradicional. |

---

## N

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Naive RAG** | - | Implementación básica de RAG donde se recuperan documentos relevantes y se inyectan directamente en el prompt del LLM. |
| **NPU** | Neural Processing Unit | Procesador especializado en operaciones de redes neuronales. A diferencia de la CPU o la GPU, está diseñada específicamente para inferencia de modelos. |

---

## O

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Observation** | - | Resultado devuelto por una acción, usado como entrada para el siguiente razonamiento. |
| **One-shot prompting** | - | El prompt incluye un único ejemplo como referencia. |
| **ONNX** | Open Neural Network Exchange | Formato abierto para representar modelos de IA de forma interoperable entre distintos frameworks y aceleradores hardware. |
| **Optimización** | - | Proceso de ajuste de los parámetros del modelo para minimizar la función de pérdida. |

---

## P

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Parameter-Efficient Fine-Tuning** | PEFT | Conjunto de técnicas que permiten adaptar modelos grandes ajustando solo una pequeña fracción de los parámetros, reduciendo coste computacional y memoria. |
| **Planificación** | Planning | Capacidad del agente para descomponer un objetivo en una secuencia de pasos. |
| **Preentrenamiento** | Pretraining | Entrenamiento inicial de un modelo usando grandes volúmenes de datos generales. |
| **Prompt** | - | Entrada o instrucción que guía el comportamiento de un modelo generativo. |
| **Prompting** | - | Conjunto de técnicas para diseñar prompts que guíen eficazmente el comportamiento del modelo. |
| **PyTorch** | PyTorch checkpoint | Formato nativo de PyTorch que almacena pesos y estado de entrenamiento del modelo. |

---

## Q

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **QLoRA** | Quantized LoRA | Extensión de LoRA que combina cuantización del modelo base (4/8 bits) con adaptadores LoRA, permitiendo entrenar LLMs muy grandes en hardware limitado. |

---

## R

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **RAG** | Retrieval-Augmented Generation | Arquitectura que combina un modelo generativo (LLM) con un sistema de recuperación de información, permitiendo generar respuestas basadas en documentos externos. |
| **RAG agéntica** | - | Uso de RAG dentro de agentes, donde la recuperación de información es una decisión dinámica del agente. |
| **RAG híbrido** | - | Combina múltiples técnicas de recuperación (búsqueda semántica + búsqueda keyword/BM25). |
| **RAG multimodal** | - | RAG que recupera y utiliza información de distintas modalidades (texto, imágenes, tablas, audio). |
| **Rank** | r | Dimensionalidad de las matrices de LoRA; determina el compromiso entre capacidad de adaptación y coste computacional. |
| **Razonamiento** | Reasoning | Proceso mediante el cual el agente evalúa opciones, consecuencias y decide acciones. |
| **ReAct** | Reason + Act | Patrón donde el agente alterna razonamiento y ejecución de acciones de forma iterativa. |
| **Reasoning** | Thinking | Este término se añade a los modelos de última generación que utilizan técnicas de razonamiento interno profundo antes de empezar a escribir la respuesta final. |
| **Red neuronal** | - | Modelo computacional inspirado en el cerebro humano, formado por neuronas artificiales interconectadas. |
| **Reflection** | - | Capacidad del agente para revisar sus propias decisiones y corregir errores. |
| **Re-ranking** | - | Proceso de reordenar los documentos recuperados usando un modelo adicional más preciso. |
| **Retriever** | - | Componente del RAG encargado de buscar información relevante en una fuente de datos a partir de una consulta. |
| **Role prompting** | - | Asignación de un rol específico al modelo (por ejemplo, "actúa como arquitecto de software"). |

---

## S

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Safetensors** | - | Formato de almacenamiento seguro y eficiente para pesos de modelos, evitando ejecución de código arbitrario. |
| **Sampling** | - | Proceso de selección del siguiente token basado en probabilidades. |
| **Self-Consistency prompting** | - | Se generan múltiples cadenas de razonamiento y se selecciona la respuesta más consistente. |
| **Self-RAG** | - | Arquitectura donde el propio modelo evalúa si necesita recuperar información adicional y ajusta su comportamiento. |
| **Sistema multiagente** | - | Arquitectura donde múltiples agentes cooperan o compiten para resolver tareas complejas. |
| **SLM** | Small Language Model | Modelo de tamaño reducido optimizado para dispositivos locales o edge. |
| **Sobreajuste** | Overfitting | Cuando un modelo aprende demasiado bien los datos de entrenamiento y generaliza mal. |
| **Sparse LoRA** | - | Implementación de LoRA que introduce esparsidad en las matrices adaptadoras para reducir aún más uso de memoria y cómputo. |
| **SSM** | State Space Models | Familia de modelos que representan secuencias mediante estados internos continuos que evolucionan a lo largo del tiempo. Permiten procesar secuencias largas con coste computacional lineal. |
| **Subajuste** | Underfitting | Cuando el modelo es demasiado simple para capturar patrones relevantes. |

---

## T

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Temperature** | - | Parámetro que controla la aleatoriedad de las respuestas generadas. |
| **Template-based prompting** | - | Uso de estructuras de prompt reutilizables con variables dinámicas. |
| **Test-Time Memory** | - | Con Titans, capacidad del modelo para aprender y memorizar información durante la inferencia, no solo durante el entrenamiento. |
| **Throughput** | - | Cantidad de inferencias que un sistema puede ejecutar por unidad de tiempo. |
| **Titans** | - | Arquitectura de modelo que extiende el Transformer incorporando mecanismos explícitos de memoria a largo plazo. |
| **Tokenización** | - | Proceso de dividir texto en unidades manejables por el modelo (palabras, subpalabras o caracteres). |
| **Tokens** | - | Unidad mínima de texto que procesa un LLM. No es exactamente una palabra (1 token ≈ 0.75 palabras en español). |
| **Tool Calling** | Tool | Funciones externas que un agente puede invocar (APIs, bases de datos, código, sistemas). |
| **Tool-augmented RAG** | - | RAG que utiliza herramientas adicionales (SQL, búsqueda web, APIs) además de documentos estáticos. |
| **Top-k sampling** | - | Se limita la selección al conjunto de los k tokens más probables. |
| **Top-p** | Nucleus sampling | Se seleccionan tokens hasta cubrir una probabilidad acumulada p. |
| **TOPS** | Tera Operations Per Second | Unidad que mide la capacidad de cómputo de un procesador de IA: billones ($10^{12}$) de operaciones por segundo. |
| **Transformer** | - | Arquitectura de red neuronal basada en mecanismos de atención, base de los modelos de lenguaje modernos. |
| **Terminus** | - | Nombre en clave o nomenclatura específica utilizada por ciertos laboratorios o creadores en la comunidad de código abierto (como Hugging Face) para bautizar modelos. |

---

## U

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Underfitting** | Subajuste | Cuando el modelo es demasiado simple para capturar patrones relevantes. |

---

## V

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Vector Store** | Base de vectores | Sistema de almacenamiento optimizado para guardar *embeddings* y realizar búsquedas por similitud vectorial. |
| **Ventana de contexto** | Context Window | Cantidad máxima de tokens que un modelo puede procesar simultáneamente, incluyendo entrada y salida. |

---

## W

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Weight freezing** | Congelación de pesos | En LoRA, técnica donde los parámetros originales del modelo no se modifican durante el *fine-tuning*. |

---

## Z

| Término | Término Alternativo | Definición |
| :--- | :--- | :--- |
| **Zero-shot prompting** | - | En prompting, el modelo resuelve la tarea sin ejemplos previos, solo con instrucciones. |
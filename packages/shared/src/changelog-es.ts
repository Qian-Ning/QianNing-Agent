import type { ChangelogEntry } from "./changelog.js";

export const esEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "La revisión del espacio de trabajo, la aprobación de planes, el registro de auditoría y la recuperación de transcripciones son más seguras: los comandos de diff de Git ignoran hooks, fsmonitor y ayudantes textconv del repositorio, la aprobación de Plan/Goal sigue el permiso de la sesión propietaria, los nombres de claves de credenciales se ocultan antes de escribir la auditoría y las colas rotas de transcripción ya no hacen fallar las actualizaciones de mensajes.",
      "Las herramientas de Windows son más fieles: los objetos de canalización de PowerShell usan el formato de consola mientras se conservan stderr nativo y los códigos de salida, y Read/Edit mantienen los archivos UTF-16 LE/BE con BOM en su codificación y orden de bytes originales.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Las cabeceras de proyectos y del editor del lienzo ahora reservan la franja de la barra de título de la ventana y se ajustan en anchos estrechos; el título, Importar JSON, Abrir mesa de trabajo y Nuevo vídeo quedan completamente visibles.",
      "Los nodos de imagen con salida ahora ofrecen la acción Nodo de imagen a vídeo en el inspector, además de derivar desde el diálogo de vista previa.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "Nuevo lienzo multimedia infinito: coloca imágenes y videos de la biblioteca en un tablero visual, escribe prompts en notas de texto, conecta imágenes de referencia y fotogramas inicial/final de video, y mantén cada render como referencia de la biblioteca.",
      "Organiza un tablero con selección múltiple y marco de selección, alinear/distribuir y guías de ajuste, marcos de grupo con título que se pliegan y mueven juntos, notas de texto, manejadores de tamaño, desplazamiento con teclado, búsqueda de nodos, buscar y reemplazar, y deshacer/rehacer de un paso que sobrevive al reabrir.",
      "Genera directamente en nodos del lienzo y encola selecciones mediante el servicio de workbench existente, con progreso, reintentos, pausar/reanudar, detener, detener al fallar y trabajos en espera restaurados en pausa al reabrir.",
      "Trabaja con salidas en una vista previa más grande con paginación, abrir/guardar/mostrar en carpeta/copiar ruta, dimensiones de imagen y duración de video, exportación por lotes con el título del nodo e importación, combinación y exportación JSON de tableros completos.",
      "Los documentos del lienzo se guardan en host-core schema v31 con comprobación optimista de revisión; los archivos ausentes de la biblioteca se vuelven marcadores, el historial de deshacer y las colas pendientes se guardan por lienzo y la ruta de 500 nodos evita búsquedas lineales repetidas.",
      "Los hosts SSH de Windows pueden autenticarse con contraseña mediante un ayudante askpass ejecutado por el binario de la app; el secreto solo vive en un archivo 0600 efímero y nunca aparece en la línea de comandos SSH.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "La línea de métricas del Host en Connections ahora se actualiza cada diez segundos mientras el enlace está abierto, para que la cola, las aprobaciones pendientes y el RSS no queden congelados.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Un interruptor de emergencia remoto a nivel de Host: crear `remote-control.disabled` en el directorio de datos remoto cancela turnos en cola, corta las conexiones activas y rechaza las nuevas; los turnos en curso y las sesiones locales siguen. Borra el archivo para reactivar.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "La tarjeta Connections muestra la instantánea operativa del Host emparejado —clientes, sesiones, turnos en cola, aprobaciones pendientes y RSS— y la borra al caer el enlace.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Los detalles del plugin marcan una versión firmada del catálogo con una insignia Signed y explican que el host verifica la firma antes de instalar.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Los paquetes del mercado pueden llevar una firma Ed25519 del publicador. El host la verifica antes de descargar y fija la clave del publicador en la primera instalación firmada; un cambio posterior de clave o una actualización sin firma se rechazan. Schema sin cambios.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Los límites de permisos remotos ahora se aplican en la puerta de herramientas: el turno duradero congela su modo efectivo y un valor más amplio nunca puede ampliar la ejecución. Schema v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Borrar un mensaje en una sesión larga ocurre dentro de host-core, sin enviar el resto de la transcripción contra el límite de 64 MiB de la petición al host.",
      "El menú de la fila de proyecto mide su altura antes de colocarse, así que el último elemento queda dentro de la ventana.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Las compilaciones del APK prueban primero espejos de Maven Central para que un runner CI compartido no pierda el APK por HTTP 429.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Los procesos host de plugins ahora se ejecutan bajo el modelo de permisos de Node: se deniegan escrituras directas, procesos hijos, workers y addons nativos; las capacidades siguen pasando por el broker del host.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code y OpenCode ya transmiten sus respuestas, reanudan su sesión guardada y registran el uso de entrada/salida/caché en el transcript.",
      "OpenCode ahora lee el texto real de la parte y los campos de tokens de step_finish, en vez de descartarlos.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code y OpenCode ya pueden ejecutarse como sesiones de worktree de primera clase junto a Codex, con el mismo transcript, búsqueda, exportación y Stop.",
      "Las respuestas de Codex se transmiten al transcript mientras corre el turno, y el adaptador rechaza versiones de CLI no soportadas.",
      "Los worktrees pueden aplicar sus cambios al proyecto sin confirmar; los conflictos nombran los archivos y dejan el checkout listo para corregir.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex ahora es un runtime de sesión de primera clase: crea una tarea Codex en un worktree, conserva el hilo entre reinicios y ve ambos lados de cada turno en el transcript normal. Schema v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Las conversaciones de revisión de Codex en worktrees ahora sobreviven al cierre del diálogo y al reinicio, con una acción para borrarlas. Siguen separadas del transcript principal.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "La revisión de Codex en worktrees ahora admite preguntas de seguimiento en el mismo hilo. La conversación queda en el diálogo y no se guarda.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "La revisión de worktree puede ejecutar una pasada de Codex única y de solo lectura en el checkout. No puede editar archivos y el resultado queda en el diálogo.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "El diálogo de worktree puede fusionar con un commit normal `--no-ff` además de squash; los conflictos se abortan antes del commit del proyecto.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "Ajustes detecta los ejecutables instalados de Claude Code, Codex y OpenCode con un handshake solo de versión; no se habilitan prompts ni herramientas.",
      "Los metadatos de worktree huérfanos se pueden olvidar explícitamente; la acción no borra directorios y se niega si el checkout reaparece.",
      "La rama base del worktree puede ser una referencia remota como origin/develop; la comprobación de merge compara el nombre de rama real.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Cada proyecto puede elegir una rama base local para tareas aisladas; vacío usa la rama actual y una rama desconocida se rechaza antes de escribir la sesión.",
      "Las sesiones aisladas se marcan con su rama de worktree en la lista y el cajón del teléfono, sin controles de merge o descarte.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Los archivos `.env` y `.env.local` copiados ahora se añaden a la lista de exclusión del worktree, por lo que checkpoint y squash merge no pueden confirmarlos. El E2E real de Electron verifica que llegan al checkout pero no al commit de fusión.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Copia `.env` y `.env.local` al checkout de una tarea aislada cuando se solicita desde el diálogo de worktree. La lista fija rechaza enlaces simbólicos, limita los archivos a 256 KB y no sobrescribe un archivo existente.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "El estado, diff, merge, discard y prepare de worktree ahora llegan al handler RPC del host; antes de este arreglo la UI respondía method not found después de crear el worktree.",
      "Se añade un E2E real de Electron para el flujo de worktree: crear una sesión aislada, mostrar el diff, fusionarla y verificar que se elimina el checkout.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "La preparación automática de worktrees ahora se limita a Node, Cargo y Go; los instaladores de Python siguen en la ruta manual del checkout, para que la acción de un clic no ejecute código de backend de compilación.",
      "Un proyecto no puede activar el worktree aislado por defecto hasta que se cargue una rama git; los proyectos ya activados todavía pueden desactivarlo.",
      "El diálogo de revisión del worktree ahora acepta un mensaje de commit squash opcional en lugar de usar siempre el valor predeterminado del host.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "Las tareas nuevas pueden ejecutarse en un worktree git aislado: revisa el diff, abre el checkout, instala dependencias y luego fusiona con un único commit squash o descarta el worktree.",
      "Un proyecto puede usar worktrees aislados por defecto para sus tareas nuevas; las sesiones aisladas se marcan en la barra lateral y en la tarjeta flotante.",
      "Un checkout nuevo puede instalar dependencias desde una lista fija de lockfiles con los scripts de ciclo de vida de Node desactivados; los tipos de proyecto no compatibles siguen siendo manuales.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "El aviso de conexiones ahora tiene un margen interior real: el icono, el texto y el botón de acción ya no tocan los bordes.",
      "La fila de temas integrados ahora se ajusta en varias líneas en lugar de ocultar su barra de desplazamiento; todos los temas siguen visibles y se pueden pulsar, incluso en ventanas estrechas.",
      "Cinco paletas integradas nuevas — Sea Salt, Celadon, Graphite, Dusk e Indigo — llevan la cuadrícula a doce entradas y llenan el lado vacío de la fila.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "La biblioteca de skills ahora cuenta cada uso y puede archivar, bloquear y fijar una skill sin mover sus archivos. El bloqueo impide editar el contenido, el archivo la retira del catálogo activo y fijarla la mantiene arriba.",
      "Cada edición de una skill conserva el documento anterior. La nueva reversión de un paso lo restaura, y el menú de Ajustes reúne estas acciones.",
      "Importar paquetes de skills es más seguro: crear, editar, importar y escribir recursos del paquete rechazan credenciales incrustadas; los recursos JavaScript/TypeScript se analizan antes de aceptarlos en busca de ejecución local, carga dinámica y `process.env`.",
      "Las escrituras de SQLite ahora esperan con un límite; las repoblaciones grandes se reanudan donde se detuvieron tras un reinicio, en lugar de empezar de cero.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "Una respuesta que empieza a repetirse se detiene ahora en la repetición. La parte que no era un bucle permanece en la transcripción y el turno termina con un error reintentable, en lugar de gastar el presupuesto de salida hasta el final.",
      "Las vistas previas de Bash conservan ahora tanto el principio como el final de un resultado largo. Solo recortan en límites UTF-8 válidos, y el marcador indica cuántos bytes se perdieron dentro de una línea recortada, así que un resultado de aserción o un mensaje de error ya no se descartan mientras el aviso dice que no se omitió nada.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "La página de información del teléfono vuelve a mostrar una sola entrada de actualización. La fila de escritorio también se dibujaba allí, donde electron-updater no existe: solo podía avisar de que ese paquete no instala actualizaciones.",
      "La actualización del teléfono ahora se descarga antes de pulsar: el APK llega a la caché en cuanto aparece una versión más nueva, e instalar solo entrega el archivo terminado al instalador del sistema.",
      "Una descarga fallida ya no imprime el error de transporte. «download-failed:timeout» pasó a ser la frase que la fila ya tenía para una página de versiones inalcanzable.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "Dos canales más: Yuanbao y Raft, ambos en los dos sentidos. Ya funcionan veintisiete de los treinta y tres candidatos.",
    "Yuanbao habla protobuf sobre un WebSocket: una conexión, un saludo firmado, un acuse por cada trama, y su bucle corre en el Host junto al lado del envío, así que el protocolo se escribe una sola vez.",
    "Raft es el de sondeo: el Host consulta un lote acotado de la bandeja, responde a lo que encuentra y confirma el cursor del lote solo después de entregar. Sus envíos son los únicos fuera del libro de entregas, porque el servicio no publica una ruta HTTP para publicar.",
    "Corregido un fallo de arranque que podía tumbar la ventana entera: Main calcula su propio directorio en vez de depender del shim por fragmento del empaquetador, que un grafo de fragmentos distinto podía omitir en silencio.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "Dos canales más: BlueBubbles para iMessage a través de un Mac, y SimpleX a través del daemon que ejecutas — recibiendo y enviando.",
      "BlueBubbles es el puente que los clientes de iMessage ya usan: el servidor corre en un Mac con sesión en Mensajes, y este equipo es su cliente. Una respuesta se reconoce como eco del puente y nunca se relee como orden.",
      "SimpleX es el primer canal que habla solo por WebSocket en ambas direcciones: el daemon posee la identidad, así que no hay URL pública ni credencial que guardar.",
      "El capítulo de mensajería de la especificación de ajustes ya dice lo que se entregó: 25 canales, los esquemas de firma del receptor compartido y los envíos condicionales (las 48 horas de WeChat, el cupo mensual de QQ, la regla de escribir primero de WhatsApp, la hora renovable de Graph).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "Diez canales nuevos — Feishu, apps de WeCom, LINE, SMS de Twilio, Google Chat, Microsoft Teams, WhatsApp Cloud, cuentas oficiales de WeChat, bots de QQ y Microsoft Graph — recibiendo y enviando.",
      "Un receptor de llamadas compartido los sostiene todos: una plataforma aporta solo su comprobación de firma y su proyección, así que la ventana de repetición, la deduplicación duradera y el límite de cuerpo se escriben una vez en lugar de diez.",
      "La suscripción de Microsoft Graph se renueva sola: vive una hora, se extiende a los cuatro quintos y se recrea cuando la plataforma dice que ya no está.",
      "Cada nombre de la lista de plataformas dice ahora lo que realmente hace: los canales que funcionan se pueden configurar, y los que no, indican qué falta.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Abrir una conversación en el teléfono ya no deja la lista de conversaciones encima; la conversación cubre la lista, como debe hacer un nivel más profundo.",
      "La transcripción del teléfono renderiza markdown: títulos, listas, código y citas se leen formateados en vez de como almohadillas y comillas invertidas.",
      "Cada conversación se puede renombrar o eliminar desde el teléfono, y ambas cosas ocurren en el equipo mediante session/rename y session/delete, recargando luego la lista.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Abrir una conversación larga en el teléfono ahora pide al equipo sus 200 mensajes más recientes en vez de todo el historial, porque la capa HTTP ya pasa los parámetros de consulta a la operación.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "Las dos filas de emparejamiento vuelven a una sola línea: el campo y el token ocupan el espacio libre, el botón conserva su ancho al final y un token largo termina en puntos suspensivos en lugar de una columna de fragmentos.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "Ahora se puede empezar una conversación desde el teléfono: la pantalla de conversaciones de un equipo tiene una acción Nueva que crea la sesión allí con los modelos predeterminados de ese equipo.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "Las filas de emparejamiento se apilan: el campo del nombre del dispositivo tiene borde propio y se reconoce como campo, y los botones quedan al final de la fila en vez de quedar apretados dentro.",
      "El código de emparejamiento mide 132px: se escanea desde un teléfono junto a la pantalla y deja respirar los ajustes de al lado.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "El teléfono ya se actualiza solo. Los ajustes preguntan a la página de versiones por la compilación más reciente y, si la hay, la descargan y abren el instalador del sistema.",
      "Los botones del acceso remoto mantienen su texto en una línea; una columna de control estrecha partía la etiqueta entre caracteres.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "Un turno que se detiene a preguntar ahora también pregunta en el teléfono: la tarjeta muestra las decisiones que ese equipo acepta de verdad, y la respuesta vuelve directo al turno en curso.",
      "Una respuesta se ve mientras se escribe en vez de llegar en un bloque al terminar, porque el teléfono lee los elementos en vivo del host y no solo el historial ya asentado.",
      "La salida de una herramienta es una línea discreta con el nombre de la herramienta, y los mensajes de sistema del host se quedan en el equipo en lugar de aparecer como prosa en la conversación.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "La página remota del teléfono son ahora tres pantallas en vez de una columna larga: los equipos, las conversaciones de ese equipo y una conversación. Atrás sube un nivel, no sale.",
      "El emparejamiento toma el enlace que copia el equipo: un pegado lleva la dirección y el token, un código escaneado empareja en el mismo toque, y escribir ambos a mano sigue a un interruptor de distancia.",
      "Un equipo con miles de conversaciones ya no coloca todas las filas a la vez: el teléfono muestra el principio, filtra mientras escribes y crece al desplazarte.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "El acceso remoto sobrevive a un reinicio del equipo. Un listener que dejaste encendido vuelve al arrancar y sigue reintentando mientras la red aún está subiendo, en lugar de dejar al teléfono marcando un puerto donde nadie responde.",
      "La página remota del teléfono se rehízo. Un equipo es una tarjeta; al abrirla lista sus conversaciones, y una conversación abierta muestra el historial y permite seguir hablando en ella.",
      "Un equipo inalcanzable ahora dice qué revisar, en vez de imprimir los puertos y los milisegundos de la capa de socket.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "El centro de apariencias ahora es una galería: cada tema se muestra sobre la superficie que pinta de verdad, y detrás del selector corre un fondo animado en vez de una imagen fija. Editar, importar y borrar viven en su propia tarjeta, así que un tema ya no es un nombre que haya que recordar.",
      "Un proyecto de fondo animado puede ser una escena o una página web, y se convierte en fondo de tema directamente: desde una carpeta, desde un ZIP o arrastrándolo a la ventana. Los proyectos sin fotograma de vista previa lo obtienen al importarse, de modo que cada tarjeta muestra la superficie que va a pintar.",
      "Cinco fondos animados seleccionados vienen con la app, con sus autores acreditados al lado.",
      "La app del teléfono termina una respuesta larga en segundo plano en lugar de perderla al cambiar de aplicación, y una tarea programada ya abre a su hora en vez de minutos después.",
      "El primer arranque en Android se explica en tres pantallas: notificaciones, permanecer despierto mientras corre una tarea y horas exactas de programación. Cada una muestra lo que el sistema permite ahora mismo y todas se pueden saltar.",
      "La apariencia 千凝 (zorro) se ha retirado.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Redacción saliente, desactivada por defecto. Cuando está activa, una petición que llevaría una clave de API, una cadena de conexión o un número de identidad llega al modelo con un marcador tipado, y un teléfono llega como otro número de la misma forma: no hay nada a lo que el modelo pueda reaccionar, y el valor real se restaura antes de leer la respuesta. Una reescritura fallida hace fallar la petición en lugar de enviarla sin filtrar.",
      "La fila bajo el interruptor indica cuántos valores hay guardados y permite borrarlos. Borrar es inmediato, no se puede deshacer y no reescribe mensajes que ya muestran un sustituto.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Tres formas nuevas de entrar en la mensajería que no son otro adaptador de chat. Signal conecta un canal cifrado donde la regla sobre quién puede hablar es del producto, no del transporte. Un endpoint local de mensajería acepta un token que es toda la identidad, para que la automatización sin cliente de chat pueda abrir una sesión. Y un webhook entrante compartido da a cada plataforma compatible una dirección pública, `/webhooks/<platform>`, firmada con marca de tiempo e id de entrega y respondida antes de que empiece el turno, para que una respuesta lenta no pierda un mensaje.",
      "Visualizaciones en línea: un agente puede dejar un artefacto acotado —HTML, SVG, JSON, CSV o texto— en la transcripción como una tarjeta. Viene desactivado y la vista previa corre en un sandbox sin scripts y sin acceso a la app. Un segundo interruptor permite los scripts del propio artefacto —sigue siendo un origen opaco, sigue sin red—, y Guardar como visual conserva una respuesta terminada como artefacto sin pedirle al modelo que la escriba otra vez.",
      "Las skills ahora se entregan, no solo se anuncian. El catálogo está agrupado, cada descripción cabe en un presupuesto de 120 caracteres y una coincidencia léxica conservadora puede precargar como mucho un cuerpo con el primer mensaje. Un grupo cuyos miembros dependen todos de un modelo sin configurar desaparece de la lista, y `pnpm skills:usage` informa los conteos locales de carga que convierten la próxima poda en una cuestión de evidencia.",
      "Un turno solo se aborta cuando el aborto fue aceptado. Una cancelación que falló, expiró o fue rechazada antes cerraba el turno como detenido mientras el trabajo seguía; ahora el cierre sigue a la respuesta, y una petición fallida termina con su propio código de error. Abortar una sesión que la runtime no conoce ya no informa éxito por no hacer nada.",
      "La búsqueda web alojada vuelve a correr sobre el kernel 1.4.0. pi-ai 1.4.0 eliminó la herramienta de servidor del proveedor, así que la runtime restaura los bloques de búsqueda, su replay y el enlace del adaptador mediante hooks públicos en vez de parchear el adaptador. La misma actualización corrige el corte del stream de Responses tras su evento terminal y el plegado de pensamiento entre modelos al restaurar una sesión.",
      "Correcciones menores. La pregunta al salir pertenece a la app y ahora también aparece desde la bandeja. Un endpoint propio compatible con OpenAI ya no recibe `reasoning_effort` que nunca declaró admitir.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-19",
    highlights: [
    "Nueve canales de mensajería conectan ahora la aplicación con servicios reales, y lo hacen en ambos sentidos: Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy y el correo envían la respuesta de un turno y reciben el siguiente mensaje, sobre un transporte que el producto habla de verdad y no sobre un webhook que solo conoce resúmenes. Una credencial nunca forma parte de un registro guardado: se escribe en el almacén de secretos del host bajo su propia referencia, y apagar un canal borra su configuración pero deja el token donde estaba. La página enumera las treinta y tres plataformas que cubre el catálogo del producto; las veinticuatro que esta versión todavía no puede ejecutar dicen qué clase de trabajo les falta — una conexión saliente permanente, un endpoint de callback público, un sondeo o un puente local, un transporte que no es un canal de chat, o la aprobación de la plataforma —, porque «no compatible» sin el motivo no es un dato con el que nadie pueda actuar.",
    "Ochenta y tres habilidades vienen dentro de la aplicación, antes eran tres, y la aplicación las descubre en el directorio de recursos en lugar de una lista mantenida a mano, así que una habilidad instalada es una habilidad ofrecida. Cubren el trabajo para el que el producto se usa de verdad: documentos que alguien le entrega, imágenes y sonido, leer un sistema y averiguar por qué se rompe, y mantener un producto que usted no escribió. Cada una lleva una nota de procedencia, verificada en CI, en lugar de texto ajeno sin origen declarado.",
    "Una sesión remota es ahora tan completa como una local. Su terminal viaja por el relay, su espacio de trabajo se resuelve en el host al que pertenecen los archivos, y la conexión vuelve sola tras una caída: las sesiones y terminales que se estaban viendo se vuelven a suscribir desde el cursor que cada flujo mantiene, en vez de reproducir un atraso que el escritorio nunca tuvo. Las herramientas del escritorio también se retransmiten a una sesión remota, con un rechazo deliberado: una herramienta de plugin que necesita el espacio de trabajo o el sistema de archivos se rechaza porque las dos máquinas no comparten ninguno, y el motivo llega al cliente en lugar de perderse. Una herramienta que falla es una herramienta que falla, nunca un turno fallido.",
    "Quién puede actuar sobre una sesión es ahora un hecho que el host impone, no un rol que un llamador pueda reclamar. Las sesiones llevan propietario, y una operación dirigida a una sesión se admite una sola vez en la ruta que comparten todos los llamadores: se permite cuando el principal tiene el rol owner o es ese propietario; una sesión sin propietario registrado se alcanza mediante el rol owner, así que toda sesión existente se comporta exactamente como antes. Por el camino se reprodujeron y cerraron dos agujeros reales: las operaciones de turno y de aprobación resolvían su sesión desde un índice en memoria que inventaba estado para cualquier id, y una reconexión de terminal se autorizaba contra la sesión que el llamador nombraba y no contra aquella a la que pertenece el terminal. El protocolo remoto no ganó ninguna operación, parámetro ni código de error, y los dos restos que quedan están escritos como aceptados en vez de darse por cerrados.",
    "Los ajustes dejaron de describir dos veces la misma máquina. Conexiones y hosts remotos eran dos capas de lo mismo — dónde puede trabajar el agente y si nuestra runtime de host se ejecuta allí —, así que ahora hay una tarjeta por máquina: un solo flujo para añadir, un borrado que dice qué quitó y el estado de conexión en vivo en la misma fila. La sincronización en la nube salió de la navegación sin borrarse. La página de mensajería es su propio asunto y declara tres cosas que fallan por tres motivos distintos — activado, todavía falta configuración, la pasarela está en marcha —, cada una derivada del estado guardado y no inferida de las otras, que es lo que impide que un canal parezca sano porque el bucle de un vecino esté vivo por casualidad.",
    ],
  },
  {
    version: "0.20.0",
    date: "2026-10-10",
    highlights: [
    "El registro de la biblioteca ahora indica qué proveedor produjo una imagen, y no solo qué modelo. Varios proveedores pueden servir el mismo nombre de modelo, así que una fila que solo decía «gpt-image-1» no podía decirle de qué suscripción salió la imagen que estaba mirando, y volver a ejecutarla era adivinar. El proveedor se registra en el momento en que se acepta la solicitud, que es cuando de verdad se conoce: una solicitud rechazada o fallida no registra proveedor, porque en ese punto no se resolvió ninguno. Las filas antiguas quedan intactas y siguen mostrando solo el modelo, exactamente como antes.",
    "Las filas de imagen ahora empiezan con una copia pequeña de la imagen en lugar de decodificar el archivo a tamaño completo. Escribir esa copia en el momento en que la imagen llega mantiene barato el historial: la fila carga una imagen de 64 píxeles y no una de varios megabytes, y abrir la biblioteca ya no significa decodificar cada imagen a tamaño completo. La copia la escribe el mismo proceso que escribe la imagen, queda junto a ella dentro de la biblioteca, se elimina con ella y es solo decoración: una fila sin copia recurre simplemente a la imagen misma.",
    "Las filas de clip ahora muestran una imagen, tomada del propio clip. Un clip terminado no tenía ninguna, porque nada ponía un fotograma en el disco, aunque la aplicación pueda decodificar uno para reproducirlo: el fotograma se toma ahora al terminar la ejecución y se guarda junto al clip dentro de la biblioteca, de modo que recorrer el historial le dice cuál es cuál sin abrir ninguno. Un clip sin fotograma conserva la fila sencilla que siempre tuvo: sin imagen rota y sin marcador de posición.",
    ],
  },
  {
    version: "0.19.0",
    date: "2026-10-09",
    highlights: [
    "Un prompt de conversación puede guardarse una vez y reutilizarse en cualquier parte. Reescribir la misma persona en cada conversación nueva era la fricción, así que el editor de prompts ahora incorpora un estante de prompts guardados: se nombra el texto que se está editando y después se elige uno del estante para rellenar el editor, en la conversación actual o en una nueva. El estante no es a propósito un segundo ámbito de persona: guarda el texto de origen en el almacén clave-valor que el host ya tiene, aplicar uno solo rellena el borrador del diálogo, que luego se guarda como prompt de esa conversación, y nunca se aplica nada por su cuenta a una conversación.",
    "Una instalación nueva sigue el tema del sistema en lugar de abrirse en oscuro sobre un escritorio claro. Sin preferencia guardada la interfaz ya seguía al sistema operativo, pero el objeto de ajustes predeterminados del host le entregaba “dark”, así que el respaldo nunca se ejecutaba y lo que una instalación nueva obedecía era el oscuro. Ahora el valor por defecto pide “system”, y el primer fotograma lee la preferencia del propio sistema en vez de fijar el oscuro, de modo que un escritorio claro ya no muestra un destello oscuro antes de que se haya guardado nada. El oscuro sigue siendo la paleta sobre la que está diseñada la interfaz; una instalación que ya guardó un tema queda intacta, que es lo que significa un valor por defecto.",
    "La biblioteca de medios se puede gestionar, y un render que falla ahora dice por qué. Cada fila del historial lleva su propio control de eliminación, la cabecera de la lista lleva vaciar y abrir carpeta, además de cuántas entradas se conservan frente al límite, y cada eliminación se confirma dos veces y acaba en la papelera del sistema operativo en lugar de borrar algo que se pagó. Una ejecución fallida o cancelada registra su código de error y se lee como una frase en vez de una línea en blanco, las filas de imagen empiezan con una miniatura de 32 px de su primer resultado correcto, y ninguna fila apunta ya una vista previa a un archivo que nunca se escribió.",
    "El borrador de composición sobrevive a un cambio de página y a un reinicio. El prompt y los parámetros son trabajo del usuario, y describir la misma escena por segunda vez porque un cambio de página la descartó era una pérdida que la propia aplicación eligió aceptar: el estado vive ahora en el almacenamiento local junto al resto del estado puro de la interfaz, un registro bloqueado o corrupto se lee como ningún borrador en vez de impedir que la página se abra, y las dos capacidades mantienen borradores separados, así que cambiar de pestaña nunca lleva el prompt de un lado al otro.",
    "Un vídeo terminado se reproduce en la página donde se creó. La interfaz no puede leer una ruta de archivo, así que la biblioteca se le sirve mediante un esquema de recursos confinado: solo una ruta relativa a la raíz de la biblioteca cruza la frontera, cada petición se resuelve segmento a segmento rechazando `.` y `..` antes de unir, la ruta real se comprueba de nuevo tras encontrarla para que un enlace colocado dentro de la biblioteca no pueda apuntar de vuelta fuera, y se responden rangos de bytes para que buscar funcione. Los recursos de skin y de plugins conservan sus propios esquemas.",
    ],
  },
  {
    version: "0.18.1",
    date: "2026-10-08",
    highlights: [
    "La página del banco de medios se dividió en la página y las vistas parciales que compone, para mantenerse dentro del presupuesto de módulos del repositorio. Su aspecto y su comportamiento no cambian.",
    "Las especificaciones de generación de vídeo y del banco de medios ya tienen su versión en chino y figuran en el índice de especificaciones, así que la comprobación de documentación vuelve a pasar.",
    "Es un parche sobre 0.18.0, que salió con una comprobación de documentación fallida y una página por encima del presupuesto. Los instaladores se generan a partir de esta versión.",
    ],
  },
  {
    version: "0.18.0",
    date: "2026-10-08",
    highlights: [
      "El banco de medios genera imágenes y vídeo desde una sola página sin abrir una conversación: elige el modelo, pide hasta cuatro resultados y listo.",
      "La resolución ofrece una opción inteligente que no envía tamaño alguno, así que el proveedor no puede cobrar una escala mayor que la elegida. La proporción y la resolución son independientes, y cada una puede volver al valor del proveedor.",
      "Cada resultado terminado se guarda en la biblioteca de la aplicación: el historial sobrevive a un reinicio y el material es tuyo — previsualízalo, guárdalo como… o muéstralo en la carpeta.",
      "Un servidor local compatible con OpenAI se marca como local y sus modelos se ofrecen para imagen y vídeo. El vídeo admite un primer y un último fotograma, hasta cuatro clips, hasta 15 segundos y resoluciones de hasta 4K.",
    ],
  },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Todos los comandos que el cuadro de mensaje puede invocar llevan etiqueta, no solo las habilidades. Al escribir `/compact`, un comando de complemento o un comando de extensión, el borrador se quedaba con texto normal y el historial con un chip sin etiqueta, así que un comando que el agente sí ejecutaría se veía igual que una frase escrita por ti. Ahora el token del borrador, el chip del historial y la fila del menú `/` llevan las mismas tres partes —una insignia de tipo localizada, el título del comando y el `/name` exacto— y cada tipo tiene su propio acento, de modo que un comando de la app, uno de complemento, uno de extensión, una habilidad y una plantilla se distinguen de un vistazo. Una única tabla de etiquetas alimenta las tres superficies, así que el mismo comando no puede etiquetarse de dos maneras.",
          "Las habilidades incluidas llevan nuestro propio nombre: `pi-desktop/imagegen` y `pi-desktop/plugin-development` ahora son `qianning/imagegen` y `qianning/plugin-development`. El id de una habilidad es también el nombre del comando y queda guardado en los turnos ya enviados, así que ambos siguen resolviendo: el catálogo solo lista el actual y un id antiguo se mantiene como alias de búsqueda, de modo que un turno enviado antes del cambio de nombre se sigue etiquetando correctamente.",
          "Los comandos propios se nombran en el idioma de la interfaz en lugar de con las cadenas en inglés del host: `/new`, `/compact`, `/agent-mode`, `/plan-mode` y `/goal-mode` muestran un título localizado, y su categoría se lee como el `Sesión` / `Session` localizado. Un título que solo repite el nombre del comando se imprime una vez, y el cuerpo desplegado de una plantilla, cuyo texto es contenido del prompt y no un nombre de comando, conserva su chip normal con ajuste de línea.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "Una skill invocada en mitad de una frase es una skill. `继续/qn-novel-write` —sin espacio antes de la barra— parecía texto normal, el menú de comandos no se abría y el turno salía como prosa, porque el menú, el borrador y el análisis al enviar decidían cada uno qué contaba como comando. Ahora una sola regla responde a esa pregunta en todas partes: una barra en cualquier punto del borrador es un comando, la puntuación china y de ancho completo cierra la palabra anterior, una URL (`https://…`), una ruta de unidad de Windows y un `@path` siguen siendo texto normal, y un nombre de skill más largo sigue ganando a un prefijo más corto. La skill invocada se dibuja en el borrador como su propio token —insignia localizada, título de la skill, el `/nombre` exacto— y se etiqueta igual en el historial una vez enviado el turno.",
          "Salir de la aplicación y la pregunta que aparece al cerrar una ventana ya no abren un cuadro de mensaje nativo que no se parece en nada al producto. Ambas preguntas se hacen ahora a la ventana activa y se dibujan con la superficie de diálogo del propio producto —tarjeta redondeada, botón de confirmación en el color de marca, cancelar como opción segura— y el diálogo nativo se mantiene como respaldo cuando ninguna ventana visible puede responder: sin ventana, contenido destruido, una sonda automatizada, una ventana oculta o minimizada, un envío fallido o veinte segundos de silencio; entonces la tarjeta de la aplicación se retira para que una pregunta ya asumida no pueda responderse con un clic vacío. Solo la ventana principal puede resolver una solicitud, de modo que una respuesta obsoleta no puede cerrar la aplicación.",
          "Una sesión que delegó una sola parte de un trabajo en serie ya no se detiene a sí misma. La espera ya era no bloqueante, pero el agente actuaba como si no lo fuera: se detenía hasta que el delegado informara, así que un subagente de larga duración parecía una sesión colgada. Las reglas de delegación ahora exigen que siga avanzando el resto de la solicitud, que espere solo donde su siguiente paso depende de verdad de ese informe, y que consulte a un subagente a través de la lista de tareas en lugar de bloquearse esperándolo.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "En Windows, una ejecución de desarrollo se identifica ahora con su propio id de aplicación y no con el de la app instalada, así que una copia del código ya no puede quedarse con el botón y el icono de `QianNing Agent` en la barra de tareas.",
          "Versión de mantenimiento: el ejecutor de pruebas del espacio de trabajo recorre las suites de todos los paquetes e informa de todos los fallos en lugar de detenerse en el primero, y las suites de ciclo de vida de procesos y de puntos de control en streaming esperan el estado real y no un presupuesto de tiempo fijo, de modo que un equipo cargado ya no informa de fallos que no existen.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "El producto se llama `QianNing Agent` en todos los idiomas y regiones. `千凝` es la desarrolladora — la persona, cuyo seudónimo es `QianNing` — y también da nombre a dos funciones que conservan el suyo: el acompañante de escritorio `千凝狐` / `QianNing Fox` y el tema predeterminado `千凝主题`.",
          "El prompt integrado ahora presenta al agente como un agente general que se ejecuta en tu propio ordenador — leer y escribir archivos, ejecutar comandos, obtener páginas, trabajar con documentos y datos — en lugar de un agente de programación, y nunca como algo que vive dentro de otra aplicación.",
          "Una nueva sección `## Scope` encabeza el prompt integrado para que el agente deje de reducir su alcance a la programación, y `## Following the codebase` ahora solo se aplica cuando el trabajo implica realmente una base de código.",
          "`## Verification` pide lo real — ejecútalo, abre lo que escribiste, vuelve a leer el resultado — en lugar de tratar una compilación o una prueba como la única prueba válida.",
          "Los README y la documentación en chino nombran el producto `QianNing Agent` de forma coherente, y la lista de secciones del prompt integrado se corrigió de seis a siete.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "El prompt de sistema integrado ahora se organiza en seis secciones con nombre — acuerdo de trabajo, tono y formato, seguir el código, uso de herramientas, seguridad y verificación — en lugar de un bloque plano de reglas: las respuestas empiezan por el resultado, las referencias al código se leen como `path/to/file.ts:42` y se pide al agente que verifique con un comando real en vez de deducir el éxito de un diff.",
          "Cada sesión lleva la identidad del producto, ya corra la persona integrada o una propia: cuando el agente escribe en chino usa 千凝 y nunca translitera el nombre latino, mientras que el código, los identificadores, los comentarios y los mensajes de commit siguen en inglés.",
          "Las herramientas de capacidad del propio host ahora llegan al modelo: `Computer` y `Connection` se reflejan desde el catálogo del host antes de cada prompt, de modo que el interruptor de Ajustes surte efecto en el mensaje siguiente en lugar de en la sesión siguiente, y en los modos Plan y Goal siguen siendo de solo lectura.",
          "La tarjeta de Conexiones en Ajustes incorpora una fila de destinos que salta directamente a la página de Conexiones, y el interruptor de acceso del agente ahora se llama como lo que realmente controla.",
          "Volver a explorar la raíz del proyecto funciona en Windows otra vez: la comprobación de contención fijaba un separador `/` y por eso rechazaba cada subdirectorio; ahora usa el separador y las reglas de mayúsculas de la propia plataforma.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Los destinos SSH guardados por fin tienen un editor de verdad: la página vuelve a desplazarse, el diálogo es opaco y las tres vías de acceso — la configuración ssh del sistema, un archivo de identidad o una contraseña guardada — se ofrecen en paralelo.",
          "Un archivo de identidad se elige con un diálogo nativo y el editor solo muestra su nombre: la ruta completa nunca aparece en pantalla, y un valor que trae material de clave se rechaza antes de poder guardarse.",
          "Los valores por defecto de la conexión vienen prellenados con los límites del propio host (60 000 ms de tiempo de espera, 256 KiB de salida, 64 KiB de flujo), y un campo vaciado vuelve al valor por defecto en lugar de fallar al guardar.",
          "La delegación muestra su cara: la fila Task marca el tiempo transcurrido y nombra el modelo en el que corre, y una franja sobre el compositor lista cada subagente que sigue trabajando — pinchar una fila salta a su tarjeta.",
          "Cuando el turno del agente principal termina mientras los subagentes siguen trabajando, sus informes concluidos se entregan automáticamente y el agente reanuda (resume-after-idle).",
        ],
      },
  {
    version: "0.16.2",
    date: "2026-10-05",
    highlights: [
      "Destinos SSH guardados: apunta la app a un host, consulta su clave de host antes de que se le envíe nada y deja que el agente ejecute comandos allí — el agente nunca puede crear ni ampliar una conexión, y cada comando que ejecuta queda escrito en un rastro de auditoría.",
      "El control del escritorio llega desactivado: leer la pantalla y mover el puntero siguen sin estar disponibles hasta que tú los actives en Ajustes, y cada uno informa su propio código de error cuando la plataforma lo rechaza.",
      "La vista de uso lee tu gasto por proyecto, por periodo del calendario y por lo que se espera a continuación, y el presupuesto de un mes ahora puede limitarse desde el mismo panel.",
      "Las herramientas instaladas a través de MCP ahora piden aprobación antes de ejecutarse, igual que ya lo hacen las herramientas de shell y de archivos.",
      "En el historial del chat, una respuesta en streaming ya no desplaza el diseño mientras se renderiza, un prompt reenviado o editado se concilia con el que ya está en pantalla en lugar de aparecer dos veces, y las copias de una sesión se agrupan en una sola entrada.",
    ],
  },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Los menús y selectores que se abren desde un botón ahora crecen desde ese botón: los menús de ajustes, los de proyectos y complementos, y los selectores de modelo y razonamiento del cuadro de texto se escalan desde la esquina más cercana al control que los abrió, esté donde esté en la pantalla.",
      "Un toque ya no deja un resaltado de hover pegado a él, y los controles compactos se hunden ligeramente mientras se pulsan y vuelven suavemente al soltarlos.",
      "Si tu sistema pide movimiento reducido, la aplicación ahora lo respeta en todas partes: las últimas animaciones en bucle — el brillo de la mascota, el punto y el indicador giratorio de grabación de voz, un parpadeo de aviso, los anillos de recarga y un interruptor ocupado — se detienen en lugar de repintarse en cada fotograma.",
      "Un paso de la lista de primeros pasos ahora asienta su marca con un pequeño halo, y una lista completada se desvanece en lugar de desaparecer.",
      "En el tema oscuro, la píldora de modo del cuadro de texto ya no se lee un tono más oscura que el botón de icono que tiene al lado.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "En el tema claro, el botón de enviar deshabilitado ahora se ve deshabilitado: antes era idéntico al habilitado, así que no había forma de saber si un mensaje podía enviarse.",
      "El cuadro de entrada ahora se eleva y profundiza su sombra mientras escribes en él, tanto en el tema claro como en el oscuro; ese estado de enfoque nunca llegaba a la pantalla.",
      "La píldora de modo y los iconos de la barra del cuadro de entrada se aclaran al pasar el cursor, en ambos temas, en lugar de mantener su tinta en reposo.",
      "Los gráficos de uso dan a cada serie su propio color y a la leyenda el total y la proporción de cada una, así que entrada, salida y caché se distinguen de un vistazo y no por el grosor de la línea.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "La vista Hoy de la página de uso muestra el día hora a hora en lugar de un único punto: una curva sobre tus horas activas con valores en el eje, marca del máximo y una lectura que sigue al puntero, además de los recuentos exactos de cada periodo.",
      "Cuando un periodo solo tiene un tramo que dibujar, se muestra su composición en vez de un marco vacío con un punto: entrada, salida, escritura y lectura de caché, cada uno con su recuento y su proporción.",
      "Una respuesta que se detiene porque el límite de salida del modelo se llenó de razonamiento ahora lo indica y señala ese límite, en lugar de sugerir un reintento que no puede cambiar el resultado.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "Las compilaciones de macOS vuelven a poder buscar actualizaciones: la publicación ahora incluye el único `latest-mac.yml` que electron-updater pide en cada Mac y que las versiones anteriores omitían.",
      "Un Mac que siga en 0.15.14 tiene que instalar esta versión a mano una vez; a partir de ahí las actualizaciones llegan en la app, como ya ocurre en Windows y Linux.",
      "El aviso sobre actualizaciones en Ajustes ahora solo aparece en compilaciones de desarrollo y explica que no hay nada que comprobar, en lugar de sugerir que la app publicada las desactivó.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "En las instalaciones con instalador, la actualización de software vuelve a funcionar: la app consulta en segundo plano las GitHub Releases de este repositorio, descarga la siguiente versión y la instala al reiniciar.",
      "Las copias portátiles, ZIP y deb siguen limitándose a avisar y abrir la página de la versión; el método de actualización en Ajustes elige entre descargar e instalar o solo comprobar.",
    ],
  },

  {
    "version": "0.15.13",
    "date": "2026-10-03",
    "highlights": [
      "«Probar conexión» ahora sondea la misma ruta que usa un turno real, así que un proveedor cuya lista de modelos carga pero cuyas peticiones de chat se rechazan ya no da verde.",
      "Cuando un CDN o WAF delante del proveedor responde con su propia página de bloqueo, ahora se informa de un bloqueo de borde en lugar de culpar a tu clave de API.",
    ],
  },

  {
    "version": "0.15.12",
    "date": "2026-10-02",
    "highlights": [
      "Un turno fallido o detenido conserva el texto, el razonamiento y los pasos de herramienta ya emitidos en lugar de plegarse y parecer vacío, y su encabezado se lee como interrumpido.",
      "El estado de reintento muestra la espera restante mientras retrocede y, al terminar, informa del intento en curso en lugar de quedarse en \"en 0 s\".",
    ],
  },

  {
    "version": "0.15.11",
    "date": "2026-10-02",
    "highlights": [
      "Los enlaces dentro de tus propios mensajes ahora se pueden seleccionar y copiar.",
      "La ventana puede reducirse a 800×560 y siempre se limita al tamaño de tu pantalla, incluso con una escala de pantalla alta.",
      "Las rutas de archivo en la transcripción del chat ahora se resuelven por completo, y un destino Read/Write/Edit inexistente informa de un error claro de «archivo no encontrado».",
    ],
  },

  {
    "version": "0.15.10",
    "date": "2026-09-28",
    "highlights": [
      "Los plugins del mercado aparecen ahora en orden aleatorio en lugar de alfabético.",
      "La selección de modelo del cuadro de mensaje ahora es un navegador de dos paneles con favoritos, recientes, filtros de capacidades y búsqueda entre proveedores.",
      "Guarda cualquier borrador como prompt rápido, insértalo de nuevo con un clic desde encima del cuadro de mensaje y exporta o importa tu biblioteca de prompts para compartirla.",
      "Resume una conversación larga y empieza un chat nuevo a partir de ella: el resumen se rellena en el nuevo cuadro de mensaje para que lo revises, y el resumen de una conversación de proyecto permanece dentro de ese proyecto.",
    ],
  },

  {
    "version": "0.15.9",
    "date": "2026-09-27",
    "highlights": [
      "Elimina los archivos obsoletos de ayuda de primer inicio de los paquetes DMG y ZIP de macOS.",
    ],
  },

  {
    "version": "0.15.6",
    "date": "2026-09-23",
    "highlights": [
      "Activa la búsqueda nativa en los servicios existentes de DeepSeek, xAI y OpenAI sin cambiar su configuración de conexión.",
      "Añade compatibilidad con GPT-6 Astra, Sol y Luna en los catálogos de modelos de OpenAI y ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.5",
    "date": "2026-09-23",
    "highlights": [
      "Añade compatibilidad con GPT-6 Astra, Sol y Luna en los catálogos de modelos de OpenAI y ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.2",
    "date": "2026-09-21",
    "highlights": [
      "Genera y edita imágenes en el chat, elige un modelo y crea lotes con la habilidad integrada imagegen.",
      "La actividad de herramientas sigue el ancho de la conversación y contiene correctamente las etiquetas largas.",
      "Los archivos adjuntos pegados se conservan aunque el pegado termine después de cambiar de sesión.",
      "El modelo predeterminado seleccionado se conserva al editar proveedores y se aplica un respaldo seguro si se elimina.",
      "Las secciones anidadas de pensamiento y actividad de herramientas son más fáciles de leer, recorrer y recuperar.",
      "Mejora los diseños del Composer, los controles de razonamiento y la coherencia de temas del espacio de trabajo.",
      "Añade un interruptor opcional en Ajustes para reintentar fallos de red y temporales del proveedor hasta que tengan éxito.",
    ],
  },

  {
    "version": "0.15.1",
    "date": "2026-09-19",
    "highlights": [
      "Empareja y gestiona hosts remotos por SSH desde Ajustes, con inicio de sesión por contraseña, instalación y reconexión al arrancar.",
      "Configura la mejora de prompts (plantilla, modelo y razonamiento) en la tarjeta de ajustes de IA.",
      "Arrastra los modelos seleccionados para reordenarlos, y añade un nivel «omitir pensamiento» que no envía anulación al proveedor.",
      "Redimensiona o contrae la barra lateral, y restaura el ancho predeterminado de barra o panel con un doble clic.",
      "Gestiona proyectos en un archivo agrupado con inspector, e importa cada tipo desde su propio banco de trabajo.",
      "Escanea e importa en lote skills y servidores MCP de otras herramientas de agente.",
      "El extra de la barra de menús de macOS usa un status item nativo, con atajos de sesión acotados en la bandeja.",
      "Las compilaciones oficiales de macOS van firmadas y notarizadas, con actualizaciones in-app.",
      "La DMG firmada de macOS instala con dos iconos; la nota de apertura sin firmar queda solo en el ZIP.",
      "Review se abre solo cuando lo pides, y al abrir una sesión aterrizas en el último turno.",
      "Recupera una cola de envío atascada e ignora orígenes de steering falsificados.",
    ],
  },

  {
    "version": "0.15.0",
    "date": "2026-09-17",
    "highlights": [
      "Reordena, edita, bloquea y promociona prompts en cola para que un mensaje posterior se ejecute a continuación.",
      "Clona un repositorio git desde el diálogo de crear proyecto.",
      "Arrastra el ancho del contenido de la conversación dentro de la columna de chat.",
      "Los fallos de instalación del mercado de skills muestran un reintento en lugar de un botón inerte.",
      "Los proveedores declarados por plugins aparecen como filas nativas, con claves API y agentes personalizados de confianza.",
      "Los plugins pueden pedir conexiones en tiempo real, atajos globales, permisos de capacidad y un canal oficial con copias de seguridad.",
      "Los plugins pueden registrar variables de tema, recursos de tema y un widget flotante transparente.",
      "Elimina un proyecto junto con las sesiones que le pertenecen, tras una segunda confirmación.",
      "Los subagentes tienen una lista ordenada de modelos de respaldo, se pueden reanudar desde la misma tarjeta Task, y los builtins se activan en Ajustes.",
      "Las referencias de archivo en filas de herramientas abren la vista correcta, expandir detalles mantiene la lectura, y el hover de Plan es una placa opaca.",
    ],
  },

  {
    "version": "0.14.9",
    "date": "2026-09-17",
    "highlights": [
      "Reordena, edita, bloquea y promociona prompts en cola para que un mensaje posterior se ejecute a continuación.",
      "Clona un repositorio git desde el diálogo de crear proyecto.",
      "Arrastra el ancho del contenido de la conversación dentro de la columna de chat.",
      "Los fallos de instalación del mercado de skills muestran un reintento en lugar de un botón inerte.",
      "Los proveedores declarados por plugins aparecen como filas nativas, con claves API y agentes personalizados de confianza.",
      "Los plugins pueden pedir conexiones en tiempo real, atajos globales, permisos de capacidad y un canal oficial con copias de seguridad.",
      "Los plugins pueden registrar variables de tema, recursos de tema y un widget flotante transparente.",
      "Elimina un proyecto junto con las sesiones que le pertenecen, tras una segunda confirmación.",
      "Los subagentes tienen una lista ordenada de modelos de respaldo, y los builtins incluidos se pueden activar en Ajustes.",
      "Las referencias de archivo en filas de herramientas abren la vista correcta, expandir detalles mantiene la lectura, y el hover de Plan es una placa opaca.",
    ],
  },


  {
    "version": "0.14.8",
    "date": "2026-09-14",
    "highlights": [
      "Explora e instala servidores MCP del registro oficial y de fuentes configuradas por el usuario en el mercado MCP.",
      "Explora e instala skills de catálogos curados y GitHub en el mercado de Skills, con HTTPS público y límites de tamaño.",
      "Incluye la vista de archivos como el plugin File Manager integrado, y permite que un plugin empaquetado conserve una actualización del marketplace.",
      "Añade un modo de vista previa del panel de trabajo, eleva el suelo de la columna de chat a 450px y prioriza MainChat en el diseño de tres columnas.",
      "Descubre sesiones independientes, envía mensajes de colaboración del host y abre enlaces de colaboración.",
      "Los subagentes pueden heredar las herramientas del padre, los builtins incluidos aparecen en Ajustes, se añade un builtin de diseñador de UI y el estado de creación es distinto.",
      "Dirige un turno activo con Alt+Enter y expande archivos de texto pegados en el compositor para editarlos.",
      "Rediseña la creación de proyectos con espacios de trabajo de varias carpetas, memoria del proyecto y un editor visual de memoria.",
      "Instala dependencias y skills declaradas de paquetes pi importados detrás de un límite de seguridad del host.",
      "Añade chips predefinidos para la ventana de contexto y la salida máxima, muestra rangos de líneas de Read en los chips de herramientas y mantiene el contexto recuperable tras una compactación fallida.",
    ],
  },
  {
    "version": "0.14.6",
    "date": "2026-09-10",
    "highlights": [
      "Avisa cuando esta versión es más antigua que tus datos locales o es la versión Intel en Apple Silicon, en lugar de fallar en silencio.",
      "Añade un plano de control de escritorio MCP local; los plugins revisados controlan el escritorio solo tras consentimiento nativo.",
      "Añade plantillas de subagentes, un selector de modelos acotado por proveedor y el nivel de razonamiento efectivo en las tarjetas de delegación.",
      "Asigna alias a modelos configurados, copia IDs de modelo y prioriza la API propia del modelo sobre el estilo del proveedor.",
      "Sustituye la coincidencia textual de Edit por operaciones ancladas a líneas, con guía de recuperación específica por error.",
      "Reintenta proveedores hasta diez veces con cuenta atrás visible y recupera turnos autónomos de solo progreso.",
      "Rediseña el instalador de macOS, añade un exe portátil para Windows y un paquete RPM para Linux, y restaura los iconos de bandeja y dock de GNOME.",
      "Copia IDs de conversación y abre carpetas de sesión desde la barra lateral, con tooltips localizados en acciones de solo icono.",
      "Muestra el estado del proceso en vivo y los intervalos de silencio en la fila de actividad, y añade un conmutador fijo del panel de trabajo.",
      "Aplica reglas de ignorado del espacio de trabajo, resuelve enlaces simbólicos colgantes y revalida la salida de red de plugins en cada redirección.",
      "Respeta reglas de omisión de proxy, conserva glifos de uso privado pegados y carga vistas previas sin bloquear el editor.",
    ],
  },
  {
    "version": "0.14.5",
    "date": "2026-09-09",
    "highlights": [
      "Identifique cada DMG y ZIP de macOS con su arquitectura nativa arm64 o x64."
    ]
  },
  {
    "version": "0.14.4",
    "date": "2026-09-09",
    "highlights": [
      "Añada lecturas por rangos acotadas para archivos grandes y permisos de archivos vinculados a gestos reales de arrastrar y soltar para los complementos.",
      "Convierta la firma y notarización de macOS en una opción explícita e incluya instrucciones para abrir compilaciones sin firmar de confianza."
    ]
  },
  {
    "version": "0.14.3",
    "date": "2026-09-09",
    "highlights": [
      "Identifique claramente las descargas de macOS para Intel para que la arquitectura del instalador sea evidente."
    ]
  },
  {
    "version": "0.14.2",
    "date": "2026-09-08",
    "highlights": [
      "Añada un inspector de uso del contexto que siga al modelo seleccionado y muestre indicaciones de compactación.",
      "Mejore la configuración de proveedores y modelos con selección buscable, acciones masivas y errores de obtención más claros.",
      "Resuma automáticamente los títulos de las sesiones y permita usar nombres de proyecto persistentes.",
      "Rediseñe el panel lateral de subagentes con estado en vivo, burbujas de tareas compactas, identidad del modelo y navegación a la salida más reciente.",
      "Envíe notificaciones nativas para preguntas y aprobaciones interactivas, manteniendo las finalizaciones normales fuera de la bandeja.",
      "Añada la localización de interfaz en coreano y mejore los ajustes localizados, el historial del portapapeles y los enlaces seguros.",
    ]
  },
  {
    "version": "0.14.1",
    "date": "2026-09-08",
    "highlights": [
      "Haga que la delegación de subagentes herede el modelo principal cuando no haya un modelo de delegación configurado.",
      "Evite que los IDs del modelo principal repetidos se rechacen por error como modelos de delegación no disponibles.",
    ]
  },
  {
    "version": "0.14.0",
    "date": "2026-09-08",
    "highlights": [
      "Configure proxies HTTP salientes por proveedor, con validación y gestión clara de credenciales SOCKS4 no compatibles.",
      "Importe perfiles de proveedores y configuraciones de modelos desde CC Switch y almacenes locales de agentes.",
      "Añada encabezados HTTP personalizados y User-Agent por proveedor, además de un preset de MiniMax y errores de obtención de modelos más claros.",
      "Adjunte archivos desde el selector unificado, con copias en el espacio temporal de la sesión y compatibilidad con imágenes integradas.",
      "Añada las interfaces en chino tradicional, alemán, español y francés, junto con ajustes de apariencia y proveedores que se pueden buscar.",
      "Ajuste de forma coherente los tamaños de lectura, la tipografía y los iconos, y muestre el modelo del subagente seleccionado en las tarjetas de delegación.",
    ]
  },
  {
    "version": "0.13.11",
    "date": "2026-09-07",
    "highlights": [
      "Permita que los complementos enumeren modelos, lean el contexto de la sesión en curso y soliciten finalizaciones propiedad del host sin recibir credenciales."
    ]
  },
  {
    "version": "0.13.10",
    "date": "2026-09-07",
    "highlights": [
      "Confirme antes de salir (Cmd+Q, bandeja o menú) para evitar la pérdida accidental de datos."
    ]
  },
  {
    "version": "0.13.9",
    "date": "2026-09-06",
    "highlights": [
      "Aumento de versión para la infraestructura de lanzamiento."
    ]
  },
  {
    "version": "0.13.8",
    "date": "2026-09-06",
    "highlights": [
      "Busque y obtenga una vista previa de los archivos del proyecto, incluidas las imágenes, luego ábralos con la aplicación predeterminada desde una página de visor dedicada.",
      "Ejecute el navegador del panel de trabajo como un complemento incluido, con el mismo aislamiento que otras vistas de complementos.",
      "Mantenga @ chips de archivo después de Enter y presione el chip de modo mientras planifica.",
      "Abra solo http(s) y enlaces de correo desde el chat, complementos y vistas previas."
    ]
  },
  {
    "version": "0.13.7",
    "date": "2026-09-06",
    "highlights": [
      "Mantenga las respuestas de IA completadas después del reinicio, en lugar de mostrar solo los mensajes del usuario.",
      "Mantenga los subagentes en segundo plano ejecutándose hasta que usted los detenga o el padre los detenga.",
      "Deje que el agente elija un tiempo de espera de Bash de hasta seis horas para que los trabajos largos no finalicen a los 60 segundos."
    ]
  },
  {
    "version": "0.13.6",
    "date": "2026-09-06",
    "highlights": [
      "Mantenga los mensajes de usuario de archivos pegados con el tamaño adecuado a su contenido en lugar de extenderse a lo largo del hilo."
    ]
  },
  {
    "version": "0.13.5",
    "date": "2026-09-06",
    "highlights": [
      "Elimine el intermediario A2A y las herramientas de conversación entre pares.",
      "Se corrigieron las pruebas de tiempo de ejecución del agente que fallaron después de la eliminación de A2A."
    ]
  },
  {
    "version": "0.13.4",
    "date": "2026-09-05",
    "highlights": [
      "Agregue turco y un selector de idioma con capacidad de búsqueda en Configuración → General.",
      "Haga que el tema sea un idioma similar al selector con capacidad de búsqueda, incluidos los temas de complementos.",
      "Aplana la lista de servicios de agregar proveedores, agrega Xiaomi, Zhipu y Z.AI y haz que el servicio se pueda buscar.",
      "Informar un problema desde Configuración → Información con la versión y el sistema operativo ya completos.",
      "Sigue transmitiendo los turnos de conversación en orden cronológico cuando se fusiona la transcripción en vivo."
    ]
  },
  {
    "version": "0.13.3",
    "date": "2026-09-05",
    "highlights": [
      "Abra una nueva tarea en un destino vacío inmediatamente, sin mantener la transcripción anterior en la pantalla.",
      "Trate una ventana de lectura llena como completa y conserve el chip truncado para los cortes reales.",
      "Mantenga los turnos de conversación posteriores al cambiar las variantes de regeneración, en lugar de restaurar un archivo obsoleto."
    ]
  },
  {
    "version": "0.13.2",
    "date": "2026-09-05",
    "highlights": [
      "Conserva los borradores del compositor no enviados, incluidos los chips de archivos, cuando la entrada se vuelve a montar o la ventana está oculta.",
      "Inicie nuevas sesiones en el nivel de pensamiento predeterminado del enlace del modelo en lugar de utilizar siempre el más fuerte.",
      "Mantenga las ejecuciones de subagente expandidas desplazadas hasta el resultado más reciente, con un control de salto al último después de desplazarse hacia arriba.",
      "Mantenga disponible el menú de nivel de pensamiento al fijar un nivel mientras se ejecuta un turno.",
      "Mantenga los campos de agregar proveedor completamente visibles y enfocados en una ventana estrecha.",
      "Haga coincidir el inicio de macOS con el cristal de la barra lateral para que la ventana ya no muestre un panel opaco."
    ]
  },
  {
    "version": "0.13.1",
    "date": "2026-09-05",
    "highlights": [
      "Inserte chips de adjuntos atómicos en la línea de entrada del compositor, con una altura predeterminada de tres líneas.",
      "Controle las respuestas en streaming para que sobrevivan al abandono, la pérdida del sidecar y la parada sin volver a escribir la transcripción.",
      "Ocultar las finalizaciones exitosas de la bandeja de entrada de notificaciones.",
      "Elimine los bordes y divisores de flujo entrante y muestre las barras de desplazamiento solo al pasar el mouse o mientras se desplaza.",
      "Juega mascotas GIF claras y oscuras en la pantalla de inicio vacía."
    ]
  },
  {
    "version": "0.13.0",
    "date": "2026-09-04",
    "highlights": [
      "Agregue una tarjeta flotante enriquecida en las filas de la sesión de la barra lateral que muestre el espacio de trabajo, la rama y la hora de actualización.",
      "Cambie la barra lateral de macOS al material vibrante debajo de la ventana para obtener una mayor profundidad del vidrio.",
      "Retire la unión de la barra lateral de macOS para obtener un borde de vidrio sin bordes.",
      "Juega con mascotas saludando de ocho cuadros de temas específicos en la pantalla de inicio vacía.",
      "Se corrigió un bloqueo de la barra lateral en el primer renderizado causado por una variable con referencia directa."
    ]
  },
  {
    "version": "0.12.4",
    "date": "2026-09-04",
    "highlights": [
      "Mantenga el panel de trabajo derecho dentro de la ventana de la aplicación para que MainChat vuelva a fluir como la barra lateral izquierda.",
      "Cambie el tamaño del panel de trabajo desde su divisor interior con controles de puntero o teclado mientras conserva los límites de la ventana.",
      "Deduplicar lecturas de transcripciones paginadas durante el cambio de sesión para una navegación más fluida.",
      "Agregue un tratamiento de superficie de barra lateral nativo de macOS sin cambiar el comportamiento de diseño de la barra lateral."
    ]
  },
  {
    "version": "0.12.3",
    "date": "2026-09-03",
    "highlights": [
      "Muestra el uso del contexto en comparación con la ventana de contexto publicada del modelo seleccionado.",
      "Mantenga los límites de contexto específicos del modelo consistentes en la configuración del proveedor, el Composer y el tiempo de ejecución.",
      "Mantenga estable la guía contextual de Composer mientras cambia de modelo y durante los giros activos."
    ]
  },
  {
    "version": "0.12.2",
    "date": "2026-09-03",
    "highlights": [
      "Se corrigió la fila de mensajes del usuario que aparece antes de que se complete el viaje de ida y vuelta del host.",
      "Borre el borrador antes de enviarlo para evitar contenido obsoleto.",
      "Coloque transcripciones largas bajo un velo esquelético para una representación más suave."
    ]
  },
  {
    "version": "0.12.1",
    "date": "2026-09-03",
    "highlights": [
      "Mantenga disponibles los modelos habilitados para la delegación de subagente después de guardar la configuración del proveedor y reiniciar la aplicación.",
      "Mantenga visibles las respuestas en vivo al reabrir sesiones."
    ]
  },
  {
    "version": "0.12.0",
    "date": "2026-09-02",
    "highlights": [
      "Coordine subagentes simultáneos a través del protocolo Agent2Agent (A2A): descubra pares en ejecución como tarjetas de agente, intercambie tareas duraderas y mensajes escritos, y transmita actualizaciones de tareas, reemplazando los mensajes de pares en proceso anteriores."
    ]
  },
  {
    "version": "0.11.4",
    "date": "2026-09-01",
    "highlights": [
      "Publique instaladores nativos de macOS Intel DMG y ZIP junto con las compilaciones de Apple Silicon.",
      "Mantenga las fuentes de actualización de macOS unificadas en ambas arquitecturas nativas."
    ]
  },
  {
    "version": "0.11.3",
    "date": "2026-08-31",
    "highlights": [
      "Asigne a cada subagente su propio modelo de un catálogo de delegación o déjelo heredar la selección de la conversación principal.",
      "Permita que los subagentes simultáneos se envíen mensajes entre sí con mensajes entre pares encadenados y filtrados por temas.",
      "Organice mesas redondas estructuradas en las que varios subagentes debatan un tema en rondas y resuma el resultado.",
      "Mantenga los controles de configuración del modelo (casilla de verificación de delegación, sección de modelo personalizado y tamaños de fuente) armonizados en todos los paneles.",
      "Reemplace el texto de la sugerencia de delegación con un icono de información sobre herramientas más limpio."
    ]
  },
  {
    "version": "0.11.2",
    "date": "2026-08-31",
    "highlights": [
      "Cambie entre conversaciones recientes sin que el área de chat parpadee: cada una mantiene su propio panel y reaparece exactamente como lo dejó, incluida la posición de desplazamiento.",
      "Regrese a una conversación en la que se había desplazado hacia arriba y regrese a ese lugar, mientras una sesión abierta por primera vez aún comienza en su turno más reciente.",
      "Sigue leyendo la conversación actual mientras se carga una nueva, en lugar de ver la transcripción atenuada.",
      "Vuelva a intentar un mensaje editado incluso cuando dejó el texto sin cambios.",
      "Siga trabajando en la tarea en cuestión después de una compactación automática del contexto, en lugar de que el agente seleccione una solicitud anterior."
    ]
  },
  {
    "version": "0.11.0",
    "date": "2026-08-30",
    "highlights": [
      "Configure un proveedor en un formulario basado en descubrimiento que solicite al servicio de IA sus propios modelos antes de recurrir al catálogo incluido.",
      "Elija un modelo de una lista de búsqueda que muestra insignias de capacidad y tamaño de contexto, procedente del catálogo de models.dev.",
      "Anule las capacidades de conexión y el nivel de pensamiento predeterminado por enlace de modelo y vea solo los niveles de pensamiento que publica un modelo.",
      "Lea una delegación de subagente solitaria como su propia tarjeta con filas de ciclo de vida y desplácese por una ejecución de delegado ampliada en lugar de ampliar la transcripción.",
      "Mantenga accesible el resumen de la conversación mientras el historial aún se carga y vea un esqueleto en lugar de una lista vacía mientras se cargan las sesiones.",
      "Pegue un gran bloque de texto en el compositor y haga que se derrame en un archivo de sesión, manteniendo la escritura fuera de la ruta de reflujo.",
      "Mantenga una ventana donde la soltó al arrastrar entre pantallas y mantenga la banda de la barra de título reservada en las páginas de destino de macOS.",
      "Pierda menos turnos debido a llamadas rechazadas a archivos y herramientas de búsqueda, y a un tiempo de espera de comando determinado en milisegundos."
    ]
  },
  {
    "version": "0.10.9",
    "date": "2026-08-28",
    "highlights": [
      "Administre habilidades, subagentes y servidores MCP desde un banco de trabajo de capacidades en Configuración, con filtros de nivel, búsqueda y eliminación confirmada.",
      "Mantenga legibles el banco de trabajo de capacidades y la banda superior de configuración en ambos temas, con una barra de herramientas del tamaño correcto y controles de estado vacío.",
      "Mantenga conversaciones largas con capacidad de respuesta mientras se desplaza, cambia de sesión y desplaza el cursor sobre el minimapa, sin que la transcripción salte a su lugar.",
      "Cargue cada línea de transcripción escrita por compilaciones anteriores en lugar de mostrar una sesión anterior como vacía.",
      "Corta la transcripción en el mensaje que elegiste al regenerar o reenviar una edición, y siempre incluye una sesión bifurcada en la barra lateral.",
      "Juzgue la vida del subagente según cualquier respuesta, limite los turnos de cada subagente integrado e informe que una espera vencida aún se está ejecutando en lugar de haber fallado.",
      "Vuelva a intentar una falla transitoria del proveedor hasta cuatro veces con esperas de 1/2/4/8 en un presupuesto compartido por turno e informe el intento real a mitad de camino."
    ]
  },
  {
    "version": "0.10.8",
    "date": "2026-08-26",
    "highlights": [
      "Mantenga los controles de ventana nativos de Windows aislados de las acciones del panel en todo el shell sin marco.",
      "Proporcione a los chats temporales espacios de trabajo aislados y temporales para que sus archivos permanezcan separados del trabajo del proyecto.",
      "Restaurar la mejora del mensaje en el iniciador de comandos con un ícono de modelo de bot más claro.",
      "Muestra las barras de desplazamiento de la barra lateral al pasar el mouse mientras las mantiene silenciosas en reposo."
    ]
  },
  {
    "version": "0.10.7",
    "date": "2026-08-25",
    "highlights": [
      "Mantenga los controles de envío y parada de Composer en una ranura estable para que los borradores y los giros en ejecución permanezcan alineados.",
      "Mantenga la mejora de mensajes disponible desde el iniciador de comandos sin un icono de barra de herramientas independiente.",
      "Haga que las barras de desplazamiento de la barra lateral sean más silenciosas en reposo y al mismo tiempo las mantenga visibles durante la navegación."
    ]
  },
  {
    "version": "0.10.6",
    "date": "2026-08-25",
    "highlights": [
      "Mostrar capacidades de pensamiento para el modelo exacto seleccionado en Composer, incluso antes de que se cree una nueva sesión.",
      "Inicie nuevas sesiones en el nivel publicado más sólido del modelo de razonamiento seleccionado."
    ]
  },
  {
    "version": "0.10.5",
    "date": "2026-08-25",
    "highlights": [
      "Mantenga los controles de las ventanas de Windows aislados de las acciones del panel en todo el shell sin marco.",
      "Abra carpetas y archivos de proyectos de Windows de manera confiable, incluidas las rutas con el prefijo de longitud extendida.",
      "Edite archivos CRLF sin cambiar su estilo de final de línea original."
    ]
  },
  {
    "version": "0.10.4",
    "date": "2026-08-25",
    "highlights": [
      "Muestra solo los modelos de proveedores configurados en el selector de conversaciones y mantiene los modelos guardados disponibles cuando el descubrimiento no está disponible.",
      "Mantenga opaca la banda de control de la ventana sin marco para que el contenido de la página nunca se muestre a través de los controles nativos.",
      "Mantenga estable el ancho del chat mientras el panel de trabajo esté abierto y restaure los límites de la ventana de solo chat después de que se colapse."
    ]
  },
  {
    "version": "0.10.3",
    "date": "2026-08-25",
    "highlights": [
      "Mejorar la mejora de mensajes de una sola vez para mantener intactos el borrador actual y las referencias de archivos.",
      "Mantenga las acciones de envío y detención del compositor alineadas con el borrador visible y la sesión en ejecución.",
      "Preserva los metadatos de delegación en segundo plano en los turnos de TaskWait y las recargas del renderizador.",
      "Mantenga el historial y la transcripción de las sesiones bifurcadas disponibles inmediatamente después de la bifurcación."
    ]
  },
  {
    "version": "0.10.2",
    "date": "2026-08-24",
    "highlights": [
      "Mantenga el contenido del chat y al compositor cómodamente centrados cuando la barra lateral esté colapsada.",
      "Prepare archivos adjuntos de imágenes grandes sin cargar el archivo completo en la memoria, incluso al reproducir el historial."
    ]
  },
  {
    "version": "0.10.1",
    "date": "2026-08-24",
    "highlights": [
      "Ponga en cola las indicaciones enviadas mientras una ejecución está activa y entreguelas en orden sin perder el borrador actual.",
      "Subagentes en segundo plano vinculados con tiempos de espera de inactividad y de duración total y muestran cuándo se agota el tiempo de espera de un delegado.",
      "Cargue historiales de sesiones largos en páginas delimitadas y obtenga mensajes anteriores a medida que se desplaza hacia arriba."
    ]
  },
  {
    "version": "0.10.0",
    "date": "2026-08-21",
    "highlights": [
      "Configure múltiples modelos por proveedor y cambie entre ellos directamente desde el compositor.",
      "Administre las capacidades del agente en un estudio de configuración rediseñado con menús y bloques de alcance más claros.",
      "Exponer el historial del portapapeles del host a complementos como una nueva capacidad.",
      "Mantenga las sesiones vacías duraderas para que puedan mostrarse y reutilizarse después del reinicio.",
      "Haga que el selector de modelos sea más fácil de usar con una jerarquía de proveedores más clara y un desplazamiento constante.",
      "Informe siempre el recuento total de líneas en los resultados de lectura para que los archivos grandes se puedan paginar de manera confiable.",
      "Recupere transmisiones con velocidad limitada de manera más confiable en todos los reintentos.",
      "Revela los archivos seleccionados en el administrador de archivos al abrirlos desde el panel Archivos."
    ]
  },
  {
    "version": "0.9.1",
    "date": "2026-08-20",
    "highlights": [
      "Haga que los íconos de proyectos fijados sean distintos para que sean más fáciles de reconocer en la barra lateral.",
      "Evita que la actividad del subagente permanezca bloqueada en Ejecución una vez finalizada.",
      "Alinee las páginas y paneles de complementos más estrechamente con el resto de Chrome de la aplicación.",
      "Reduzca la escritura y la latencia de envío en el compositor.",
      "Haga que las transcripciones largas se desplacen más suavemente y evite un flash al cambiar de sesión.",
      "Restaure la línea de soporte de inicio vacío y el diseño del compositor alineado en la parte inferior."
    ]
  },
  {
    "version": "0.9.0",
    "date": "2026-08-20",
    "highlights": [
      "Busque archivos de proyecto en el panel Archivos incluidos y ábralos con la aplicación predeterminada del sistema operativo.",
      "Agregue vistas aisladas aportadas por complementos al panel de trabajo y mantenga visible la procedencia del mercado y el estado de la versión retirada.",
      "Elimine el terminal interactivo incorporado mientras mantiene la salida de Bash en la conversación y los shells interactivos en el terminal externo.",
      "Reintentar los límites de tarifas del proveedor vigentes sin mensajes duplicados del asistente, luego ofrecer Continuar cuando se agote el presupuesto de reintento.",
      "Utilice un resumen de contexto compacto para ver el uso del modelo, la herramienta, el caché y la compactación de un vistazo.",
      "Enseñe los cinco comandos principales de sesión a través de sugerencias de comandos de barra diagonal localizadas en el compositor.",
      "Mantenga alineados los compositores de inicio y conversación mientras sus sugerencias de bienvenida y de comando rotan suavemente."
    ]
  },
  {
    "version": "0.8.1",
    "date": "2026-08-19",
    "highlights": [
      "Inicie sesión en varias cuentas de proveedores y elija la cuenta utilizada para cada proveedor.",
      "Utilice las capacidades de cada modelo para decidir cuándo se admiten archivos adjuntos de imágenes.",
      "Elija el esfuerzo de razonamiento directamente del compositor para los modelos que lo exponen.",
      "Mantenga una instancia de QianNing Agent por directorio de datos para evitar sesiones conflictivas.",
      "Organice las configuraciones en grupos más claros y simplifique la administración de cuentas de proveedores.",
      "Mantenga los subagentes integrados alineados con el modo de permiso de la conversación principal."
    ]
  },
  {
    "version": "0.8.0",
    "date": "2026-08-17",
    "highlights": [
      "Delegue subagentes en segundo plano y espere sus resultados sin bloquear la conversación.",
      "Aumente el límite de subagente en ejecución a 10 y aplique el alcance de permisos de cada agente al trabajo delegado.",
      "Agregue exploradores integrados y subagentes reparadores para tareas comunes en segundo plano.",
      "Pregunte una vez si cerrar la ventana debe minimizarse en la bandeja o salir, luego recuerde la elección.",
      "Permita que los paneles de complementos sigan el idioma y el modo de color de la aplicación.",
      "Vuelva a intentar errores de límite de velocidad a mitad de la transmisión en el mismo turno en lugar de detener la respuesta.",
      "Recuperar ejecuciones aprobadas del plan después de una interrupción del sidecar.",
      "Evite que los avisos de accidentes con sidecar rompan una ventana que ya desapareció."
    ]
  },
  {
    "version": "0.7.0",
    "date": "2026-08-15",
    "highlights": [
      "Restrinja el acceso a los archivos de complementos al alcance del archivo declarado de cada complemento y envíe los archivos eliminados a la papelera para una fácil recuperación.",
      "Muestra el alcance del archivo declarado de cada complemento junto a sus permisos.",
      "Limite las solicitudes de red de complementos a la lista de dominios permitidos declarados de cada complemento.",
      "Reenviar canales desconocidos del panel de complementos al complemento para que las integraciones más profundas sigan funcionando.",
      "Evita que el colapso de la barra lateral parpadee cuando se activa.",
      "Haga que las ediciones del agente estén ancladas en la línea para que una edición interrumpida se recupere correctamente en lugar de finalizar el turno en silencio.",
      "Armoniza la jerarquía tipográfica de tarjetas para una interfaz más consistente.",
      "Actualice el shell del escritorio y el tiempo de ejecución del agente a las últimas versiones de Electron y pi."
    ]
  },
  {
    "version": "0.6.0",
    "date": "2026-08-14",
    "highlights": [
      "Abra el inspector de uso de contexto al hacer clic para ver las estadísticas de token y caché.",
      "Alternar la visibilidad del panel de trabajo con un nuevo método abreviado de teclado.",
      "Mantenga los borradores de nuevas tareas fuera del historial hasta que se envíe el primer mensaje.",
      "Agregue un selector de fuentes global personalizado con fuentes OFL incluidas para una tipografía personalizada.",
      "Recuerde los complementos utilizados recientemente en el iniciador para un acceso más rápido.",
      "Agregue la ruta de la sesión de copia al menú contextual para el modo desarrollador.",
      "Solucionar problemas de recorte del selector de fuentes y restablecimiento predeterminado del sistema.",
      "Mantenga macOS QianNing Agent en el Dock y presione Cmd+Tab después de cerrar la ventana.",
      "Mantener fijada la transcripción del chat cuando el compositor colapsa después del envío.",
      "Dale al panel de trabajo un estado vacío real con una guía más clara."
    ]
  },
  {
    "version": "0.5.11",
    "date": "2026-08-13",
    "highlights": [
      "Agregue disponibilidad sin conexión y actualización de metadatos para el mercado de complementos.",
      "Almacenar en caché los borradores del compositor por conversación para una recuperación más rápida de la sesión.",
      "Localice los títulos del panel de complementos y adapte el cromo de la ventana del panel.",
      "Se corrigió el color clave de la mascota en superficies oscuras.",
      "Reduzca la latencia de los accesos directos del iniciador de macOS para lograr interacciones más ágiles."
    ]
  },
  {
    "version": "0.5.10",
    "date": "2026-08-13",
    "highlights": [
      "Refine el cromo de la ventana del panel de complementos y las áreas seguras para que el contenido del complemento se mantenga alejado de los controles nativos.",
      "Pula la jerarquía de páginas de complementos y reduzca la copia general para un flujo de trabajo de extensión más claro.",
      "Utilice el icono de plantilla de bandeja de macOS correcto para obtener una apariencia más nítida de la barra de menú."
    ]
  },
  {
    "version": "0.5.9",
    "date": "2026-08-13",
    "highlights": [
      "Haga que el modo Objetivo utilice el manejo automático de permisos para un flujo de trabajo más consistente.",
      "Precaliente el iniciador de complementos global para que se abra más rápido, incluso mientras otra aplicación está enfocada.",
      "Proporcione a los paneles de complementos ventanas cromadas nativas con controles confiables de minimizar, maximizar y cerrar.",
      "Actualice el sitio de documentación bilingüe con guías y especificaciones completas en inglés y chino simplificado."
    ]
  },
  {
    "version": "0.5.8",
    "date": "2026-08-12",
    "highlights": [
      "Restaura el iniciador global de complementos Alt+Espacio de Windows, incluso cuando otra aplicación está enfocada.",
      "Mantenga QianNing Agent disponible en la bandeja del sistema cuando esté minimizado en macOS, Windows y Linux.",
      "Mejore la legibilidad del menú de selección nativo en temas claros y oscuros."
    ]
  },
  {
    "version": "0.5.7",
    "date": "2026-08-12",
    "highlights": [
      "Agregue preguntas de Asktool con selección única, selección múltiple, respuestas personalizadas, flujos de omisión y rechazo.",
      "Mantenga visible el progreso de varias preguntas con indicadores respondidos, no respondidos y omitidos.",
      "Coloque preguntas interactivas en la misma superficie de aprobación del compositor que las aprobaciones de planes y objetivos.",
      "Simplifique las tarjetas de aprobación y recuerde el modo de aprobación seleccionado para la siguiente solicitud."
    ]
  },
  {
    "version": "0.5.6",
    "date": "2026-08-11",
    "highlights": [
      "Abra los complementos instalados desde un iniciador de teclado global sin salir del espacio de trabajo actual.",
      "Contraiga los detalles ampliados del pensamiento, las herramientas y los subagentes para mantener legibles las conversaciones largas.",
      "Mantenga la configuración de tareas disponible durante los turnos activos y muestre estadísticas de rendimiento después de detenerse.",
      "Refine la jerarquía de las esquinas en toda la interfaz para una agrupación visual más clara."
    ]
  },
  {
    "version": "0.5.5",
    "date": "2026-08-11",
    "highlights": [
      "Visualice subagentes paralelos y sus relaciones de tareas directamente en la conversación.",
      "Mantenga compactas las referencias de archivos pegados y restaure sus chips después de detener un turno.",
      "Mantenga los controles de modo disponibles durante la creación de la sesión y la transcripción fijada después del envío.",
      "Recuperación más elegante cuando las herramientas nativas reciben una ruta de archivo incorrecta.",
      "Acciones polacas en el pie de página de la barra lateral y enlaces incluidos en los mensajes de los usuarios."
    ]
  },
  {
    "version": "0.5.4",
    "date": "2026-08-08",
    "highlights": [
      "Refina la mascota de la casa vacía con cambios de pose inactivos más lentos y reproducción continua al pasar el mouse."
    ]
  },
  {
    "version": "0.5.0",
    "date": "2026-08-07",
    "highlights": [
      "Ejecute subagentes delimitados detrás de una herramienta de tareas, con agentes definidos por el usuario, modelos fijados, atribución y persistencia de sesión.",
      "Administre subagentes desde Extensiones con recargas de registro y un estado de solo lectura más claro.",
      "Prepare e instale puntos de control de contexto durante el tiempo de inactividad mientras conserva el historial de transcripciones y muestra filas de compactación y advertencias.",
      "Agregue el modo Objetivo como segundo modo de contrato y conserve las referencias de archivos pegados mediante comandos de modo.",
      "Restaure los paneles respaldados por el host y el subagente cuando el host se vuelva a conectar, con diagnósticos de desmontaje de rutina más silenciosos.",
      "Pula el panel de trabajo y las superficies de extensión con metadatos, controles y contraste de tema oscuro más claros."
    ]
  },
  {
    "version": "0.4.3",
    "date": "2026-08-05",
    "highlights": [
      "Complete el flujo de trabajo del plan solo para agentes con puntos de control de Markdown duraderos, aprobación y ejecución en cola.",
      "Agregue servidores MCP con alcance de proyecto y habilidades con un control de alcance de Extensiones.",
      "Reforzar los permisos de rutas externas y el alcance de la búsqueda nativa en todos los espacios de trabajo.",
      "Hacer que las superficies de aprobación del plan se cierren después de que los comandos de resolución y modo cambien la sesión activa.",
      "Las conversaciones largas se compactan automáticamente: la transcripción guarda cada mensaje, marca dónde ocurrió cada compactación y le advierte para que pueda decidir si desea iniciar una nueva sesión."
    ]
  },
  {
    "version": "0.4.2",
    "date": "2026-08-03",
    "highlights": [
      "Muestra la tasa de aciertos de la caché de contexto en el encabezado de la transcripción del chat para una mejor transparencia."
    ]
  },
  {
    "version": "0.4.1",
    "date": "2026-08-02",
    "highlights": [
      "Actualice las versiones de GitHub y actualice automáticamente los enlaces al repositorio canónico de QianNing Agent.",
      "Actualice la documentación del proyecto, el complemento y la versión para usar el nombre del repositorio de QianNing Agent."
    ]
  },
  {
    "version": "0.4.0",
    "date": "2026-08-01",
    "highlights": [
      "Los complementos ahora pueden contribuir con habilidades, temas, servidores MCP, servicios residentes y un bus de mensajes entre complementos.",
      "El SDK del complemento declara todos los tipos de capacidades nuevas para que los autores puedan activarlas desde el manifiesto.",
      "El núcleo del host valida las contribuciones de capacidad y obtiene permisos por complemento automáticamente.",
      "El mensaje del sistema del agente ahora incluye habilidades declaradas por complemento para conversaciones con reconocimiento de herramientas.",
      "Página de complementos rediseñada con un selector de plantillas, recarga en caliente al guardar y herramientas de creación.",
      "Al crear un complemento a partir de una plantilla ahora se abre la carpeta con scaffolding como proyecto.",
      "Menú de encabezado del panel de trabajo unificado con controles más limpios y acciones contextuales.",
      "Estilos divididos en parciales por superficie; CSS duplicado y muerto eliminado."
    ]
  },
  {
    "version": "0.3.0",
    "date": "2026-07-31",
    "highlights": [
      "El archivo del proyecto de configuración ahora muestra secciones agrupadas (fijadas/todas/archivadas) con recuentos por sección, búsqueda en vivo y controles de clasificación.",
      "El ancho del muelle del panel de trabajo es más estrecho para mejores proporciones de diseño.",
      "Se corrigió el estilo del interruptor en la pista en el tema claro."
    ]
  },
  {
    "version": "0.2.11",
    "date": "2026-07-31",
    "highlights": [
      "La búsqueda global ahora encuentra chats, páginas, configuraciones y comandos integrados o complementarios en un solo lugar.",
      "Los controles de apariencia ahora usan tarjetas de vista previa de tema e idioma, y ​​el idioma automático sigue correctamente la configuración regional del sistema operativo.",
      "La configuración ahora tiene secciones dedicadas de IA y accesos directos para una navegación más clara.",
      "El agente ahora carga instrucciones de proyecto AGENTS.md/CLAUDE.md en capas, con editores para AGENTS.md global y de proyecto.",
      "El archivo del proyecto ahora busca títulos de sesiones y muestra la actividad más reciente, el recuento de sesiones, las marcas de tiempo y el historial ampliable.",
      "Se corrigió una falla de inicio del escritorio causada por la regresión de precarga en el espacio aislado.",
      "Reduzca el espacio auditado de las aplicaciones desempaquetadas de macOS en aproximadamente un 55 % y al mismo tiempo mantenga el resaltado de sintaxis fuera de línea y la compatibilidad con terminales nativos."
    ]
  },
  {
    "version": "0.2.10",
    "date": "2026-07-30",
    "highlights": [
      "Agregue una barra superior de conversación estilo Codex/WorkBuddy con controles mejorados.",
      "Actualice la transcripción del chat y reduzca el estilo de la prosa para mejorar la legibilidad.",
      "Unifique el encabezado del panel de trabajo con el menú contextual y anime el colapso de la barra lateral.",
      "Combine lanzadores de herramientas en un menú desplegable de creación para una interfaz más limpia.",
      "Acoplar el panel de trabajo dentro de la ventana fija en lugar de expandirlo.",
      "Controles polacos de la barra superior: alternancia de eliminación de duplicados, protección de controles, alineación de macOS."
    ]
  },
  {
    "version": "0.2.8",
    "date": "2026-07-29",
    "highlights": [
      "Las indicaciones de actualización y la configuración ahora abren notas de la versión traducidas completas.",
      "Las animaciones de expansión y contracción del panel de trabajo se sienten más fluidas.",
      "Las conversaciones largas compactan lotes de resultados de herramientas de gran tamaño de manera más confiable."
    ]
  },
  {
    "version": "0.2.7",
    "date": "2026-07-28",
    "highlights": [
      "Las respuestas de Markdown pueden representar imágenes, audio y videos en línea.",
      "Las imágenes remotas se muestran con la política de seguridad de contenido actualizada.",
      "El marcado de medios se desinfecta, por lo que solo se permiten etiquetas seguras."
    ]
  },
  {
    "version": "0.2.6",
    "date": "2026-07-28",
    "highlights": [
      "Los puntos de control de contexto de límite de turno compactan los chats largos sin ocultar el historial.",
      "Cambio de conversación más fluido con transcripciones almacenadas en caché y un marco estable.",
      "Las herramientas acopladas mantienen un ancho fijo para que el chat permanezca legible al lado del panel de trabajo.",
      "El menú Proyecto puede abrir la carpeta en el administrador de archivos de su sistema.",
      "Las filas de mensajes del compositor ya no muestran un ícono de marca principal."
    ]
  },
  {
    "version": "0.2.5",
    "date": "2026-07-28",
    "highlights": [
      "Navegación del panel de trabajo rediseñada con un carril de herramientas más claro.",
      "El cambio de tamaño de la ventana tiene en cuenta el panel, por lo que el diseño sigue siendo predecible.",
      "Los renderizados en streaming están aislados para una interacción más ágil.",
      "Las nuevas sesiones de razonamiento utilizan de forma predeterminada el pensamiento máximo cuando están disponibles.",
      "La transcripción permanece fijada en el último mensaje después de enviarlo."
    ]
  },
  {
    "version": "0.2.4",
    "date": "2026-07-28",
    "highlights": [
      "Los chips Composer mantienen los descendentes completamente visibles.",
      "Pi-ai actualizado para los modelos Claude más nuevos, incluida la compatibilidad con Opus 5."
    ]
  },
  {
    "version": "0.2.3",
    "date": "2026-07-28",
    "highlights": [
      "Copia del Shell reescrita en lenguaje de usuario sencillo en todas las configuraciones regionales.",
      "Selección, etiquetas CJK y pulido de movimiento de desplazamiento.",
      "Panel de trabajo y superficies claras de Configuración refinadas.",
      "Las instalaciones preliminares ahora descubren versiones estables más nuevas de GitHub."
    ]
  },
  {
    "version": "0.2.2",
    "date": "2026-07-27",
    "highlights": [
      "Mercado de complementos con catálogo remoto oficial y paneles de detalles.",
      "Paneles de complementos aislados y API cerradas de alto riesgo.",
      "Haga clic derecho en las barras de herramientas de la sección para crear proyectos o sesiones.",
      "Salpicadura de inicio, movimiento más suave y pulido i18n.",
      "La navegación superior del panel de trabajo admite el clic derecho para abrir herramientas."
    ]
  },
  {
    "version": "0.2.1",
    "date": "2026-07-27",
    "highlights": [
      "Las herramientas del panel de trabajo se conservan por conversación.",
      "La entrada de revisión tiene como ámbito la sesión que realizó las ediciones."
    ]
  },
  {
    "version": "0.2.0",
    "date": "2026-07-27",
    "highlights": [
      "La barra lateral separa proyectos y sesiones con un estado de tarea más claro.",
      "Respuestas del asistente de edición o bifurcación; barras de herramientas de mensajes con solo íconos.",
      "Entrada de revisión del espacio de trabajo después de ediciones exitosas del archivo.",
      "Asignaciones de atajos de teclado y modo de desarrollador para DevTools.",
      "catálogo de modelos pi es la autoridad para los modelos de proveedores.",
      "El control del pensamiento se encuentra al lado del modo en el compositor."
    ]
  },
  {
    "version": "0.1.1",
    "date": "2026-07-26",
    "highlights": [
      "Primer lanzamiento público: primer cliente de escritorio del agente de codificación de IA local.",
      "Modos de chat y agente con transmisión, niveles de pensamiento y gestión de modelos.",
      "Herramientas de espacio de trabajo con control de permisos, terminal, navegador y revisión de git.",
      "Núcleo de host de Rust para almacenamiento, secretos, sesiones y notificaciones.",
      "Base del complemento más interfaz de usuario dual en inglés/简体中文.",
      "Verificaciones de actualizaciones con respecto a las versiones de GitHub (en la aplicación cuando sea compatible)."
    ]
  }
];

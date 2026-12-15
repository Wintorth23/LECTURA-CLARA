const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

const SAMPLE = "La memoria de trabajo es el sistema que nos permite mantener y manipular información durante unos pocos segundos mientras realizamos una tarea. Funciona como una pizarra mental: allí anotamos un número de teléfono, seguimos una instrucción o conectamos las ideas de una frase con las de la siguiente. Su capacidad es limitada, y los estudios clásicos sugieren que solo podemos sostener entre cuatro y siete elementos a la vez. Cuando el texto es denso o la interfaz distrae, esa pizarra se llena rápido y la lectura se vuelve lenta y agotadora. En personas con dislexia, decodificar las palabras consume gran parte de estos recursos, por lo que queda menos energía para comprender el significado. En personas con TDAH, el problema suele ser sostener la atención, de modo que cualquier estímulo irrelevante puede interrumpir el hilo de la lectura. Por eso conviene dividir los textos largos en fragmentos breves, de modo que cada bloque pueda procesarse antes de pasar al siguiente. Un resumen corto al final de cada bloque ayuda a consolidar la idea principal y a detectar qué partes conviene repasar. También ayudan los descansos programados, porque la atención se recupera cuando se interrumpe el esfuerzo sostenido durante algunos minutos. La tipografía importa: las letras de formas abiertas, el espacio generoso entre líneas y los fondos suaves reducen la fatiga visual. Escuchar el texto mientras se sigue una línea resaltada suma un segundo canal de información y evita perder el renglón. Finalmente, responder preguntas después de leer fortalece el recuerdo, ya que recuperar lo aprendido consolida la memoria mejor que releer.";

const QS = [
  {type:'mc', q:"¿Qué es la memoria de trabajo?", o:["Un sistema que mantiene y manipula información por pocos segundos","Un archivo permanente de recuerdos","Una técnica de lectura rápida","Un tipo de tipografía"], c:0, b:0, exp:"Funciona como una pizarra mental temporal mientras ejecutamos una tarea."},
  {type:'tf', q:"Según los estudios clásicos, la memoria de trabajo puede sostener hasta 20 elementos a la vez.", c:false, b:0, exp:"Falso. Su capacidad es limitada: solo entre cuatro y siete elementos simultáneamente."},
  {type:'fill', q:"Completa la idea principal sobre el TDAH:", before:"En personas con TDAH, la dificultad principal suele ser sostener la", after:"durante la lectura.", o:["atención","ortografía","velocidad","vista"], c:0, b:0, exp:"Cualquier estímulo irrelevante puede interrumpir el hilo de su lectura."},
  {type:'mc', q:"En la dislexia, ¿por qué queda menos energía para comprender el significado?", o:["Porque decodificar las palabras consume gran parte de los recursos","Porque los textos son demasiado cortos","Porque no se usan colores","Porque la memoria es ilimitada"], c:0, b:0, exp:"El esfuerzo extra al decodificar letras agota la pizarra mental."},
  {type:'tf', q:"Dividir un texto largo en bloques breves permite procesar cada parte antes de avanzar.", c:true, b:1, exp:"Verdadero. Fragmentar la lectura evita que la memoria de trabajo se sature."},
  {type:'fill', q:"Completa el beneficio de leer y escuchar al mismo tiempo:", before:"Escuchar el texto mientras se sigue una línea resaltada suma un segundo", after:"de información.", o:["canal","bloque","resumen","idioma"], c:0, b:1, exp:"Combinar vista y oído refuerza la comprensión y evita perder el renglón."},
  {type:'order', q:"Ordena los pasos recomendados para una lectura adaptada efectiva:", items:["Dividir el texto en bloques breves","Leer con tipografía clara y apoyo de audio","Revisar el resumen corto al terminar el bloque","Responder preguntas para consolidar el recuerdo"], b:1, exp:"Primero fragmentamos, luego leemos con apoyos, sintetizamos y finalmente evaluamos."},
  {type:'mc', q:"¿Por qué responder preguntas después de leer fortalece el recuerdo?", o:["Porque recuperar lo aprendido consolida la memoria mejor que releer","Porque acorta el texto automáticamente","Porque elimina la necesidad de descansos","Porque cambia el tamaño de la letra"], c:0, b:1, exp:"El esfuerzo activo de recordar fija mucho mejor los conceptos."}
];

const CU = [
  {
    id:'zorro', lv:'ni', t:'El zorro y la luna', e:'🦊', tag:'Fábula',
    txt:"Una noche de invierno, un zorro llamado Tomás vio la luna reflejada en el fondo de un pozo. «Qué queso tan grande y brillante», pensó, y se relamió los bigotes. Como no podía alcanzarlo con las patas, se subió al cubo de madera que colgaba de una cuerda y se dejó caer. El cubo bajó rápido hasta el agua fría, pero cuando Tomás miró a su alrededor, el queso había desaparecido. Solo quedaban unas ondas pequeñas y su propio rostro asustado. Lo peor fue descubrir que no podía subir: el cubo era demasiado pesado y la cuerda no se movía. Pasaron las horas hasta que una cabra llamada Rosa se asomó a beber. —¿Qué haces ahí abajo? —preguntó. —Comiendo queso —mintió Tomás, avergonzado—. Baja y prueba un poco. Rosa se rio y le dijo que ese queso era la luna y que ella no pensaba mojarse las pezuñas. Entonces tiró de la cuerda con sus cuernos y, poco a poco, subió al zorro hasta el borde del pozo. Desde esa noche, Tomás miraba dos veces antes de saltar, y siempre le daba las gracias a la luna por la lección.",
    qs:[
      {type:'mc', q:'¿Qué vio Tomás en el fondo del pozo?', o:['El reflejo de la luna','Un queso de verdad','Una cabra','Un cubo de oro'], c:0, b:0, exp:'Era una noche de invierno y la luna se reflejaba en el agua.'},
      {type:'tf', q:'Tomás bajó al pozo nadando por una escalera de piedra.', c:false, b:0, exp:'Falso. Se subió al cubo de madera que colgaba de una cuerda.'},
      {type:'fill', q:'Completa lo que ocurrió al llegar al agua:', before:'Cuando Tomás miró a su alrededor, el supuesto', after:'había desaparecido.', o:['queso','cubo','invierno','bosque'], c:0, b:0, exp:'Al tocar el agua solo quedaron ondas y su propio reflejo.'},
      {type:'mc', q:'¿Por qué no podía salir Tomás del pozo?', o:['Porque el cubo pesaba demasiado y la cuerda no se movía','Porque estaba dormido','Porque la puerta estaba cerrada','Porque tenía miedo a la oscuridad'], c:0, b:0, exp:'El peso del cubo le impedía subir por sí solo.'},
      {type:'tf', q:'La cabra Rosa cayó en la trampa y bajó al pozo a comer queso.', c:false, b:1, exp:'Falso. Rosa se dio cuenta de que era la luna y no quiso mojarse.'},
      {type:'mc', q:'¿Cómo ayudó Rosa a salir al zorro?', o:['Tirando de la cuerda con sus cuernos','Llamando a un granjero','Lanzándole una rama','Vaciando el agua del pozo'], c:0, b:1, exp:'Usó sus cuernos para jalar la cuerda poco a poco.'},
      {type:'order', q:'Ordena la historia del zorro y la luna en orden cronológico:', items:['Tomás confunde el reflejo de la luna con un queso','Baja en el cubo de madera y queda atrapado','La cabra Rosa descubre el engaño pero lo rescata','Tomás aprende a mirar dos veces antes de actuar'], b:1, exp:'Así se desarrolla la fábula de principio a fin.'},
      {type:'fill', q:'Completa la moraleja final:', before:'Desde esa noche, Tomás miraba', after:'veces antes de saltar.', o:['dos','diez','pocas','cien'], c:0, b:1, exp:'La experiencia le enseñó a ser prudente.'}
    ]
  },
  {
    id:'faro', lv:'ad', t:'El faro que guardaba libros', e:'🏮', tag:'Cuento',
    txt:"En una isla pequeña vivía Inés, la guardiana de un faro que ya no guiaba barcos. Cada tarde, en lugar de encender la gran lámpara, subía los escalones de caracol con un libro bajo el brazo. Arriba, entre las ventanas redondas, había estantes llenos de historias que los marineros dejaban al pasar. Un día llegó una tormenta tan fuerte que apagó todas las luces del puerto. Inés vio desde lo alto un barco pequeño que daba vueltas sin encontrar la entrada. Corrió a encender la lámpara, pero tenía la mecha húmeda y no prendía. Entonces recordó que los libros viejos del último estante eran de papel seco y encerado. Arrancó algunas hojas, las enrolló y las colocó dentro de la lámpara con mucho cuidado. Una chispa bastó para que el faro brillara otra vez, y el barco pudo seguir la luz hasta el muelle. Al amanecer, el capitán subió a agradecerle y le regaló un cuaderno nuevo con las páginas en blanco. «Para que escribas la historia de esta noche», dijo sonriendo. Desde entonces, el faro volvió a encenderse cada tarde, y también guardó un libro más: el de Inés.",
    qs:[
      {type:'mc', q:'¿A qué se dedicaba Inés en la isla?', o:['Era la guardiana de un faro','Era capitana de barco','Era bibliotecaria del pueblo','Era pescadora'], c:0, b:0, exp:'Cuidaba un antiguo faro en una pequeña isla.'},
      {type:'tf', q:'Los estantes del faro estaban llenos de mapas antiguos de tesoros.', c:false, b:0, exp:'Falso. Guardaban libros de historias que dejaban los marineros.'},
      {type:'fill', q:'Completa el problema durante la tormenta:', before:'Inés corrió a encender la lámpara, pero tenía la', after:'húmeda y no prendía.', o:['mecha','ventana','escalera','puerta'], c:0, b:0, exp:'La humedad de la tormenta impidió encenderla de forma normal.'},
      {type:'mc', q:'¿Qué utilizó Inés para lograr encender la lámpara?', o:['Hojas enrolladas de libros viejos de papel seco y encerado','Leña del bosque','Una linterna de pilas','Aceite de cocina'], c:0, b:1, exp:'El papel seco y encerado permitió que prendiera con una sola chispa.'},
      {type:'tf', q:'Gracias a la luz del faro, el barco pequeño logró llegar sano al muelle.', c:true, b:1, exp:'Verdadero. Siguió el haz de luz en medio de la tormenta.'},
      {type:'order', q:'Ordena los acontecimientos de aquella noche de tormenta:', items:['La tormenta apaga todas las luces del puerto','Inés enrolla hojas de papel encerado en la lámpara','El barco sigue la luz del faro hasta el muelle','El capitán le regala un cuaderno en blanco'], b:1, exp:'Ese fue el orden exacto en que se resolvió el rescate.'},
      {type:'mc', q:'¿Qué le regaló el capitán al amanecer?', o:['Un cuaderno nuevo con las páginas en blanco','Una brújula dorada','Un libro de navegación','Un catalejo'], c:0, b:1, exp:'Para que ella misma escribiera la historia de aquella noche.'},
      {type:'fill', q:'Completa el desenlace del cuento:', before:'Desde entonces, el faro volvió a encenderse cada', after:'y guardó un libro más.', o:['tarde','invierno','domingo','año'], c:0, b:1, exp:'El faro recuperó su función y sumó el libro de Inés.'}
    ]
  },
  {
    id:'robot', lv:'ni', t:'El robot que aprendió a soñar', e:'🤖', tag:'Cuento',
    txt:"En una fábrica de juguetes trabajaba Bip, un robot pequeño que armaba trencitos de madera. Todos los días hacía exactamente lo mismo: tomar una rueda, ponerla en su eje y pasar al siguiente tren. Al caer la noche, cuando las luces se apagaban, Bip quedaba quieto y en silencio. Una vez, un niño olvidó su cuaderno de dibujos sobre la mesa de trabajo. Bip lo abrió con curiosidad y vio dragones, barcos voladores y ciudades hechas de nubes. «¿Esto existe?», se preguntó, y por primera vez su pantalla mostró una pequeña sonrisa. Esa noche, en vez de apagarse, Bip imaginó que sus trencitos subían por una montaña de algodón. Al día siguiente pintó un vagón de azul, y después otro de verde con estrellas amarillas. Los niños que recibieron esos trenes sintieron que eran los más especiales del mundo. Cuando el dueño de la fábrica se enteró, en lugar de enojarse, le pidió a Bip que dibujara nuevos juguetes. Bip aceptó feliz y descubrió que soñar también era una manera de trabajar. Y cada noche, antes de apagarse, guardaba una idea nueva para el día siguiente.",
    qs:[
      {type:'mc', q:'¿Qué trabajo hacía Bip todos los días en la fábrica?', o:['Armaba trencitos de madera','Pintaba muñecas','Empaquetaba cajas','Reparaba bicicletas'], c:0, b:0, exp:'Colocaba las ruedas en los ejes de trencitos de madera.'},
      {type:'tf', q:'Bip encontró un cuaderno de dibujos que había olvidado un niño.', c:true, b:0, exp:'Verdadero. Estaba sobre su mesa de trabajo.'},
      {type:'fill', q:'Completa lo que Bip vio en el cuaderno:', before:'Vio dragones, barcos voladores y ciudades hechas de', after:'.', o:['nubes','madera','hierro','papel'], c:0, b:0, exp:'Eran dibujos llenos de fantasía.'},
      {type:'mc', q:'¿Qué hizo Bip a la mañana siguiente después de imaginar?', o:['Pintó vagones de azul y verde con estrellas amarillas','Dejó de armar trenes','Se escondió en el almacén','Rompió el cuaderno'], c:0, b:0, exp:'Aplicó su imaginación para decorar los trencitos.'},
      {type:'tf', q:'El dueño de la fábrica se enojó mucho al ver los trenes pintados.', c:false, b:1, exp:'Falso. Le pidió a Bip que diseñara nuevos juguetes.'},
      {type:'order', q:'Ordena cómo cambió la vida de Bip:', items:['Repetía la misma tarea mecánica cada día','Descubre un cuaderno con dibujos fantásticos','Pinta los vagones con colores y estrellas','El dueño le pide diseñar nuevos juguetes'], b:1, exp:'La curiosidad despertó su creatividad.'},
      {type:'fill', q:'Completa el aprendizaje de Bip:', before:'Descubrió que', after:'también era una manera de trabajar.', o:['soñar','dormir','correr','callar'], c:0, b:1, exp:'Su creatividad se convirtió en parte de su labor.'},
      {type:'mc', q:'¿Qué hacía Bip cada noche antes de apagarse?', o:['Guardaba una idea nueva para el día siguiente','Limpiaba toda la fábrica','Contaba las ruedas','Apagaba las máquinas'], c:0, b:1, exp:'Siempre preparaba una nueva creación.'}
    ]
  },
  {
    id:'mem', lv:'un', t:'La memoria de trabajo', e:'🧠', tag:'Lectura académica',
    txt:SAMPLE, qs:QS
  },
  {
    id:'abejas', lv:'ni', t:'Las abejas, las pequeñas jardineras', e:'🐝', tag:'Ciencia para niños',
    txt:"Las abejas son insectos pequeños que viven juntos en una colmena. En cada colmena hay una reina, que pone los huevos, y miles de obreras, que hacen todo el trabajo. Las obreras salen a buscar néctar de las flores y lo transforman en miel. Mientras vuelan de flor en flor, el polen se les pega al cuerpo y así ayudan a que nazcan frutas y semillas. Por eso se dice que las abejas son jardineras. Cuando una abeja encuentra muchas flores, regresa a la colmena y baila para contarles a las demás dónde están. Si las abejas desaparecieran, habría muchos menos alimentos en el mundo. Cuidar los jardines y no usar venenos en las plantas es una buena manera de protegerlas.",
    qs:[
      {type:'mc', q:'¿Cómo se llama el hogar donde viven las abejas?', o:['Colmena','Nido de barro','Madriguera','Hormiguero'], c:0, b:0, exp:'Viven organizadas en comunidad dentro de una colmena.'},
      {type:'tf', q:'La abeja reina es la encargada de salir a buscar néctar en las flores.', c:false, b:0, exp:'Falso. La reina pone los huevos; las obreras buscan el néctar.'},
      {type:'fill', q:'Completa cómo ayudan a las plantas:', before:'El', after:'se pega a su cuerpo y ayuda a que nazcan frutas y semillas.', o:['polen','néctar','agua','barro'], c:0, b:0, exp:'Al transportar polen de flor en flor polinizan las plantas.'},
      {type:'mc', q:'¿Cómo avisa una abeja a sus compañeras dónde hay muchas flores?', o:['Bailando dentro de la colmena','Haciendo un sonido fuerte','Dejando gotas de miel','Volando en línea recta'], c:0, b:0, exp:'Su danza indica la dirección y distancia de las flores.'},
      {type:'tf', q:'Si las abejas desaparecieran, habría muchos menos alimentos en el mundo.', c:true, b:0, exp:'Verdadero. Muchos cultivos dependen de su polinización.'},
      {type:'order', q:'Ordena el trabajo de una abeja obrera:', items:['Sale de la colmena hacia las flores','Recoge néctar y lleva polen en su cuerpo','Regresa y baila para avisar a las demás','Transforma el néctar en miel'], b:0, exp:'Este ciclo permite producir miel y polinizar los campos.'},
      {type:'fill', q:'Completa cómo podemos cuidarlas:', before:'No usar', after:'en las plantas es una buena manera de protegerlas.', o:['venenos','agua','tierra','abono'], c:0, b:0, exp:'Los pesticidas dañan gravemente a las abejas.'},
      {type:'mc', q:'¿Por qué se llama «jardineras» a las abejas?', o:['Porque ayudan a que nazcan frutas y semillas al polinizar','Porque cortan las hojas secas','Porque riegan los árboles','Porque viven bajo tierra'], c:0, b:0, exp:'Sin ellas muchas plantas no darían frutos.'}
    ]
  },
  {
    id:'sueno', lv:'ad', t:'Dormir bien, la base de una buena memoria', e:'😴', tag:'Artículo divulgativo',
    txt:"Dormir no es perder el tiempo: es uno de los momentos en que el cerebro más trabaja. Durante el sueño profundo, el cerebro ordena lo que aprendimos durante el día y decide qué recuerdos conviene guardar. Por eso, quien estudia toda la noche sin dormir suele recordar menos que quien repasa y luego descansa. La mayoría de los adultos necesita entre siete y nueve horas de sueño, aunque cada persona es distinta. Algunos hábitos ayudan a dormir mejor: acostarse a la misma hora, evitar las pantallas antes de dormir y no tomar café al final de la tarde. También conviene mantener la habitación oscura, silenciosa y fresca. Cuando el descanso es insuficiente durante semanas, aparecen problemas de concentración, mal humor y más riesgo de enfermedades. Si los problemas de sueño duran mucho tiempo, lo más prudente es consultar con un profesional de la salud.",
    qs:[
      {type:'mc', q:'¿Qué hace el cerebro durante el sueño profundo?', o:['Ordena lo aprendido y decide qué recuerdos guardar','Se apaga por completo','Borra la memoria reciente','Deja de consumir energía'], c:0, b:0, exp:'El descanso consolida los aprendizajes del día.'},
      {type:'tf', q:'Estudiar toda la noche sin dormir mejora la memoria para el examen.', c:false, b:0, exp:'Falso. Sin sueño el cerebro no consolida bien lo estudiado.'},
      {type:'fill', q:'Completa la recomendación de horas de descanso:', before:'La mayoría de los adultos necesita entre siete y', after:'horas de sueño.', o:['nueve','cuatro','doce','cinco'], c:0, b:0, exp:'Ese es el rango saludable recomendado para adultos.'},
      {type:'mc', q:'¿Cuál de estos hábitos favorece un mejor descanso?', o:['Acostarse a la misma hora cada noche','Revisar el celular en la cama','Tomar café por la tarde','Dormir con luz encendida'], c:0, b:0, exp:'La regularidad horaria ayuda al reloj biológico.'},
      {type:'fill', q:'Completa cómo debe estar el dormitorio:', before:'Conviene mantener la habitación oscura, silenciosa y', after:'.', o:['fresca','calurosa','iluminada','abierta'], c:0, b:0, exp:'Un ambiente fresco facilita el sueño profundo.'},
      {type:'tf', q:'La falta de sueño prolongada puede provocar problemas de concentración y mal humor.', c:true, b:0, exp:'Verdadero, además de aumentar el riesgo de enfermedades.'},
      {type:'order', q:'Ordena una rutina nocturna saludable:', items:['Evitar café al final de la tarde','Apagar pantallas antes de acostarse','Preparar una habitación oscura y fresca','Dormir entre siete y nueve horas'], b:0, exp:'Cada paso prepara al cerebro para descansar.'},
      {type:'mc', q:'¿Qué se aconseja si los problemas de sueño persisten por mucho tiempo?', o:['Consultar con un profesional de la salud','Tomar más cafeína al despertar','Dormir solo los fines de semana','Ignorar el cansancio'], c:0, b:0, exp:'Un especialista puede identificar causas médicas.'}
    ]
  },
  {
    id:'metodo', lv:'un', t:'El método científico y la validez', e:'🔬', tag:'Texto académico',
    txt:"El método científico es un procedimiento sistemático para producir conocimiento confiable. Parte de una pregunta de investigación, que delimita el fenómeno que se desea explicar y orienta todas las decisiones posteriores. A partir de la revisión de la literatura, el investigador formula una hipótesis: una afirmación contrastable que anticipa una relación entre variables. Luego diseña un procedimiento para recolectar datos de manera controlada, de modo que otros puedan replicarlo. La validez interna se refiere a la seguridad de que los cambios observados se deben realmente a la variable estudiada y no a factores externos. La validez externa, en cambio, indica hasta qué punto los resultados pueden generalizarse a otras poblaciones y contextos. Ninguna hipótesis se demuestra de forma definitiva: los datos solo la apoyan o la refutan con cierto grado de evidencia. Por ello, la replicación y la revisión por pares son mecanismos centrales para corregir errores y sesgos.",
    qs:[
      {type:'mc', q:'¿Qué elemento delimita el fenómeno y orienta una investigación?', o:['La pregunta de investigación','El presupuesto inicial','La opinión del autor','El tamaño de la tabla'], c:0, b:0, exp:'Toda investigación sistemática parte de una pregunta clara.'},
      {type:'fill', q:'Completa la definición de hipótesis:', before:'Una hipótesis es una afirmación', after:'que anticipa una relación entre variables.', o:['contrastable','definitiva','subjetiva','secreta'], c:0, b:0, exp:'Debe poder ponerse a prueba mediante datos.'},
      {type:'tf', q:'La validez interna indica si los resultados pueden generalizarse a otros países y poblaciones.', c:false, b:0, exp:'Falso. Esa es la validez externa; la interna controla factores externos dentro del experimento.'},
      {type:'mc', q:'¿Qué garantiza la validez interna de un estudio?', o:['Que los cambios se deban realmente a la variable estudiada','Que la muestra sea muy grande','Que el artículo sea breve','Que no haya revisión por pares'], c:0, b:0, exp:'Descarta explicaciones alternativas o variables extrañas.'},
      {type:'tf', q:'En ciencia, una hipótesis nunca se demuestra de forma absolutamente definitiva.', c:true, b:0, exp:'Verdadero. Los datos la apoyan o refutan con cierto grado de evidencia.'},
      {type:'order', q:'Ordena las fases del método científico según el texto:', items:['Formular la pregunta de investigación','Revisar la literatura y plantear una hipótesis','Diseñar un procedimiento controlado para recolectar datos','Someter los resultados a replicación y revisión por pares'], b:0, exp:'Esta secuencia asegura rigor y transparencia.'},
      {type:'fill', q:'Completa los mecanismos de control científico:', before:'La replicación y la revisión por', after:'corrigen errores y sesgos.', o:['pares','azar','encuestas','autores'], c:0, b:0, exp:'Otros especialistas evalúan y repiten el estudio.'},
      {type:'mc', q:'¿Por qué se diseña la recolección de datos de manera controlada?', o:['Para que otros investigadores puedan replicarla','Para ocultar los errores','Para evitar formular hipótesis','Para acelerar la publicación'], c:0, b:0, exp:'La replicabilidad es clave para validar hallazgos.'}
    ]
  }
];

const LV = [['','Todos'],['ni','🧒 Niños'],['ad','🧑 Adultos'],['un','🎓 Universitarios']];
const LVN = {ni:'🧒 Niños',ad:'🧑 Adultos',un:'🎓 Universitarios'};
const SG = {
  ni:{size:24,lh:2.1,ls:.05,ws:.16,cw:50,font:'Atkinson Hyperlegible',rate:0.85,pitch:1.1},
  ad:{size:18,lh:1.8,ls:.02,ws:.1,cw:60,rate:1,pitch:1},
  un:{size:17,lh:1.7,ls:.01,ws:.06,cw:72,rate:1.15,pitch:1}
};
const H = [
  ['Visibilidad del estado','«Paso x de 4», barra de bloques, «línea x de y» y avisos al guardar.'],
  ['Lenguaje del usuario','Frases como «¿Qué vas a leer hoy?», sin tecnicismos; íconos siempre con texto.'],
  ['Control y libertad','Restablecer, Anterior, Volver, y Esc para salir del enfoque.'],
  ['Consistencia','Mismos botones, colores y posiciones en las 7 pantallas.'],
  ['Prevención de errores','Doble toque para borrar datos, validación del paquete, límite de 3 000 palabras.'],
  ['Reconocer antes que recordar','Biblioteca con portadas y último resultado; perfiles con nombre.'],
  ['Flexibilidad y eficiencia','Atajos de teclado, múltiples voces, preguntas interactivas y texto propio.'],
  ['Diseño minimalista','Modo enfoque y una acción principal por pantalla.'],
  ['Recuperación de errores','Mensajes con causa y salida (PDF, voz, paquete inválido).'],
  ['Ayuda y documentación','Este panel y la guía de atajos, siempre en «?».']
];

const DEF = {name:'Dislexia · ritmo lento',font:'Lexend',size:18,lh:1.8,ls:.05,ws:.1,cw:60,theme:'crema',voice:'preset:calida',rate:0.9,pitch:0.95};
const PRE = [
  DEF,
  {name:'TDAH · lectura enfocada',font:'Atkinson Hyperlegible',size:18,lh:1.8,ls:.03,ws:.08,cw:50,theme:'azul',voice:'preset:rapida',rate:1.25,pitch:1.05},
  {name:'Estándar',font:'Arial',size:18,lh:1.6,ls:0,ws:0,cw:70,theme:'crema',voice:'',rate:1,pitch:1}
];
const TH = [['crema','Crema','#FBF6EA'],['azul','Azul','#E6F0FA'],['oscuro','Oscuro','#111827'],['contraste','Contraste','#000']];
const KEYS = {psz:'size',plh:'lh',pls:'ls',pcw:'cw',p_rate:'rate',p_pitch:'pitch'};

const store = {
  get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};

let P = {...DEF};
let S = {bl:[],bi:0,si:0,qs:[],qi:0,ans:[],rel:0,bt:[],bs:0,tok:0,playing:false,t0:0,tq:0,cu:null,lv:'',cf:0,met:{pausas:0,relecturas:0,cambios:0}};
const consent = () => !!store.get('lc_consent');
const wc = t => t.trim() ? t.trim().split(/\s+/).length : 0;
const allP = () => PRE.concat(store.get('lc_profiles') || []);

function toast(m){
  const t = $('#toast');
  if(!t) return;
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.style.display = 'none', 3500);
}

const VOICE_PRESETS = {
  'preset:natural': {label:'✨ Natural equilibrada (Español)', rate:1.0, pitch:1.0, prefIndex:0},
  'preset:calida':  {label:'🎙️ Cálida y pausada (Dislexia)', rate:0.85, pitch:0.9, prefIndex:1},
  'preset:clara':   {label:'🔔 Clara y aguda (Infantil / Didáctica)', rate:0.95, pitch:1.2, prefIndex:2},
  'preset:grave':   {label:'📻 Grave y serena (Narrador profundo)', rate:0.95, pitch:0.75, prefIndex:0},
  'preset:rapida':  {label:'⚡ Ágil y enfocada (TDAH / Repaso)', rate:1.25, pitch:1.05, prefIndex:1}
};

function cleanVoiceName(v){
  return v.name.replace(/Microsoft |Google |Apple |Online \(Natural\) - /g,'').replace(/\s*\(.*?\)/g,'').trim();
}

function loadVoices(){
  const raw = ('speechSynthesis' in window) ? speechSynthesis.getVoices() : [];
  const es = raw.filter(v => /^es/i.test(v.lang));
  const other = raw.filter(v => !/^es/i.test(v.lang));

  let h = '<option value="">Automática (Español predeterminada)</option>';
  h += '<optgroup label="Estilos de voz adaptados (Siempre disponibles)">';
  for(const key in VOICE_PRESETS){
    h += `<option value="${key}">${VOICE_PRESETS[key].label}</option>`;
  }
  h += '</optgroup>';

  if(es.length){
    h += `<optgroup label="Voces en Español del dispositivo (${es.length})">`;
    es.forEach(v => {
      const tipo = v.localService ? 'Local' : 'HD Red';
      h += `<option value="${esc(v.voiceURI)}">${esc(cleanVoiceName(v))} · ${esc(v.lang)} (${tipo})</option>`;
    });
    h += '</optgroup>';
  }

  if(other.length){
    h += `<optgroup label="Otros idiomas (${other.length})">`;
    other.forEach(v => {
      h += `<option value="${esc(v.voiceURI)}">${esc(cleanVoiceName(v))} · ${esc(v.lang)}</option>`;
    });
    h += '</optgroup>';
  }

  ['#p_voice','#vsel'].forEach(sel => {
    const el = $(sel);
    if(el){
      el.innerHTML = h;
      el.value = P.voice || '';
    }
  });
}

if('speechSynthesis' in window){
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

function resolveVoiceSettings(){
  const list = ('speechSynthesis' in window) ? speechSynthesis.getVoices() : [];
  const esVoices = list.filter(v => /^es/i.test(v.lang));
  const sel = P.voice || '';

  if(sel.startsWith('preset:')){
    const pr = VOICE_PRESETS[sel] || VOICE_PRESETS['preset:natural'];
    const chosen = esVoices.length ? esVoices[pr.prefIndex % esVoices.length] : null;
    return {
      voiceObj: chosen,
      lang: chosen ? chosen.lang : 'es-ES',
      rate: +(P.rate || pr.rate),
      pitch: +(P.pitch || pr.pitch),
      displayName: pr.label
    };
  }

  const exact = sel ? list.find(v => v.voiceURI === sel || v.name === sel) : null;
  const fallback = exact || esVoices[0] || null;
  return {
    voiceObj: fallback,
    lang: fallback ? fallback.lang : 'es-ES',
    rate: +(P.rate || 1),
    pitch: +(P.pitch || 1),
    displayName: fallback ? cleanVoiceName(fallback) : 'Automática (Español)'
  };
}

function applyVoiceSelection(val){
  P.voice = val;
  if(val.startsWith('preset:') && VOICE_PRESETS[val]){
    P.rate = VOICE_PRESETS[val].rate;
    P.pitch = VOICE_PRESETS[val].pitch;
  }
  fillP();
  if(consent()) S.met.cambios++;
}

function legi(){
  const t = S.bl.length ? S.bl.flat().join(' ') : CU[0].txt;
  const w = wc(t);
  const se = (t.match(/[.!?]+/g) || ['.']).length;
  const g = t.toLowerCase().match(/[aeiouáéíóúü]+/g) || [];
  let sy = g.length;
  g.forEach(x => {
    sy += (x.match(/[aeoáéó](?=[aeoáéó])/g) || []).length + (x.match(/[aeo](?=[íú])/g) || []).length;
  });
  const L = Math.max(0, Math.min(100, Math.round(206.84 - .6 * (sy / w * 100) - 1.02 * (w / se))));
  const c = L >= 90 ? 'muy fácil' : L >= 80 ? 'fácil' : L >= 70 ? 'algo fácil' : L >= 60 ? 'normal' : L >= 50 ? 'algo difícil' : L >= 30 ? 'difícil' : 'muy difícil';
  if($('#lg')) $('#lg').textContent = `Legibilidad (Fernández-Huerta): ${L} · ${c}`;
  if($('#lgb')) $('#lgb').style.width = L + '%';
}

function listP(){
  const L = allP();
  if($('#ps')){
    $('#ps').innerHTML = L.map((p,i) => `<option value="${i}">${esc(p.name)}</option>`).join('');
    const i = L.findIndex(p => p.name == P.name);
    if(i >= 0) $('#ps').value = i;
  }
}

function fillP(){
  const r = document.documentElement.style;
  r.setProperty('--ff', P.font == 'Arial' ? 'Arial,sans-serif' : `'${P.font}',Arial,sans-serif`);
  r.setProperty('--fs', P.size + 'px');
  r.setProperty('--lh', P.lh);
  r.setProperty('--ls', P.ls + 'em');
  r.setProperty('--ws', P.ws + 'em');
  r.setProperty('--cw', P.cw);
  document.documentElement.dataset.theme = P.theme;

  $$('#pfs [data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f == P.font));
  $$('#ths [data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == P.theme));
  for(const k in KEYS) if($('#'+k)) $('#'+k).value = P[KEYS[k]];

  if($('#o_size')) $('#o_size').textContent = P.size + ' px';
  if($('#o_lh')) $('#o_lh').textContent = P.lh;
  if($('#o_ls')) $('#o_ls').textContent = '+' + (+P.ls).toFixed(2) + ' em';
  if($('#o_cw')) $('#o_cw').textContent = P.cw + ' caracteres';
  if($('#o_rate')) $('#o_rate').textContent = (+(P.rate || 1)).toFixed(2) + '×';
  if($('#o_pitch')) $('#o_pitch').textContent = (+(P.pitch || 1)).toFixed(1);

  if($('#rate')) $('#rate').value = P.rate || 1;
  if($('#ro')) $('#ro').textContent = (+(P.rate || 1)).toFixed(1) + '×';
  if($('#pitch')) $('#pitch').value = P.pitch || 1;
  if($('#po')) $('#po').textContent = (+(P.pitch || 1)).toFixed(1);

  if($('#p_voice')) $('#p_voice').value = P.voice || '';
  if($('#vsel')) $('#vsel').value = P.voice || '';
  if($('#pnm')) $('#pnm').textContent = 'Perfil: ' + P.name;
  if($('#pn')) $('#pn').value = P.name;
  listP();
  legi();
}

$('#ths').innerHTML = TH.map(t => `<button class="swb" data-t="${t[0]}"><i style="background:${t[2]}"></i>${t[1]}</button>`).join('');
$('#ths').onclick = e => {const b = e.target.closest('[data-t]'); if(b){P.theme = b.dataset.t; fillP()}};
$('#pfs').onclick = e => {const b = e.target.closest('[data-f]'); if(b){P.font = b.dataset.f; fillP()}};
$$('#s2 input[type=range]').forEach(e => e.oninput = () => {P[KEYS[e.id]] = +e.value; if(consent()) S.met.cambios++; fillP()});
$('#p_voice').onchange = e => applyVoiceSelection(e.target.value);

$('#v_test').onclick = () => {
  if(!('speechSynthesis' in window)){toast('Tu navegador no soporta síntesis de voz.'); return;}
  speechSynthesis.cancel();
  const cfg = resolveVoiceSettings();
  const u = new SpeechSynthesisUtterance('Hola, así suena esta configuración de voz para acompañarte en tu lectura.');
  if(cfg.voiceObj) u.voice = cfg.voiceObj;
  u.lang = cfg.lang;
  u.rate = cfg.rate;
  u.pitch = cfg.pitch;
  speechSynthesis.speak(u);
};

$('#pn').oninput = e => {P.name = e.target.value || 'Mi perfil'; $('#pnm').textContent = 'Perfil: ' + P.name};
$('#rst').onclick = () => {P = {...DEF}; fillP(); $('#m2').textContent = 'Ajustes restablecidos.'};

function saveP(){
  let L = store.get('lc_profiles') || [], n = P.name;
  if(PRE.some(p => p.name == n)) n += ' (mío)';
  const q = {...P, name: n}, i = L.findIndex(p => p.name == n);
  if(i >= 0) L[i] = q;
  else if(L.length < 5) L.push(q);
  else{$('#m2').textContent = 'Ya tienes 5 perfiles. Usa el nombre de uno para reemplazarlo.'; return;}
  P = q;
  store.set('lc_profiles', L);
  fillP();
  $('#m2').textContent = `Perfil «${n}» guardado.`;
  toast(`✔ Perfil «${n}» guardado`);
}
$('#sv').onclick = saveP;
$('#sp').onclick = saveP;
$('#ps').onchange = e => {const p = allP()[e.target.value]; if(p){P = {...DEF, ...p}; fillP()}};
$('#ep').onclick = () => show(2);
$('#qz').onclick = () => $('#qdlg').showModal();
$('#qgo').onclick = () => {
  const a = $('#q1').value;
  P = {...DEF, name:'Perfil sugerido', theme:$('#q2').value, size:$('#q3').value == 'lento' ? 20 : 18, rate:$('#q3').value == 'lento' ? 0.85 : 1};
  if(a != 'atencion'){P.font = 'Lexend'; P.ls = .05; P.voice = 'preset:calida'}
  if(a != 'letras'){P.cw = 50; if(a == 'atencion'){P.font = 'Atkinson Hyperlegible'; P.ls = .03; P.voice = 'preset:rapida'}}
  fillP();
  $('#qdlg').close();
  toast('✔ Te sugerimos el «Perfil sugerido». Ajústalo si quieres.');
  show(2);
};

function build(t){
  const ss = (t.replace(/\s+/g,' ').trim().match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || []).map(s => s.trim()).filter(Boolean);
  let bl = [], c = [], w = 0;
  ss.forEach(s => {
    c.push(s);
    w += s.split(' ').length;
    if(w >= 120){bl.push(c); c = []; w = 0;}
  });
  if(c.length){
    if(bl.length && w < 60) bl[bl.length - 1].push(...c);
    else bl.push(c);
  }
  return bl;
}

function upPrev(){
  const t = $('#txt').value;
  $('#prev').textContent = `Vista previa: ${wc(t)} palabras · ${build(t).length} bloques`;
}
$('#txt').oninput = upPrev;
$('#up').onclick = () => $('#file').click();
$('#file').onchange = async e => {
  const f = e.target.files[0];
  if(!f) return;
  if(/\.pdf$/i.test(f.name)){
    $('#m1').innerHTML = '<div class="msg">Este prototipo solo lee archivos .txt. Si tu PDF tiene texto, cópialo y pégalo aquí.</div>';
    return;
  }
  S.cu = null;
  $('#txt').value = await f.text();
  upPrev();
  $('#m1').innerHTML = '';
  sug();
};

function lib(){
  const d = store.get('lc_done') || {};
  $('#lv').innerHTML = LV.map(l => `<button class="b" data-lv="${l[0]}" aria-pressed="${(S.lv || '') == l[0]}">${l[1]}</button>`).join('');
  $('#lib').innerHTML = CU.map((c,i) => S.lv && c.lv != S.lv ? '' : `<button class="b cu" data-id="${c.id}" aria-pressed="${!!(S.cu && S.cu.id == c.id)}"><span class="cv v${i%4}" aria-hidden="true">${c.e}</span><strong>${c.t}</strong><span class="mut">${LVN[c.lv]} · ${c.tag} · ${c.qs.length} preguntas interactivas</span>${d[c.id] != null ? `<span class="badge">✔ Último resultado: ${d[c.id]}%</span>` : ''}</button>`).join('');
}
$('#lv').onclick = e => {const b = e.target.closest('[data-lv]'); if(b){S.lv = b.dataset.lv; lib()}};
$('#lib').onclick = e => {const c = e.target.closest('.cu'); if(c) pick(c.dataset.id)};

function sug(){
  const l = S.cu && S.cu.lv, s = $('#sug');
  if(!l){s.hidden = true; return;}
  const g = SG[l];
  s.hidden = false;
  s.innerHTML = `<strong>Sugerencia para ${LVN[l]}:</strong> letra de ${g.size} px, interlineado ${g.lh} y voz adaptada. <button class="b" id="sga">Aplicar ajustes</button>`;
  $('#sga').onclick = () => {P = {...P, ...g}; fillP(); toast('✔ Ajustes aplicados. Puedes cambiarlos en «Mis perfiles».')};
}

function pick(id){
  S.cu = CU.find(c => c.id == id);
  sug();
  $('#txt').value = S.cu.txt;
  upPrev();
  $('#m1').innerHTML = '';
  lib();
  toast(`Elegiste «${S.cu.t}». Toca «Empezar a leer».`);
}
$('#ex').onclick = () => pick('mem');

function load(t){
  S.bl = build(t);
  S.bi = 0; S.si = 0; S.rel = 0; S.bt = []; S.ans = []; S.qi = 0; S.tq = 0;
  S.t0 = Date.now(); S.bs = Date.now();
  mkQs(t);
}

function mkQs(t){
  if(S.cu){
    S.qs = S.cu.qs.map(q => ({
      ...q,
      b: Math.min(q.b || 0, S.bl.length - 1),
      order: null,
      userOrder: [],
      pickFill: null,
      pickTf: null
    }));
    return;
  }
  const all = S.bl.flat();
  const generated = [];
  S.bl.slice(0, 6).forEach((b, bi) => {
    const s = b[0];
    const words = s.match(/[A-Za-zÁÉÍÓÚáéíóúñÑ]{6,}/g) || [];
    if(bi % 3 === 0){
      const sh = x => x.split(' ').reverse().join(' ');
      generated.push({type:'mc', q:`¿Cuál de estas ideas aparece en el bloque ${bi+1}?`, o:[s, ...all.filter(x => x != s).slice(0,3).map(sh)], c:0, b:bi, exp:'Esta oración forma parte literal del bloque leído.'});
    } else if(bi % 3 === 1 && words.length){
      const target = words[Math.floor(words.length / 2)];
      const parts = s.split(target);
      const distractors = [...new Set(all.join(' ').match(/[A-Za-zÁÉÍÓÚáéíóúñÑ]{6,}/g) || [])].filter(w => w.toLowerCase() !== target.toLowerCase()).slice(0,3);
      while(distractors.length < 3) distractors.push(['concepto','lectura','proceso'][distractors.length]);
      generated.push({type:'fill', q:`Completa la oración del bloque ${bi+1}:`, before:parts[0].trim(), after:parts.slice(1).join(target).trim(), o:[target, ...distractors], c:0, b:bi, exp:`La palabra exacta del texto es «${target}».`});
    } else {
      generated.push({type:'tf', q:`¿Es verdadero que el bloque ${bi+1} afirma: «${s}»?`, c:true, b:bi, exp:'Verdadero, aparece textualmente en ese fragmento.'});
    }
  });
  S.qs = generated;
}

$('#go').onclick = () => {
  const t = $('#txt').value.trim();
  if(!t){$('#m1').innerHTML = '<div class="msg">Elige una lectura de la biblioteca o pega tu propio texto para empezar.</div>'; return;}
  if(wc(t) > 3000){$('#m1').innerHTML = '<div class="msg">El texto supera las 3 000 palabras. Recórtalo y vuelve a intentar.</div>'; return;}
  if(S.cu && S.cu.txt != t) S.cu = null;
  load(t);
  show(3);
};

function contR(){
  const l = store.get('lc_last'), c = l && CU.find(x => x.id == l.id);
  $('#cont').hidden = !c;
  if(!c) return;
  const n = build(c.txt).length;
  $('#ct').textContent = `${c.t} · bloque ${l.bi + 1} de ${n}`;
  $('#cp').max = n;
  $('#cp').value = l.bi + 1;
}
$('#rs').onclick = () => {
  const l = store.get('lc_last'), c = l && CU.find(x => x.id == l.id);
  if(!c) return;
  S.cu = c;
  $('#txt').value = c.txt;
  load(c.txt);
  S.bi = Math.min(l.bi, S.bl.length - 1);
  show(3);
};

function sumOf(bi){
  const b = S.bl[bi], t = b.join(' '), pk = new Set([0]);
  b.map((s,i) => [i, s.length]).sort((a,c) => c[1] - a[1]).filter(x => x[0] != 0).slice(0,2).forEach(x => pk.add(x[0]));
  const f = {};
  (t.toLowerCase().match(/[a-záéíóúñ]{7,}/g) || []).forEach(w => f[w] = (f[w] || 0) + 1);
  return {
    b: [...pk].sort((a,c) => a - c).map(i => b[i]),
    k: Object.keys(f).sort((a,c) => f[c] - f[a]).slice(0,3)
  };
}

function leave(){S.bt[S.bi] = (S.bt[S.bi] || 0) + Date.now() - S.bs; S.bs = Date.now()}
function stop(){S.tok++; S.playing = false; try{speechSynthesis.cancel()}catch(e){} $('#pl2').textContent = '▶'; $('#pl2').setAttribute('aria-label','Reproducir')}

function renderR(){
  const b = S.bl[S.bi], n = S.bl.length, su = sumOf(S.bi);
  $('#rd').innerHTML = b.map((s,i) => `<span class="s${i == S.si ? ' on' : ''}" data-i="${i}" tabindex="0">${esc(s)} </span>`).join('');
  $('#ttl').textContent = S.cu ? S.cu.t : 'Tu texto';
  $('#bn').textContent = $('#bf').textContent = `Bloque ${S.bi + 1} de ${n}`;
  $('#bar').max = n;
  $('#bar').value = S.bi + 1;
  $('#next').textContent = S.bi == n - 1 ? 'Ir a la evaluación interactiva ›' : 'Siguiente bloque ›';
  $('#sh').textContent = `Resumen del bloque ${S.bi + 1}`;
  $('#sum').innerHTML = su.b.map(s => `<li>${esc(s)}</li>`).join('');
  $('#kw').innerHTML = su.k.map(k => `<span class="chip">${esc(k)}</span>`).join('');
  if(S.cu) store.set('lc_last', {id:S.cu.id, bi:S.bi});
}

$('#rd').onclick = e => {
  const s = e.target.closest('.s');
  if(!s) return;
  S.si = +s.dataset.i;
  renderR();
  if(S.playing) speak();
};

function speakText(text, onEndCallback){
  try{speechSynthesis.cancel()}catch(e){}
  if(!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  const cfg = resolveVoiceSettings();
  if(cfg.voiceObj) u.voice = cfg.voiceObj;
  u.lang = cfg.lang;
  u.rate = +$('#rate').value;
  u.pitch = +$('#pitch').value;
  if(onEndCallback) u.onend = onEndCallback;
  speechSynthesis.speak(u);
}

function speak(){
  S.tok++;
  const k = S.tok;
  if(!('speechSynthesis' in window)){
    $('#m3').innerHTML = '<div class="msg">Tu navegador no ofrece síntesis de voz. Puedes seguir leyendo con el resaltado manual.</div>';
    S.playing = false;
    return;
  }
  $('#m3').innerHTML = '';
  speakText(S.bl[S.bi][S.si], () => {
    if(k != S.tok || !S.playing) return;
    if(S.si < S.bl[S.bi].length - 1){
      S.si++;
      renderR();
      speak();
    } else {
      stop();
    }
  });
}

$('#pl2').onclick = () => {
  if(S.playing) stop();
  else{
    S.playing = true;
    $('#pl2').textContent = '⏸';
    $('#pl2').setAttribute('aria-label','Pausar');
    speak();
  }
};

$('#vsel').onchange = e => {applyVoiceSelection(e.target.value); if(S.playing) speak()};
$('#rate').oninput = () => {
  P.rate = +$('#rate').value;
  $('#ro').textContent = P.rate.toFixed(1) + '×';
  if($('#p_rate')){$('#p_rate').value = P.rate; $('#o_rate').textContent = P.rate.toFixed(2) + '×'}
  if(S.playing) speak();
};
$('#pitch').oninput = () => {
  P.pitch = +$('#pitch').value;
  $('#po').textContent = P.pitch.toFixed(1);
  if($('#p_pitch')){$('#p_pitch').value = P.pitch; $('#o_pitch').textContent = P.pitch.toFixed(1)}
  if(S.playing) speak();
};

$('#nx').onclick = () => {if(S.si < S.bl[S.bi].length - 1){S.si++; renderR(); if(S.playing) speak()}};
$('#pv').onclick = () => {if(S.si > 0){S.si--; S.rel++; if(consent()) S.met.relecturas++; renderR(); if(S.playing) speak()}};
$('#next').onclick = () => {
  stop();
  leave();
  if(S.bi == S.bl.length - 1){S.tq = Date.now(); S.qi = 0; S.ans = []; show(5);}
  else{S.bi++; S.si = 0; renderR();}
};

function setFoc(on){
  $('#app').classList.toggle('focus', on);
  $('#foc').setAttribute('aria-checked', on);
  $('#sl').textContent = on ? 'Cerrar resumen' : 'Editar resumen';
  if(!on){$('#sumc').classList.remove('hid'); $('#cols3').classList.remove('one');}
}
$('#foc').onclick = () => setFoc($('#foc').getAttribute('aria-checked') != 'true');
$('#fx').onclick = () => setFoc(false);
$('#sl').onclick = () => {
  if($('#app').classList.contains('focus')){$('#sumc').classList.add('hid'); $('#cols3').classList.add('one'); return;}
  const s = $('#sum'), e = s.isContentEditable;
  s.contentEditable = !e;
  $('#sl').textContent = e ? 'Editar resumen' : 'Guardar resumen';
  if(!e) s.focus();
  else toast('✔ Resumen guardado');
};

let tmv = 1200, tmi, pzi;
const tf = () => $('#tm').textContent = `${String(Math.floor(tmv / 60)).padStart(2,'0')}:${String(tmv % 60).padStart(2,'0')}`;
function pz(on){
  clearInterval(pzi);
  $('#pz').hidden = !on;
  if(on){stop(); $('#pzt').textContent = 'Llevas 20 minutos leyendo. ¿Quieres tomar una pausa?'; if(consent()) S.met.pausas++;}
}
tmi = setInterval(() => {
  if(!$('#s3').classList.contains('on') || !$('#pz').hidden) return;
  tmv--;
  if(tmv <= 0){tmv = 1200; pz(true);}
  tf();
}, 1000);
$('#tm').onclick = () => pz(true);
$('#pz5').onclick = () => {
  let s = 300;
  const t = () => $('#pzt').textContent = `Descanso: ${Math.floor(s / 60)}:${String(s % 60).padStart(2,'0')}`;
  t();
  clearInterval(pzi);
  pzi = setInterval(() => {
    s--;
    t();
    if(s <= 0){clearInterval(pzi); $('#pzt').textContent = '¡Listo para seguir!';}
  }, 1000);
};
$('#pzx').onclick = () => {pz(false); tmv = 1200; tf()};

const TYPE_LABELS = {
  mc: '🎯 Selección múltiple',
  tf: '⚖️ Verdadero o Falso',
  fill: '✍️ Completar la idea',
  order: '🔢 Ordenar secuencia'
};

function renderQ(){
  const q = S.qs[S.qi];
  const a = S.ans[S.qi];
  $('#qs2').textContent = `Actividad ${S.qi + 1} de ${S.qs.length} · Sin límite de tiempo`;
  $('#dots').innerHTML = S.qs.map((_,i) => `<span class="dot${i <= S.qi ? ' f' : ''}${i == S.qi ? ' cur' : ''}"></span>`).join('');
  $('#qtype').textContent = TYPE_LABELS[q.type] || '🎯 Pregunta';
  $('#qt').textContent = q.q;
  $('#qrst').hidden = !(q.type === 'order' && !a && q.userOrder && q.userOrder.length > 0);

  const qo = $('#qo');
  qo.className = q.type === 'mc' ? 'opt' : '';

  if(q.type === 'mc'){
    if(!q.order) q.order = q.o.map((_,i) => i).sort(() => Math.random() - .5);
    qo.innerHTML = q.order.map(i => {
      let cls = '';
      if(a){
        if(i == q.c) cls = 'ok';
        else if(a.sel == i) cls = 'bad';
      }
      return `<label class="${cls}"><input type="radio" name="o" value="${i}" ${a && a.sel == i ? 'checked' : ''} ${a ? 'disabled' : ''}> ${esc(q.o[i])}</label>`;
    }).join('');
  }
  else if(q.type === 'tf'){
    const sel = a ? a.sel : q.pickTf;
    const clsT = a ? (q.c === true ? 'ok' : (sel === true ? 'bad' : '')) : '';
    const clsF = a ? (q.c === false ? 'ok' : (sel === false ? 'bad' : '')) : '';
    qo.innerHTML = `
      <div class="tf-grid">
        <button type="button" class="tf-btn ${clsT}" data-tf="true" aria-pressed="${sel === true}" ${a ? 'disabled' : ''}>
          <span>✅ Verdadero</span>
        </button>
        <button type="button" class="tf-btn ${clsF}" data-tf="false" aria-pressed="${sel === false}" ${a ? 'disabled' : ''}>
          <span>❌ Falso</span>
        </button>
      </div>`;
    if(!a){
      $$('.tf-btn').forEach(btn => btn.onclick = () => {
        q.pickTf = btn.dataset.tf === 'true';
        renderQ();
      });
    }
  }
  else if(q.type === 'fill'){
    if(!q.order) q.order = q.o.map((_,i) => i).sort(() => Math.random() - .5);
    const selIdx = a ? a.sel : q.pickFill;
    const wordText = selIdx != null ? q.o[selIdx] : '________';
    let slotCls = 'fill-slot';
    if(a) slotCls += a.ok ? ' ok' : ' bad';
    qo.innerHTML = `
      <div class="fill-box">
        ${esc(q.before)} <span class="${slotCls}">${esc(wordText)}</span> ${esc(q.after)}
      </div>
      <div class="fill-pool">
        ${q.order.map(i => `<button type="button" class="fill-chip" data-fi="${i}" aria-pressed="${selIdx === i}" ${a ? 'disabled' : ''}>${esc(q.o[i])}</button>`).join('')}
      </div>`;
    if(!a){
      $$('.fill-chip').forEach(ch => ch.onclick = () => {
        q.pickFill = +ch.dataset.fi;
        renderQ();
      });
    }
  }
  else if(q.type === 'order'){
    if(!q.order) q.order = q.items.map((_,i) => i).sort(() => Math.random() - .5);
    if(!q.userOrder) q.userOrder = [];
    const remaining = q.order.filter(i => !q.userOrder.includes(i));
    let html = '<p class="mut" style="margin:6px 0">Toca los pasos en el orden correcto (del 1 al ' + q.items.length + '):</p>';
    html += '<div class="ord-zone">';
    if(!q.userOrder.length){
      html += '<span class="mut">Tu secuencia aparecerá aquí…</span>';
    } else {
      html += q.userOrder.map((idx, pos) => {
        let cls = 'ord-item';
        if(a) cls += (idx === pos ? ' ok' : ' bad');
        return `<button type="button" class="${cls}" data-rem="${idx}" ${a ? 'disabled' : ''}><b>${pos + 1}</b><span>${esc(q.items[idx])}</span></button>`;
      }).join('');
    }
    html += '</div>';
    if(remaining.length){
      html += '<p class="mut" style="margin:10px 0 4px">Elementos disponibles:</p>';
      html += remaining.map(idx => `<button type="button" class="ord-item" data-add="${idx}" ${a ? 'disabled' : ''}><b>+</b><span>${esc(q.items[idx])}</span></button>`).join('');
    }
    qo.innerHTML = html;
    if(!a){
      $$('[data-add]').forEach(b => b.onclick = () => {q.userOrder.push(+b.dataset.add); renderQ()});
      $$('[data-rem]').forEach(b => b.onclick = () => {q.userOrder = q.userOrder.filter(x => x !== +b.dataset.rem); renderQ()});
    }
  }

  const aid = $('#aid');
  if(a){
    aid.className = a.ok ? 'gbox' : 'gbox warn';
    const extra = q.exp ? `<p style="margin:6px 0 0">${esc(q.exp)}</p>` : '';
    if(a.ok){
      aid.innerHTML = `<strong>🎉 ¡Excelente!</strong>Lo comprendiste muy bien.${extra}`;
    } else {
      let corrText = '';
      if(q.type === 'mc' || q.type === 'fill') corrText = `La respuesta correcta es: «${esc(q.o[q.c])}».`;
      else if(q.type === 'tf') corrText = `La afirmación era ${q.c ? 'Verdadera' : 'Falsa'}.`;
      else if(q.type === 'order') corrText = `El orden correcto es: ${q.items.map((it,idx) => `${idx+1}) ${esc(it)}`).join(' · ')}.`;
      aid.innerHTML = `<strong>💡 Para recordar:</strong>${corrText}${extra}`;
    }
  } else {
    aid.className = 'gbox';
    aid.innerHTML = '<strong>Después de comprobar</strong>verás una explicación clara para reforzar lo aprendido.';
  }

  $('#qc').textContent = a ? (S.qi == S.qs.length - 1 ? 'Ver resultados finales' : 'Siguiente actividad ›') : 'Comprobar respuesta';
  $('#qa').disabled = S.qi == 0;
}

$('#qrst').onclick = () => {
  const q = S.qs[S.qi];
  if(q && q.type === 'order'){q.userOrder = []; renderQ();}
};

$('#qc').onclick = () => {
  const q = S.qs[S.qi];
  const a = S.ans[S.qi];
  if(a){
    if(S.qi == S.qs.length - 1) show(6);
    else{S.qi++; renderQ();}
    return;
  }

  if(q.type === 'mc'){
    const r = $('#qo input:checked');
    if(!r){$('#aid').innerHTML = '<strong>Elige una opción</strong>para poder comprobar.'; return;}
    S.ans[S.qi] = {sel:+r.value, ok:+r.value === q.c};
  }
  else if(q.type === 'tf'){
    if(q.pickTf == null){$('#aid').innerHTML = '<strong>Toca Verdadero o Falso</strong>para comprobar.'; return;}
    S.ans[S.qi] = {sel:q.pickTf, ok:q.pickTf === q.c};
  }
  else if(q.type === 'fill'){
    if(q.pickFill == null){$('#aid').innerHTML = '<strong>Selecciona la palabra</strong>que completa la oración.'; return;}
    S.ans[S.qi] = {sel:q.pickFill, ok:q.pickFill === q.c};
  }
  else if(q.type === 'order'){
    if(!q.userOrder || q.userOrder.length < q.items.length){
      $('#aid').innerHTML = `<strong>Ordena todos los pasos</strong>(llevas ${q.userOrder ? q.userOrder.length : 0} de ${q.items.length}).`;
      return;
    }
    const isOk = q.userOrder.every((val, idx) => val === idx);
    S.ans[S.qi] = {sel:[...q.userOrder], ok:isOk};
  }
  renderQ();
};

$('#qa').onclick = () => {if(S.qi > 0){S.qi--; renderQ()}};

$('#qsn').onclick = () => {
  const q = S.qs[S.qi];
  let speech = q.q;
  if(q.type === 'mc' && q.order){
    speech += '. Las opciones son: ' + q.order.map((i,idx) => `Opción ${idx+1}: ${q.o[i]}`).join('. ');
  } else if(q.type === 'fill'){
    speech += `. ${q.before}, espacio en blanco, ${q.after}. Palabras: ${q.o.join(', ')}.`;
  } else if(q.type === 'order'){
    speech += '. Pasos a ordenar: ' + q.items.join('. ');
  }
  speakText(speech);
};

$('#qsm').onclick = () => {
  const q = S.qs[S.qi], su = sumOf(q.b);
  $('#aid').className = 'gbox';
  $('#aid').innerHTML = `<strong>Resumen del bloque ${q.b + 1}</strong>` + su.b.map(s => '• ' + esc(s)).join('<br>');
};

const mmss = ms => `${String(Math.floor(ms / 60000)).padStart(2,'0')}:${String(Math.round(ms / 1000) % 60).padStart(2,'0')}`;

function results(){
  const done = S.ans.filter(Boolean), ok = done.filter(a => a.ok).length;
  if(S.cu && done.length == S.qs.length){
    const d = store.get('lc_done') || {};
    d[S.cu.id] = Math.round(ok / S.qs.length * 100);
    store.set('lc_done', d);
  }
  $('#r1').textContent = done.length ? `${ok} de ${S.qs.length}` : '—';
  $('#r2').textContent = mmss((S.tq || Date.now()) - S.t0);
  $('#r3').textContent = S.rel;
  const bad = S.qs.map((q,i) => S.ans[i] && !S.ans[i].ok ? [i, q.b] : null).filter(Boolean);
  $('#rr').innerHTML = !done.length ? '<p class="mut">Responde la evaluación para ver qué repasar.</p>' : bad.length ? bad.map(x => `<div class="rrow"><span>Actividad ${x[0] + 1} · Bloque ${x[1] + 1}</span><button class="lk" data-b="${x[1]}">Releer bloque ${x[1] + 1}</button></div>`).join('') : '<p>¡Excelente! No hace falta repasar nada.</p>';
  const mx = Math.max(1, ...S.bl.map((_,i) => S.bt[i] || 0));
  $('#ch').innerHTML = S.bl.map((_,i) => `<div title="${mmss(S.bt[i] || 0)}"><i style="height:${Math.max(6, (S.bt[i] || 0) / mx * 130)}px"></i>B${i + 1}</div>`).join('');
  const cfg = resolveVoiceSettings();
  $('#rp').innerHTML = `Fuente: ${P.font}<br>Tamaño: ${P.size} px<br>Interlineado: ${P.lh}<br>Tema: ${P.theme}<br>Voz: ${esc(cfg.displayName)} · ${(+$('#rate').value).toFixed(1)}× · Tono ${(+$('#pitch').value).toFixed(1)}`;
}

$('#rr').onclick = e => {const b = e.target.dataset.b; if(b == null) return; S.bi = +b; S.si = 0; S.bs = Date.now(); show(3)};
$('#exd').onclick = () => {const o = $('#exo'); o.hidden = false; o.value = JSON.stringify({consentimiento:consent(), metricas:consent() ? S.met : 'sin consentimiento', perfil:P}, null, 1)};
$('#lc').onclick = () => $('#cdlg').showModal();
$('#cons').onchange = e => store.set('lc_consent', e.target.checked);
$('#del').onclick = () => {
  if(!S.cf){S.cf = 1; $('#del').textContent = '¿Seguro? Toca otra vez'; setTimeout(() => {S.cf = 0; $('#del').textContent = 'Borrar mis datos'}, 4000); return;}
  S.cf = 0;
  $('#del').textContent = 'Borrar mis datos';
  ['lc_profiles','lc_consent','lc_done','lc_last'].forEach(store.del);
  S.met = {pausas:0, relecturas:0, cambios:0};
  $('#cons').checked = false;
  listP(); lib(); contR();
  toast('Tus datos locales se borraron.');
};

const TPL = 'pregunta;opción A;opción B;opción C;opción D;correcta (A-D)\n¿Qué es la memoria de trabajo?;Una pizarra mental;Un archivo permanente;Una fuente;Un resumen;A';
let DQ = parseRows('¿Qué es la memoria de trabajo?;Una pizarra mental;Un archivo permanente;Una fuente;Un resumen;A\n¿Por qué dividir en bloques?;Evita sobrecargar la memoria;Hace el texto corto;Cambia el audio;Quita el resumen;A\nEfecto de las pausas;Recuperan la atención;Cansan más;No hacen nada;Borran la lectura;A\nFunción del resumen;Consolida la idea principal;;;;\nRetención a 48 h;Se mide con preguntas diferidas;Se mide con tiempo;No se mide;Se mide con color;A');
let RR = [['P1',7,8],['P2',6,8],['P3',7,8],['P4',4,8],['P5',6,8]];

function parseRows(t){
  return t.split('\n').map(l => l.trim()).filter(l => l && !/^pregunta[;|]/i.test(l)).map(l => {
    const p = l.split(/[;|]/).map(x => x.trim());
    return {q:p[0] || '', o:p.slice(1,5), c:(p[5] || '').toUpperCase(), ok:!!p[0] && p.length >= 6 && p.slice(1,5).every(Boolean) && /^[A-D]$/i.test(p[5])};
  });
}

function rDQ(){$('#dq').innerHTML = DQ.map((r,i) => `<div class="rrow"><span>P${i + 1} · ${esc(r.q.slice(0,40))}</span><span class="${r.ok ? 'v' : ''}">${r.ok ? 'Válida' : 'Revisar'}</span></div>`).join('') || '<p class="mut">Sin preguntas.</p>'}
function rDR(){
  const n = Math.max(...RR.map(r => +r[2])), m = RR.reduce((a,r) => a + r[1] / r[2], 0);
  $('#dpn').textContent = n;
  $('#dpm').textContent = `${m.toFixed(1)} / ${RR.length}`;
  $('#dch').innerHTML = RR.map(r => `<div title="${Math.round(r[1] / r[2] * 100)}%"><i style="height:${Math.max(6, r[1] / r[2] * 140)}px"></i>${esc(r[0])}</div>`).join('');
}

$('#dp').onclick = () => {const o = $('#dtp'); o.hidden = false; o.value = TPL; try{navigator.clipboard.writeText(TPL); toast('Plantilla copiada. Pégala en una hoja de cálculo.')}catch(e){}};
async function loadQ(f){
  if(!f) return;
  const t = await f.text();
  try{
    DQ = /\.json$/i.test(f.name) ? (() => {
      const j = JSON.parse(t), a = j.preguntas || j;
      return a.map(x => ({q:x.pregunta || '', o:x.opciones || [], c:(x.correcta || '').toUpperCase(), ok:!!x.pregunta && (x.opciones || []).length == 4 && /^[A-D]$/i.test(x.correcta || '')}));
    })() : parseRows(t);
  }catch(e){toast('El archivo no tiene el formato esperado. Revisa la plantilla.'); return;}
  rDQ();
  toast(`${DQ.length} pregunta(s) cargadas`);
}
$('#dz').onclick = () => $('#df').click();
$('#dz').onkeydown = e => {if(e.key == 'Enter' || e.key == ' '){e.preventDefault(); $('#df').click()}};
$('#df').onchange = e => loadQ(e.target.files[0]);
$('#dz').ondragover = e => e.preventDefault();
$('#dz').ondrop = e => {e.preventDefault(); loadQ(e.dataTransfer.files[0])};
$('#de').onclick = () => {
  if(!DQ.length || DQ.some(r => !r.ok)){toast('Hay preguntas por revisar. Corrígelas antes de exportar.'); return;}
  const o = $('#dout');
  o.hidden = false;
  o.value = JSON.stringify({preguntas:DQ.map(r => ({pregunta:r.q, opciones:r.o, correcta:r.c}))}, null, 1);
  toast('Paquete listo: copia el contenido y entrégalo a tus estudiantes.');
};
$('#ri').onclick = () => $('#rf').click();
$('#rf').onchange = async e => {
  const f = e.target.files[0];
  if(!f) return;
  const rows = (await f.text()).split('\n').map(l => l.split(',').map(x => x.trim())).filter(r => r.length == 3 && +r[2] > 0 && !isNaN(+r[1]));
  if(!rows.length){toast('No se encontraron filas válidas (pregunta,aciertos,total).'); return;}
  RR = rows.map(r => [r[0], +r[1], +r[2]]);
  rDR();
  toast('Resultados importados');
};
$$('.side button').forEach(b => b.onclick = () => {$$('.side button').forEach(x => x.removeAttribute('aria-current')); b.setAttribute('aria-current','true')});

const ST = {1:'Paso 1 de 4',2:'Paso 2 de 4',3:'Paso 3 de 4',5:'Paso 4 de 4',6:'Paso 4 de 4',7:''};
$('#ht').innerHTML = H.map((h,i) => `<tr><th>${i + 1}. ${h[0]}</th><td>${h[1]}</td></tr>`).join('');
$('#nav').onclick = e => {const n = e.target.dataset.n; if(n == 'h') $('#help').showModal(); else if(n) show(+n)};

addEventListener('keydown', e => {
  const t = e.target.tagName;
  if(/INPUT|TEXTAREA|SELECT/.test(t) || e.target.isContentEditable || e.ctrlKey || e.metaKey || e.altKey) return;
  const h = $('#help');
  if(e.key == 'Escape'){if(h.open) h.close(); else setFoc(false); return;}
  if(e.key == '?'){h.showModal(); return;}
  if(!$('#s3').classList.contains('on') || h.open) return;
  if(e.key == ' '){if(t == 'BUTTON') return; e.preventDefault(); $('#pl2').click();}
  else if(e.key == 'ArrowRight') $('#nx').click();
  else if(e.key == 'ArrowLeft') $('#pv').click();
  else if(e.key == 'n') $('#next').click();
  else if(e.key == 'f') $('#foc').click();
});

function show(n){
  if([3,5,6].includes(n) && !S.bl.length){S.cu = CU[0]; $('#txt').value = CU[0].txt; load(CU[0].txt)}
  if($('#s3').classList.contains('on')){stop(); leave()}
  $$('section').forEach(s => s.classList.remove('on'));
  const sec = $('#s'+n);
  if(sec) sec.classList.add('on');
  document.body.classList.toggle('doc', n == 7);
  $$('#nav button').forEach(b => b.removeAttribute('aria-current'));
  const nb = $('#nav [data-n="' + (n == 2 ? 2 : 1) + '"]');
  if(nb) nb.setAttribute('aria-current','true');
  $('#step').textContent = ST[n] || '';

  if(n == 1){lib(); contR(); upPrev()}
  if(n == 2){loadVoices(); fillP()}
  if(n == 3){loadVoices(); S.bs = Date.now(); renderR()}
  if(n == 5){if(!S.tq) S.tq = Date.now(); renderQ()}
  if(n == 6) results();
  if(n == 7){rDQ(); rDR()}
  window.scrollTo(0,0);
}

(function(){
  const L = store.get('lc_profiles');
  try{if(matchMedia('(prefers-color-scheme:dark)').matches) P.theme = 'oscuro'}catch(e){}
  if(L && L[0]) P = {...DEF, ...L[0]};
  loadVoices();
  setTimeout(loadVoices, 250);
  setTimeout(loadVoices, 1000);
  fillP();
  $('#cons').checked = consent();
  tf();
  show(1);
})();
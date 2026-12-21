import type { LocaleLiteratureBundle } from './types';

/**
 * Traducción erudita al español de las fuentes primarias del Tarot:
 * 1. Arthur Edward Waite, «La Clave Pictórica del Tarot» (Londres, 1910, Dominio público)
 * 2. Orden Hermética de la Aurora Dorada, «Libro T» (S. L. MacGregor Mathers, c. 1888, Dominio público)
 * 3. Papus (Gérard Encausse), «El Tarot de los Bohemios» (París, 1889, Dominio público) y sistema clásico de Marsella
 * 4. Tarot Sola Busca (Ferrara, c. 1491 — Pinacoteca de Brera / Catálogo del Museo Británico de 1907)
 */

const SEPHIROTH_ES: Record<number, string> = {
  1: '1 · Kéter (Corona)',
  2: '2 · Jojmá (Sabiduría)',
  3: '3 · Biná (Entendimiento)',
  4: '4 · Jésed (Misericordia)',
  5: '5 · Gevurá (Severidad)',
  6: '6 · Tiféret (Belleza)',
  7: '7 · Nétzaj (Victoria)',
  8: '8 · Hod (Esplendor)',
  9: '9 · Yesod (Fundamento)',
  10: '10 · Maljut (Reino)',
};

export const LITERATURE_ES: LocaleLiteratureBundle = {
  waite1910: {
    'major-00': {
      meaningUp:
        'Locura, manía, extravagancia, embriaguez, delirio, frenesí, extravío.',
      meaningRev:
        'Negligencia, ausencia, dispersión, descuido, apatía, nulidad, vanidad.',
      exposition:
        'Con paso ligero, como si la tierra y sus ataduras tuvieran escaso poder para retenerlo, un joven de suntuosas vestiduras se detiene al borde de un precipicio entre las grandes alturas del mundo; contempla la lejanía azul que se extiende ante él —la vastedad del cielo más que la perspectiva del abismo—. Su ademán de marcha anhelosa sigue patente, aunque en ese instante permanezca inmóvil; su perro continúa saltando. El borde que se abre sobre la profundidad no le infunde terror; es como si los ángeles aguardaran para sostenerlo en caso de arrojarse desde la altura. Su semblante rebosa inteligencia y ensueño expectante. Lleva una rosa en una mano y en la otra una vara primorosa, de la que pende sobre su hombro derecho un zurrón curiosamente bordado. Es un príncipe del otro mundo en tránsito por este, todo ello en medio del esplendor matinal y el aire vivo. El sol, que brilla a sus espaldas, sabe de dónde vino, adónde va y cómo regresará por otro camino al cabo de muchos días. Es el espíritu en busca de experiencia. Numerosos símbolos de los Misterios Instituidos se resumen en esta carta, la cual invierte, bajo altas garantías, todas las confusiones que la precedieron. En su Manual de Cartomancia, Grand Orient sugiere curiosamente el oficio del Loco Místico como parte de su procedimiento en la adivinación superior, aunque quizá se requieran dones superiores a los ordinarios para llevarlo a la práctica. Veremos qué suerte corre la carta según las artes vulgares de la buenaventura, lo cual servirá de ejemplo, para quienes sepan discernir, del hecho —por lo demás tan evidente— de que los Triunfos Mayores no tuvieron originalmente cabida en las artes del azar psíquico, cuando los naipes se emplean como fichas y pretextos. Sin embargo, sabemos muy poco de las circunstancias en que surgió ese arte. Las explicaciones convencionales dicen que el Loco significa la carne y la vida sensitiva, y por una peculiar sátira su nombre subsidiario fue en otro tiempo el alquimista, como representación de la locura en su grado más insensato.',
    },
    'major-01': {
      meaningUp:
        'Destreza, diplomacia, desenvoltura, sutileza; enfermedad, dolor, pérdida, desastre, celadas de enemigos; confianza en sí mismo, voluntad; el Consultante, si es varón.',
      meaningRev:
        'Médico, mago, trastorno mental, deshonra, desasosiego.',
      exposition:
        'Una figura juvenil vestida con la túnica de un mago, de semblante semejante al del divino Apolo, con sonrisa confiada y ojos resplandecientes. Sobre su cabeza aparece el misterioso signo del Espíritu Santo, el signo de la vida, como un cordón sin fin que forma la figura del número ocho en posición horizontal. Alrededor de su cintura lleva un ceñidor en forma de serpiente que parece devorar su propia cola. Esto resulta familiar a la mayoría como símbolo convencional de la eternidad, pero aquí indica más especialmente la eternidad del logro en el espíritu. En la mano derecha del Mago hay una vara alzada hacia el cielo, mientras que la mano izquierda señala hacia la tierra. Este signo dual es conocido en grados muy elevados de los Misterios Instituidos; muestra el descenso de la gracia, la virtud y la luz, atraídas desde lo alto y derivadas hacia lo inferior. La sugerencia en todo el conjunto es, por tanto, la posesión y comunicación de los Poderes y Dones del Espíritu. Sobre la mesa ante el Mago se hallan los símbolos de los cuatro palos del Tarot, que significan los elementos de la vida natural, dispuestos como piezas ante el adepto, quien los adapta según su voluntad. Debajo crecen rosas y lirios —la flor del campo y el lirio de los valles— convertidos en flores de jardín para mostrar el cultivo de la aspiración. Esta carta significa el móvil divino en el hombre, reflejo de Dios, la voluntad en la liberación de su unión con lo que está arriba. Es también la unidad del ser individual en todos los planos y, en un sentido muy elevado, el pensamiento en su fijación. Con referencia adicional a lo que he denominado el signo de la vida y su relación con el número ocho, cabe recordar que el gnosticismo cristiano habla del renacimiento en Cristo como un paso «hacia la Ogdóada». Ese número místico recibe los nombres de la Jerusalén celeste, la Tierra que mana leche y miel, el Espíritu Santo y la Tierra del Señor. Según el martinismo, el ocho es el número de Cristo.',
    },
    'major-02': {
      meaningUp:
        'Secretos, misterio, el porvenir aún no revelado; la mujer que interesa al Consultante, si es varón; la Consultante misma, si es mujer; silencio, tenacidad; misterio, sabiduría, ciencia.',
      meaningRev:
        'Pasión, ardor moral o físico, presunción, conocimiento superficial.',
      exposition:
        'Tiene el creciente lunar a sus pies, una diadema con cuernos sobre la cabeza, con un globo en el centro, y una gran cruz solar sobre el pecho. En el rollo que sostiene entre sus manos está inscrita la palabra Torá, que significa la Ley Mayor, la Ley Secreta y el segundo sentido del Verbo. Queda parcialmente cubierto por su manto para mostrar que algunas cosas se dan a entender y otras se pronuncian. Está sentada entre las columnas blanca y negra —J. y B.— del Templo místico, y tras ella se extiende el velo del Templo, bordado con palmas y granadas. Sus vestiduras son fluidas y vaporosas, y el manto evoca la luz: un resplandor trémulo. Se la ha llamado la Ciencia Oculta en el umbral del Santuario de Isis, pero es en verdad la Iglesia Secreta, la Casa que pertenece a Dios y al hombre. Representa también las Segundas Bodas del Príncipe que ya no es de este mundo; es la Esposa y Madre espiritual, la hija de las estrellas y el Jardín Superior del Edén. Es, en suma, la Reina de la luz prestada, mas esta es la luz de todos. Es la Luna alimentada con la leche de la Madre Suprema. En cierto modo, es también la Madre Suprema misma, es decir, su luminoso reflejo. En este sentido de reflejo, su nombre más verdadero y excelso en la Cábala es Shejiná: la gloria que cohabita. Según la Cábala, existe una Shejiná tanto arriba como abajo. En el mundo superior se llama Biná, el Entendimiento Supremo que refleja hacia las emanaciones inferiores. En el mundo inferior es Maljut, entendido dicho mundo para este fin como un Reino bendito, siendo aquello por lo que es bendecido la Gloria Moradora. Místicamente hablando, la Shejiná es la Esposa Espiritual del hombre justo, y cuando este lee la Ley, ella le confiere su sentido divino. En ciertos aspectos, esta carta es la más alta y sagrada de los Arcanos Mayores.',
    },
    'major-03': {
      meaningUp:
        'Fecundidad, acción, iniciativa, longevidad; lo desconocido, lo clandestino; también dificultad, duda, ignorancia.',
      meaningRev:
        'Luz, verdad, esclarecimiento de asuntos intrincados, regocijos públicos; según otra lectura, vacilación.',
      exposition:
        'Una figura majestuosa, sentada, con ricas vestiduras y porte regio, como hija del cielo y de la tierra. Su diadema consta de doce estrellas reunidas en haz. El símbolo de Venus figura en el escudo que reposa junto a ella. Frente a ella madura un campo de trigo, y más allá cae una cascada de agua. El cetro que empuña está coronado por el globo de este mundo. Ella es el Jardín Inferior del Edén, el Paraíso Terrenal, todo cuanto simboliza la casa visible del hombre. No es la Reina del Cielo, pero sí sigue siendo refugio de pecadores, la madre fecunda de millares. Hay también ciertos aspectos en los que se la ha descrito con acierto como el deseo y sus alas, como la mujer vestida de sol, como la Gloria del Mundo y el velo del Sancta Sanctorum; mas no es, debo añadir, el alma que ha alcanzado alas, a menos que todo el simbolismo se compute de otro modo desacostumbrado. Ella es, ante todo, la fecundidad universal y el sentido exterior del Verbo. Esto resulta evidente, pues ningún mensaje directo se ha dado al hombre como el que porta la mujer; sin embargo, ella misma no conlleva su interpretación. En otro orden de ideas, la carta de la Emperatriz significa la puerta por la que se obtiene entrada a esta vida, como al Jardín de Venus; y luego el camino que conduce fuera de él, hacia lo que está más allá, es el secreto conocido por la Suma Sacerdotisa, comunicado por ella a los elegidos. La mayoría de las antiguas atribuciones de esta carta yerran por completo en el simbolismo, como por ejemplo su identificación con el Verbo, la Naturaleza Divina, la Tríada y demás.',
    },
    'major-04': {
      meaningUp:
        'Estabilidad, poder, protección, realización; un gran personaje; auxilio, razón, convicción; también autoridad y voluntad.',
      meaningRev:
        'Benevolencia, compasión, crédito; también confusión para los enemigos, obstrucción, inmadurez.',
      exposition:
        'Lleva una forma de la cruz ansata por cetro y un globo en la mano izquierda. Es un monarca coronado —imponente, majestuoso— sentado en un trono cuyos brazos están rematados al frente por cabezas de carnero. Representa lo ejecutivo y la realización, el poder de este mundo revestido aquí con los más elevados de sus atributos naturales. En ocasiones se le representa sentado sobre una piedra cúbica, lo cual, sin embargo, confunde algunas cuestiones. Es el poder viril al que responde la Emperatriz, y en este sentido es aquel que busca descorrer el Velo de Isis; con todo, ella permanece virgen intacta. Debe entenderse que esta carta y la de la Emperatriz no representan exactamente la condición de la vida conyugal, aunque tal estado quede implícito. En la superficie, como he indicado, encarnan la realeza mundana, encumbrada en los sitiales de los poderosos; pero por encima de ello se insinúa otra presencia. Significan también —y la figura masculina en especial— la realeza superior que ocupa el trono intelectual. De aquí dimana el señorío del pensamiento antes que el del mundo animal. Ambas personalidades, cada cual a su manera, están «llenas de extraña experiencia», mas la suya no es conscientemente la sabiduría que bebe de un mundo más alto. Se ha descrito al Emperador como (a) la voluntad en su forma encarnada, aunque esta es solo una de sus aplicaciones, y (b) como una expresión de las virtualidades contenidas en el Ser Absoluto, lo cual es pura fantasía.',
    },
    'major-05': {
      meaningUp:
        'Matrimonio, alianza, cautiverio, servidumbre; según otro parecer, misericordia y bondad; inspiración; el hombre al que recurre el Consultante.',
      meaningRev:
        'Sociedad, buen entendimiento, concordia, bondad excesiva, debilidad.',
      exposition:
        'Ciñe la triple corona y está sentado entre dos columnas, aunque no son las del Templo custodiado por la Suma Sacerdotisa. En la mano izquierda sostiene un cetro rematado en la triple cruz, y con la derecha hace el bien conocido signo eclesiástico llamado del esoterismo, que distingue entre la parte manifiesta y la oculta de la doctrina. Cabe observar a este respecto que la Suma Sacerdotisa no hace signo alguno. A sus pies yacen las llaves cruzadas, y dos ministros sacerdotales revestidos de alba se arrodillan ante él. Se le ha llamado habitualmente el Papa, que es una aplicación particular del oficio más general que simboliza. Es el poder rector de la religión externa, así como la Suma Sacerdotisa es el genio dominante del poder esotérico y retirado. Los verdaderos significados de esta carta han padecido lamentables mezclas a manos de casi todos los autores. Grand Orient afirma con acierto que el Hierofante es la potestad de las llaves, la doctrina ortodoxa exotérica y el aspecto exterior de la vida que conduce a la doctrina; pero ciertamente no es el príncipe de la doctrina oculta, como ha sugerido otro comentarista. Es más bien la suma de toda la teología cuando ha pasado a su máxima rigidez de expresión; mas simboliza asimismo todo cuanto es recto y sagrado en el plano manifiesto. Como tal, es el cauce de la gracia perteneciente al mundo de la institución, distinto del de la Naturaleza, y es el guía de salvación para el género humano en conjunto. Es el orden y la cabeza de la jerarquía reconocida, reflejo de otro orden jerárquico mayor; pero puede acontecer que el pontífice olvide el sentido de este su estado simbólico y obre como si encerrara dentro de sus propias medidas todo aquello que su signo significa o que su símbolo procura manifestar. No es, como se ha creído, la filosofía —salvo en su vertiente teológica—; no es la inspiración; y no es la religión, si bien constituye un modo de su expresión.',
    },
    'major-06': {
      meaningUp:
        'Atracción, amor, belleza, pruebas superadas.',
      meaningRev:
        'Fracaso, designios insensatos. Otra versión habla de matrimonio frustrado y contrariedades de toda índole.',
      exposition:
        'El sol resplandece en el cenit, y debajo se cierne una gran figura alada con los brazos extendidos, derramando sus influjos. En primer plano hay dos figuras humanas, varón y mujer, desnudos el uno ante la otra, cual Adán y Eva cuando habitaron por vez primera el paraíso del cuerpo terrenal. Detrás del hombre se alza el Árbol de la Vida, que da doce frutos, y detrás de la mujer el Árbol de la Ciencia del Bien y del Mal, alrededor del cual se enrosca la serpiente. Las figuras evocan juventud, virginidad, inocencia y el amor antes de verse contaminado por el burdo deseo material. Esta es, con toda sencillez, la carta del amor humano, presentado aquí como parte del camino, la verdad y la vida. Sustituye, recurriendo a los primeros principios, a la antigua carta del matrimonio que describí anteriormente, así como a las insensateces posteriores que representaban al hombre entre el vicio y la virtud. En un sentido muy elevado, la carta es un misterio de la Alianza y del Sabbat. Lo sugerido respecto de la mujer es que significa aquella atracción hacia la vida sensitiva que lleva consigo la idea de la Caída del Hombre, pero es más bien la obra de una Ley Secreta de la Providencia que una tentadora voluntaria y consciente. Es por medio de su falta imputada como el hombre habrá de levantarse finalmente, y solo por ella puede completarse. La carta es, pues, a su manera, otro indicio tocante al gran misterio de la condición femenina. Los antiguos significados se desmoronan necesariamente junto con las viejas estampas, pero incluso como interpretaciones de estas últimas, algunos resultaban lugares comunes y otros eran falsos en su simbolismo.',
    },
    'major-07': {
      meaningUp:
        'Socorro, providencia; también guerra, triunfo, presunción, venganza, tribulación.',
      meaningRev:
        'Motín, querella, disputa, litigio, derrota.',
      exposition:
        'Una figura erguida y principesca que empuña una espada desenvainada y corresponde, en líneas generales, a la descripción tradicional ofrecida en la primera parte. Sobre los hombros del héroe victorioso se suponen el Urim y el Tumim. Ha llevado cautiva la cautividad; representa la conquista en todos los planos: en la mente, en la ciencia, en el progreso y en ciertas pruebas de iniciación. Ha respondido así a la esfinge, y por tal motivo he aceptado la variante de Éliphas Lévi: dos esfinges tiran de su carro. Es, por encima de todo, el triunfo en la mente. Por esta razón ha de comprenderse: (a) que la pregunta de la esfinge atañe a un Misterio de la Naturaleza y no al mundo de la Gracia, al cual el auriga no sabría ofrecer respuesta; (b) que los planos de su conquista son manifiestos o externos, y no interiores; (c) que la liberación que él efectúa puede dejarlo a sí mismo cautivo del entendimiento lógico; (d) que las pruebas de iniciación que ha superado victoriosamente han de entenderse en sentido físico o racional; y (e) que si llegara ante las columnas de aquel Templo entre las cuales se sienta la Suma Sacerdotisa, no podría abrir el rollo llamado Torá, ni sabría responder si ella lo interrogase. No es la realeza hereditaria ni es el sacerdocio.',
    },
    'major-08': {
      meaningUp:
        'Poder, energía, acción, valor, magnanimidad; también éxito completo y honores.',
      meaningRev:
        'Despotismo, abuso de poder, debilidad, discordia y, en ocasiones, incluso deshonra.',
      exposition:
        'Una mujer, sobre cuya cabeza se cierne el mismo símbolo de la vida que vimos en la carta del Mago, cierra las fauces de un león. El único punto en que este diseño difiere de las representaciones convencionales es que su benéfica fortaleza ya ha subyugado al león, el cual es conducido mediante una guirnalda de flores. Por razones que me satisfacen plenamente, esta carta ha sido intercambiada con la de la Justicia, numerada habitualmente como ocho. Puesto que la variación no entraña nada relevante para el lector, no hay motivo para explicarla. La Fortaleza, en uno de sus aspectos más excelsos, se vincula al Divino Misterio de la Unión; la virtud, desde luego, obra en todos los planos y de todos toma su simbolismo. Se enlaza igualmente con la inocencia inviolada y con la fuerza que reside en la contemplación. Estos sentidos más altos son, sin embargo, materia de inferencia, y no sugiero que resulten transparentes en la superficie de la carta. Se insinúan de modo velado mediante la cadena de flores, que significa, entre muchas otras cosas, el yugo suave y la carga ligera de la Ley Divina cuando ha sido acogida en lo más íntimo del corazón. La carta nada tiene que ver con la confianza en uno mismo en el sentido corriente, aunque así se haya sugerido, sino con la confianza de aquellos cuya fortaleza es Dios y que en Él han hallado su refugio. Hay un aspecto en el cual el león significa las pasiones, y aquella que se llama Fuerza es la naturaleza superior en su liberación. Ha caminado sobre el áspid y el basilisco, y ha hollado al león y al dragón.',
    },
    'major-09': {
      meaningUp:
        'Prudencia, circunspección; asimismo, y de manera especial, traición, disimulo, picardía, corrupción.',
      meaningRev:
        'Ocultamiento, disfraz, astucia política, temor, cautela irrazonada.',
      exposition:
        'La única variación respecto de los modelos convencionales en esta carta consiste en que la lámpara no queda parcialmente envuelta en el manto de su portador, quien funde la idea del Anciano de los Días con la de la Luz del Mundo. Es una estrella la que brilla dentro del farol. He dicho que esta es una carta de logro, y para ampliar tal concepción se muestra a la figura alzando su fanal sobre una eminencia. Por consiguiente, el Ermitaño no es, según explicó Court de Gebelin, un sabio en busca de la verdad y la justicia; ni es tampoco, como propone una explicación posterior, un ejemplo particular de experiencia. Su faro insinúa que «donde yo estoy, vosotros también podéis estar». Es además una carta comprendida de modo harto erróneo cuando se la relaciona con la idea del aislamiento oculto como protección del magnetismo personal contra toda mezcla. Esta es una de las interpretaciones frívolas que debemos a Éliphas Lévi. Fue adoptada por la Orden Francesa del Martinismo, y algunos de nosotros hemos oído hablar largamente de la Filosofía Silenciosa y Desconocida envuelta en su manto para sustraerla al conocimiento de los profanos. En el verdadero martinismo, la significación del término «Filósofo Desconocido» pertenecía a otro orden. No aludía al ocultamiento deliberado de los Misterios Instituidos —y mucho menos de sus sucedáneos—, sino, al igual que la carta misma, a la verdad de que los Misterios Divinos aseguran su propia protección frente a quienes no están preparados.',
    },
    'major-10': {
      meaningUp:
        'Destino, fortuna, éxito, elevación, suerte, felicidad.',
      meaningRev:
        'Aumento, abundancia, superfluidad.',
      exposition:
        'En este símbolo he seguido de nuevo la reconstrucción de Éliphas Lévi, quien proporcionó varias variantes. Es legítimo —como ya he señalado— emplear simbolismo egipcio cuando sirve a nuestro propósito, siempre que ello no implique teoría alguna sobre el origen del Tarot. He presentado, sin embargo, a Tifón en su forma serpentina. El simbolismo, por supuesto, no es exclusivamente egipcio, pues los cuatro Seres Vivientes de Ezequiel ocupan los ángulos de la carta, y la rueda misma sigue otras indicaciones de Lévi acerca de la visión de Ezequiel como ilustración de esta Clave particular del Tarot. Tanto para el ocultista francés como en el diseño mismo, la imagen simbólica representa el movimiento perpetuo de un universo fluídico y el flujo de la vida humana. La Esfinge es el equilibrio en medio de él. La transliteración de Taro como Rota aparece inscrita en la rueda, alternada con las letras del Nombre Divino, para mostrar que la Providencia está implícita en todo. Mas esta es la intención divina en lo interior, y la intención análoga en lo exterior queda ejemplificada por los cuatro Seres Vivientes. A veces se representa a la esfinge echada sobre un pedestal superior, lo cual defrauda el simbolismo al anular la idea esencial de estabilidad en medio del movimiento. Detrás de la noción general expresada en el símbolo subyace la negación del azar y de la fatalidad que este entraña. Puede añadirse que, desde los días de Lévi en adelante, las explicaciones ocultistas de esta carta resultan —incluso para el propio ocultismo— singularmente fatuas. Se ha dicho que significa principio, fecundidad, honor viril, autoridad rectora, etcétera. Los dictámenes de la cartomancia común superan esto en su propio plano.',
    },
    'major-11': {
      meaningUp:
        'Equidad, rectitud, probidad, poder ejecutivo; triunfo de la parte merecedora ante la ley.',
      meaningRev:
        'La ley en todos sus ramos, complicaciones legales, fanatismo, parcialidad, severidad excesiva.',
      exposition:
        'Dado que esta carta sigue el simbolismo tradicional y comporta ante todo sus significados manifiestos, poco hay que añadir fuera de las breves consideraciones reunidas en la primera parte, a la que remito al lector. Se advertirá, no obstante, que la figura está sentada entre columnas, al igual que la Suma Sacerdotisa, y por ello parece conveniente señalar que el principio moral que retribuye a cada hombre según sus obras —aunque, por supuesto, guarda estricta analogía con cosas más altas— difiere en su esencia de la justicia espiritual implicada en la idea de la elección. Esta última pertenece a un orden misterioso de la Providencia, en virtud del cual es dado a ciertos hombres concebir la idea de consagrarse a lo más excelso. Su obrar es semejante al soplo del Espíritu allí donde quiere, y no poseemos canon crítico ni fundamento explicativo alguno respecto de ello. Es análogo a la posesión de los dones feéricos, los altos dones y los dones graciosos del poeta: se tienen o no se tienen, y su presencia es tan misteriosa como su ausencia. La ley de la Justicia, sin embargo, no queda comprometida por ninguna de ambas alternativas. En conclusión, las columnas de la Justicia se abren hacia un mundo y las de la Suma Sacerdotisa hacia otro.',
    },
    'major-12': {
      meaningUp:
        'Sabiduría, circunspección, discernimiento, pruebas, sacrificio, intuición, adivinación, profecía.',
      meaningRev:
        'Egoísmo, la muchedumbre, el cuerpo político.',
      exposition:
        'El patíbulo del que pende forma una cruz Tau, mientras que la figura —por la posición de las piernas— traza una cruz gamada. Un nimbo rodea la cabeza del aparente mártir. Debe observarse: (1) que el árbol del sacrificio es madera viva, con hojas en sus ramas; (2) que el rostro expresa profundo arrobamiento, no sufrimiento; (3) que la figura, en su conjunto, sugiere vida en suspensión, pero vida y no muerte. Es una carta de profunda significación, mas toda ella se halla velada. Uno de sus editores sugiere que Éliphas Lévi desconocía su sentido, lo cual es indudable, como tampoco lo conocía el propio editor. Se la ha llamado falsamente carta de martirio, carta de prudencia, carta de la Gran Obra, carta del deber; pero podemos agotar todas las interpretaciones publicadas y no hallar sino vanidad. Diré con toda sencillez, por mi parte, que expresa la relación, en uno de sus aspectos, entre lo Divino y el Universo. Quien logre comprender que la historia de su naturaleza superior se halla encerrada en este simbolismo recibirá vislumbres de un gran despertar posible, y sabrá que tras el sagrado Misterio de la Muerte aguarda un glorioso Misterio de Resurrección.',
    },
    'major-13': {
      meaningUp:
        'Fin, mortalidad, destrucción, corrupción; asimismo, para un varón, pérdida de un benefactor; para una mujer, muchas contrariedades; para una doncella, frustración de proyectos matrimoniales.',
      meaningRev:
        'Inercia, sueño, letargo, petrificación, sonambulismo; esperanza destruida.',
      exposition:
        'El velo o máscara de la vida se perpetúa en el cambio, la transformación y el tránsito de lo inferior a lo superior, y ello se representa con mayor propiedad en el Tarot rectificado mediante una de las visiones apocalípticas que con la tosca noción del esqueleto segador. Detrás de esta imagen yace todo el mundo del ascenso en el espíritu. El misterioso jinete avanza lentamente portando un estandarte negro blasonado con la Rosa Mística, que significa la vida. Entre dos torres, al borde del horizonte, resplandece el sol de la inmortalidad. El jinete no lleva arma visible, pero el rey, el niño y la doncella caen ante él, mientras un prelado con las manos juntas aguarda su fin. No debería hacer falta señalar que la alusión a la muerte hecha a propósito de la carta precedente ha de entenderse, naturalmente, en sentido místico, mas no ocurre así en el caso actual. El tránsito natural del hombre hacia la siguiente etapa de su ser es o puede ser una forma de su progreso; pero la entrada exótica y casi desconocida, aún en esta vida, en el estado de muerte mística constituye un cambio en la forma de la conciencia y el paso a un estado del cual la muerte ordinaria no es ni senda ni puerta. Las explicaciones ocultistas existentes sobre la decimotercera carta son, en general, mejores de lo habitual: renacimiento, creación, destino, renovación y demás.',
    },
    'major-14': {
      meaningUp:
        'Economía, moderación, frugalidad, administración, acomodo.',
      meaningRev:
        'Asuntos relativos a iglesias, religiones, sectas, el sacerdocio, a veces incluso el sacerdote que desposará al Consultante; también desunión, combinaciones desafortunadas, intereses contrapuestos.',
      exposition:
        'Un ángel alado, con el signo del sol sobre la frente y en el pecho el cuadrado y el triángulo del septenario. Hablo de él en género masculino, pero la figura no es ni varón ni mujer. Se considera que trasiega las esencias de la vida de un cáliz a otro. Apoya un pie sobre la tierra y el otro sobre las aguas, ilustrando así la naturaleza de dichas esencias. Un sendero directo asciende hacia unas cumbres en el límite del horizonte, y por encima brilla una gran luz a través de la cual se distingue vagamente una corona. Aquí reside una parte del Secreto de la Vida Eterna, en la medida en que es accesible al hombre en su encarnación. Todos los emblemas convencionales quedan descartados en este diseño, así como los significados habituales referidos a los cambios de las estaciones, el movimiento perpetuo de la vida e incluso la combinación de ideas. Es falso, además, afirmar que la figura simboliza el genio del sol, aunque constituya la analogía de la luz solar realizada en la tercera parte de nuestra triplicidad humana. Se la llama Templanza de modo imaginativo porque, cuando su norma rige nuestra conciencia, templa, combina y armoniza la naturaleza psíquica y la material. Bajo esa ley conocemos en nuestra parte racional algo de dónde venimos y adónde vamos.',
    },
    'major-15': {
      meaningUp:
        'Estrago, violencia, vehemencia, esfuerzos extraordinarios, fuerza, fatalidad; aquello que está predestinado, pero no por ello es maligno.',
      meaningRev:
        'Fatalidad funesta, debilidad, mezquindad, ceguera.',
      exposition:
        'El diseño constituye un acomodo, término medio o armonía entre varios motivos mencionados en la primera parte. El Macho Cabrío cornudo de Mendes, con alas semejantes a las de un murciélago, se yergue sobre un altar. En la boca del estómago lleva el signo de Mercurio. Su mano derecha está alzada y extendida, siendo el reverso de aquella bendición impartida por el Hierofante en la quinta carta. En la mano izquierda sostiene una gran antorcha llameante invertida hacia la tierra. En su frente aparece un pentagrama invertido. Al frente del altar hay una argolla de la que parten dos cadenas hacia el cuello de dos figuras, varón y mujer. Estas son análogas a las de la quinta carta, cual Adán y Eva después de la Caída. Aquí se muestra la cadena y la fatalidad de la vida material. Las figuras tienen cola para significar la naturaleza animal, pero hay inteligencia humana en sus rostros, y aquel que se encumbra sobre ellas no ha de ser su amo para siempre. Aun ahora, él mismo es un siervo, sostenido por el mal que habita en su interior y ciego ante la libertad del servicio. Con mayor escarnio del habitual hacia las artes que pretendía respetar e interpretar como maestro, Éliphas Lévi afirma que la figura bafomética es la ciencia oculta y la magia. Otro comentarista sostiene que en el mundo divino significa predestinación, pero no existe correspondencia en aquel mundo con las cosas que aquí abajo pertenecen a la bestia. Lo que verdaderamente significa es el Morador en el Umbral, fuera del Jardín Místico, cuando son expulsados de él quienes comieron el fruto prohibido.',
    },
    'major-16': {
      meaningUp:
        'Miseria, angustia, indigencia, adversidad, calamidad, deshonra, engaño, ruina. Es en particular una carta de catástrofe imprevista.',
      meaningRev:
        'Según una versión, lo mismo en menor grado; también opresión, encarcelamiento, tiranía.',
      exposition:
        'Las explicaciones ocultistas asociadas a esta carta son exiguas y en su mayoría desconcertantes. Resulta ocioso señalar que representa la ruina en todos sus aspectos, pues lleva esa evidencia a flor de piel. Se afirma además que contiene la primera alusión a un edificio material, pero no concibo que la Torre sea más o menos material que las columnas halladas en tres casos precedentes. No veo fundamento alguno para que Papus suponga que representa literalmente la caída de Adán, aunque hay más razones a favor de su alternativa: que significa la materialización del verbo espiritual. El bibliógrafo Christian imagina que es la caída de la mente al procurar penetrar el misterio de Dios. Coincido más bien con Grand Orient en que representa la ruina de la Casa de la Vida cuando el mal ha prevalecido en ella, y sobre todo el desgarramiento de una Casa de Doctrina; entiendo, empero, que la referencia alude a una Casa de Falsedad. Ilustra también del modo más cabal la antigua verdad de que «si el Señor no edifica la casa, en vano trabajan los que la edifican». En cierto sentido, la catástrofe es un reflejo de la carta anterior, mas no por el lado del simbolismo que intenté indicar en ella. Se trata más bien de una cuestión de analogía: una concierne a la caída en el estado material y animal, mientras que la otra significa la destrucción en el plano intelectual. Se ha hablado de la Torre como el castigo del orgullo y el intelecto abrumado en su empeño por penetrar el Misterio de Dios; pero en ninguno de ambos casos dan cuenta estas explicaciones de las dos personas que sufren la caída. Una es la letra muerta vaciada de sentido y la otra su falsa interpretación. En un plano todavía más hondo, puede significar también el fin de una dispensación, aunque no cabe aquí examinar cuestión tan intrincada.',
    },
    'major-17': {
      meaningUp:
        'Pérdida, hurto, privación, abandono; otra lectura señala esperanza y perspectivas luminosas.',
      meaningRev:
        'Arrogancia, altivez, impotencia.',
      exposition:
        'Una gran estrella radiante de ocho rayos, rodeada por siete estrellas menores, también de ocho rayos. La figura femenina del primer plano está completamente desnuda. Su rodilla izquierda descansa sobre la tierra y su pie derecho sobre el agua. Vierte Agua de Vida desde dos grandes cántaros, regando el mar y la tierra. Tras ella se eleva el terreno y a la derecha hay un arbusto o árbol donde se posa un ave. La figura expresa juventud y belleza eternas. La estrella es la estrella flamígera que figura en el simbolismo masónico, aunque allí ha sido objeto de confusión. Aquello que la figura comunica a la escena viviente es la sustancia de los cielos y de los elementos. Se ha dicho con acierto que las divisas de esta carta son «Aguas de Vida gratuitamente» y «Dones del Espíritu». El compendio de varias explicaciones vulgares afirma que es una carta de esperanza. En otros planos se la ha certificado como inmortalidad y luz interior. Para la mayoría de las mentes preparadas, la figura aparecerá como el arquetipo de la Verdad desvelada, gloriosa en su belleza imperecedera, derramando sobre las aguas del alma una parte y medida de su inestimable posesión. Mas en realidad es la Gran Madre en la sefirá cabalística de Biná, que es el Entendimiento Supremo, quien comunica su influjo a las Sefirot inferiores en la medida en que estas pueden recibirlo.',
    },
    'major-18': {
      meaningUp:
        'Enemigos ocultos, peligro, calumnia, tinieblas, terror, engaño, fuerzas ocultas, error.',
      meaningRev:
        'Inestabilidad, inconstancia, silencio, grados menores de engaño y error.',
      exposition:
        'La distinción entre esta carta y algunos modelos convencionales radica en que la luna crece hacia lo que se denomina el lado de la misericordia, a la derecha del observador. Posee dieciséis rayos principales y dieciséis secundarios. La carta representa la vida de la imaginación separada de la vida del espíritu. El sendero entre las torres es la salida hacia lo desconocido. El perro y el lobo encarnan los temores de la mente natural ante ese lugar de tránsito, cuando solo dispone de luz reflejada para guiarse. Esta última referencia ofrece la clave de otra forma de simbolismo. La luz intelectual es un reflejo, y más allá de ella yace el misterio ignoto que no puede manifestar. Ilumina nuestra naturaleza animal, cuyos arquetipos aparecen abajo: el perro, el lobo y aquello que asciende de las profundidades, la tendencia innominada y monstruosa que es inferior a la bestia salvaje. Pugna por alcanzar manifestación, lo cual se simboliza al arrastrarse desde el abismo de las aguas hacia la tierra, pero por lo general vuelve a hundirse allí de donde brotó. El rostro de la mente dirige una mirada serena sobre la agitación inferior; cae el rocío del pensamiento; el mensaje es: «Paz, sosiégate»; y puede acontecer que sobrevenga la calma en la naturaleza animal mientras el abismo subterráneo cesa de engendrar formas.',
    },
    'major-19': {
      meaningUp:
        'Felicidad material, matrimonio dichoso, contentamiento.',
      meaningRev:
        'Lo mismo en un grado menor.',
      exposition:
        'El niño desnudo montado sobre un caballo blanco y enarbolando un estandarte rojo ya ha sido mencionado como el mejor simbolismo vinculado a esta carta. Es el destino del Oriente Sobrenatural y la grande y santa luz que precede a la interminable procesión de la humanidad cuando sale del jardín amurallado de la vida sensitiva y emprende el camino de regreso al hogar. La carta significa, por tanto, el tránsito desde la luz manifiesta de este mundo —representada por el sol glorioso de la tierra— hacia la luz del mundo venidero, que antecede a la aspiración y queda tipificada por el corazón de un niño. Pero esta última alusión es de nuevo la clave de otro aspecto del simbolismo. El sol es el de la conciencia en el espíritu: la luz directa como antítesis de la luz reflejada. El tipo característico de la humanidad se ha vuelto en ella un niño pequeño: niño en el sentido de la sencillez e inocencia en el sentido de la sabiduría. En esa sencillez lleva el sello de la Naturaleza y del Arte; en esa inocencia significa el mundo restaurado. Cuando el espíritu consciente de sí ha despuntado en la conciencia por encima de la mente natural, esa mente renovada conduce a la naturaleza animal en estado de perfecta conformidad.',
    },
    'major-20': {
      meaningUp:
        'Cambio de posición, renovación, desenlace. Otra versión especifica pérdida total a causa de un pleito.',
      meaningRev:
        'Debilidad, pusilanimidad, simplicidad; también deliberación, decisión, sentencia.',
      exposition:
        'He dicho que este símbolo es esencialmente invariable en todas las barajas del Tarot, o al menos que sus variantes no alteran su carácter. El gran ángel aparece aquí rodeado de nubes, pero hace sonar su trompeta con pendón, y en el pendón se despliega como de costumbre la cruz. Los muertos se levantan de sus sepulcros: una mujer a la derecha, un hombre a la izquierda y entre ambos su hijo, vuelto de espaldas. Sin embargo, en esta carta son más de tres los que resucitan, y se ha juzgado oportuno introducir esta variante para ilustrar la insuficiencia de las explicaciones corrientes. Cabe advertir que todas las figuras se funden en una sola actitud de asombro, adoración y éxtasis. Es la carta que registra la consumación de la gran obra de transformación en respuesta a la llamada de lo Supremo, llamada que se oye y se responde desde el interior. Aquí se insinúa una significación que no conviene llevar más lejos en este lugar. ¿Qué es aquello que en nosotros hace sonar una trompeta ante la cual todo lo inferior de nuestra naturaleza se alza en respuesta, casi en un instante, casi en un abrir y cerrar de ojos? Siga representando esta carta, para quienes no puedan ver más allá, el Juicio Final y la resurrección en el cuerpo natural; mas quienes posean ojos interiores miren y descubran con ellos. Comprenderán que en el pasado fue llamada con verdad carta de la vida eterna, y por esta razón puede compararse con aquella que lleva el nombre de la Templanza.',
    },
    'major-21': {
      meaningUp:
        'Éxito asegurado, recompensa, viaje, ruta, emigración, huida, cambio de lugar.',
      meaningRev:
        'Inercia, fijeza, estancamiento, permanencia.',
      exposition:
        'Puesto que este mensaje final de los Triunfos Mayores permanece inalterado —y en verdad inalterable— en su diseño, su sentido más hondo ya ha sido parcialmente descrito. Representa asimismo la perfección y el fin del Cosmos, el secreto que encierra en su seno y el arrobamiento del universo cuando se comprende a sí mismo en Dios. Es además el estado del alma en la conciencia de la Visión Divina, reflejada desde el espíritu que se conoce a sí mismo. Mas tales significados no menoscaban lo que he expuesto respecto de su plano material. Posee más de un mensaje en el orden macrocósmico y es, por ejemplo, el estado del mundo restaurado cuando la ley de la manifestación haya sido llevada al más alto grado de perfección natural. Pero quizá sea más especialmente una historia del pasado, referida a aquel día en que todo fue declarado bueno, cuando las estrellas del alba cantaban juntas y todos los Hijos de Dios prorrumpían en júbilo. Una de las peores explicaciones sobre esta carta pretende que la figura simboliza al Mago al alcanzar el supremo grado de iniciación; otra versión dice que representa lo absoluto, lo cual resulta ridículo. Se ha afirmado que la figura encarna la Verdad, atribución que corresponde más propiamente a la decimoséptima carta. Por último, se la ha llamado la Corona de los Magos.',
    },
    'wands-01': {
      meaningUp:
        'Creación, invención, empresa, las fuerzas que de ello resultan; principio, comienzo, fuente; nacimiento, familia, origen y, en cierto sentido, la virilidad que los sustenta; punto de partida de empresas; según otra versión, dinero, fortuna, herencia.',
      meaningRev:
        'Caída, decadencia, ruina, perdición, perecer; también cierta alegría empañada.',
      exposition:
        'Una mano que surge de una nube empuña un recio basto o vara.',
    },
    'wands-02': {
      meaningUp:
        'Entre las lecturas alternativas no es posible conciliación alguna: por un lado, riquezas, fortuna, magnificencia; por otro, sufrimiento físico, enfermedad, pesadumbre, tristeza, mortificación. El diseño ofrece una sugerencia: he aquí un señor que contempla su dominio y alternativamente observa un globo; semeja la dolencia, la mortificación y la tristeza de Alejandro en medio de la grandeza de las riquezas de este mundo.',
      meaningRev:
        'Sorpresa, asombro, encantamiento, emoción, tribulación, temor.',
      exposition:
        'Un hombre alto mira desde una azotea almenada hacia el mar y la costa; sostiene un globo en su mano derecha, mientras un basto en la izquierda reposa sobre la almena; otro está fijado en una argolla. Deben advertirse la Rosa, la Cruz y el Lirio en el costado izquierdo.',
    },
    'wands-03': {
      meaningUp:
        'Simboliza fuerza establecida, empresa, esfuerzo, trato, comercio, descubrimiento; esas son sus naves, cargadas con sus mercancías, que surcan el mar. La carta significa también cooperación hábil en los negocios, como si el próspero príncipe mercader mirase desde su orilla hacia la vuestra con ánimo de prestaros auxilio.',
      meaningRev:
        'El fin de las tribulaciones, suspensión o cese de la adversidad, la fatiga y el desengaño.',
      exposition:
        'Un personaje sereno y majestuoso, visto de espaldas, contempla desde el borde de un acantilado los barcos que cruzan el mar. Tres bastos están hincados en el suelo, y él se apoya levemente en uno de ellos.',
    },
    'wands-04': {
      meaningUp:
        'Por una vez se hallan casi a flor de piel: vida campestre, puerto de refugio, una suerte de fiesta doméstica de la cosecha, reposo, concordia, armonía, prosperidad, paz y la obra perfeccionada de todo ello.',
      meaningRev:
        'El significado permanece inalterado: prosperidad, aumento, felicidad, belleza, embellecimiento.',
      exposition:
        'De los cuatro grandes bastos plantados en primer plano cuelga una gran guirnalda; dos figuras femeninas alzan ramilletes de flores; a su lado un puente cruza un foso y conduce a una antigua casa solariega.',
    },
    'wands-05': {
      meaningUp:
        'Imitación, como por ejemplo un combate simulado, pero también la ardua competencia y lucha en pos de riquezas y fortuna. En este sentido se enlaza con la batalla de la vida. De ahí que ciertas atribuciones digan que es carta de oro, ganancia y opulencia.',
      meaningRev:
        'Litigios, disputas, engaño, contradicción.',
      exposition:
        'Una cuadrilla de jóvenes blande bastos como en juego o contienda. Es una guerra simulada, y a ello corresponden los significados adivinatorios.',
    },
    'wands-06': {
      meaningUp:
        'La carta ha sido concebida de modo que abarque varias significaciones: en la superficie, es un vencedor que triunfa, pero es también una gran noticia, tal como la portaría con solemnidad el correo del Rey; es la expectativa coronada por su propio deseo, la corona de la esperanza y demás.',
      meaningRev:
        'Aprensión, temor, como ante un enemigo victorioso a las puertas; traición, deslealtad, como si se abrieran las puertas al enemigo; también demora indefinida.',
      exposition:
        'Un jinete laureado porta una vara adornada con una corona de laurel; hombres de a pie armados de bastos marchan a su lado.',
    },
    'wands-07': {
      meaningUp:
        'Es una carta de valor, pues en la superficie seis atacan a uno, quien dispone sin embargo de una posición ventajosa. En el plano intelectual significa discusión, contienda verbal; en los negocios, negociaciones, guerra comercial, trueque, competencia. Es además carta de éxito, pues el combatiente se halla en lo alto y sus enemigos quizá no logren alcanzarlo.',
      meaningRev:
        'Perplejidad, embarazos, ansiedad. Constituye también una advertencia contra la indecisión.',
      exposition:
        'Un joven sobre una eminencia escarpada blande un basto; otros seis bastos se alzan contra él desde abajo.',
    },
    'wands-08': {
      meaningUp:
        'Actividad en las empresas, la senda de tal actividad, prontitud como la de un mensajero expreso; gran premura, gran esperanza, celeridad hacia un fin que promete felicidad asegurada; en general, aquello que está en movimiento; también las flechas del amor.',
      meaningRev:
        'Flechas de los celos, disputa interna, punzadas de la conciencia, querellas; y desavenencias domésticas para las personas casadas.',
      exposition:
        'La carta representa el movimiento a través de lo inmóvil: un vuelo de bastos por un campo abierto, si bien se acercan ya al término de su curso. Aquello que significan está al alcance de la mano; puede hallarse incluso en el umbral.',
    },
    'wands-09': {
      meaningUp:
        'La carta significa fortaleza ante la oposición. Si es atacado, el sujeto afrontará la acometida con arrojo; y su complexión muestra que puede resultar un antagonista temible. A esta significación principal acompañan todos sus posibles corolarios: demora, suspensión, aplazamiento.',
      meaningRev:
        'Obstáculos, adversidad, calamidad.',
      exposition:
        'La figura se apoya en su basto con mirada expectante, como aguardando a un enemigo. Detrás se alzan otros ocho bastos, erguidos y ordenadamente dispuestos a modo de empalizada.',
    },
    'wands-10': {
      meaningUp:
        'Carta de múltiples significaciones, algunas de cuyas lecturas no pueden armonizarse. Dejo de lado aquella que la vincula con el honor y la buena fe. El sentido principal es simplemente opresión, aunque también fortuna, ganancia o cualquier género de éxito, y entonces la opresión que tales cosas acarrean. Es asimismo carta de fingimiento, disfraz y perfidia. El lugar al que se acerca la figura puede padecer por las varas que porta. El éxito queda malogrado si sigue el Nueve de Espadas, y si se trata de un pleito, habrá pérdida segura.',
      meaningRev:
        'Contrariedades, dificultades, intrigas y sus analogías.',
      exposition:
        'Un hombre abrumado por el peso de los diez bastos que carga.',
    },
    'wands-11': {
      meaningUp:
        'Joven moreno, fiel, amante, enviado, correo. Junto a un hombre, dará testimonio favorable de él. Rival peligroso si le sigue la Sota de Copas. Posee las cualidades principales de su palo. Puede significar noticias de familia.',
      meaningRev:
        'Anécdotas, anuncios, malas noticias. También indecisión y la inestabilidad que la acompaña.',
      exposition:
        'En un escenario semejante al anterior, un joven se yergue en actitud de proclamación. Es desconocido pero fiel, y las nuevas que trae son singulares.',
    },
    'wands-12': {
      meaningUp:
        'Partida, ausencia, huida, emigración. Joven moreno, amistoso. Cambio de residencia.',
      meaningRev:
        'Ruptura, división, interrupción, discordia.',
      exposition:
        'Se le muestra como en viaje, armado con una vara corta y, aunque cubierto de malla, no acude en misión bélica. Pasa ante montículos o pirámides. El ímpetu del caballo es clave del carácter de su jinete y sugiere el talante precipitado o asuntos ligados a él.',
    },
    'wands-13': {
      meaningUp:
        'Mujer morena, mujer de campo, amistosa, casta, afectuosa, honorable. Si la carta junto a ella significa un hombre, se muestra bien dispuesta hacia él; si es una mujer, se interesa por el Consultante. Asimismo, amor al dinero o cierto éxito en los negocios.',
      meaningRev:
        'Buena, económica, servicial, solícita. Significa también —aunque en determinadas posiciones y en vecindad de otras cartas inclinadas en tal dirección— oposición, celos, e incluso engaño e infidelidad.',
      exposition:
        'Los bastos de todo este palo brotan siempre en hojas, pues es un palo de vida y animación. Emocionalmente y en lo demás, la personalidad de la Reina corresponde a la del Rey, pero resulta más magnética.',
    },
    'wands-14': {
      meaningUp:
        'Hombre moreno, amistoso, hombre de campo, por lo común casado, honrado y concienzudo. La carta significa siempre honradez y puede anunciar noticias relativas a una herencia inesperada que recaerá en breve.',
      meaningRev:
        'Bueno, pero severo; austero, mas tolerante.',
      exposition:
        'La naturaleza física y emocional atribuida a esta carta es morena, ardiente, ágil, animosa, apasionada, noble. El Rey alza una vara florecida y lleva, al igual que sus tres homólogos en los palos restantes, lo que se llama un birrete de dignidad bajo la corona. Se enlaza con el símbolo del león, blasonado en el respaldo de su trono.',
    },
    'cups-01': {
      meaningUp:
        'Casa del corazón verdadero, gozo, contentamiento, morada, sustento, abundancia, fertilidad; la Santa Mesa y la felicidad que de ella mana.',
      meaningRev:
        'Casa del corazón falso, mutación, inestabilidad, trastorno.',
      exposition:
        'Debajo se extienden las aguas y sobre ellas flotan nenúfares; la mano surge de la nube sosteniendo en su palma la copa de la que manan cuatro corrientes; una paloma, llevando en el pico una Hostia marcada con la cruz, desciende para depositar la Sagrada Forma en el Cáliz; el rocío del agua cae por doquier. Es un vislumbre de lo que puede ocultarse tras los Arcanos Menores.',
    },
    'cups-02': {
      meaningUp:
        'Amor, pasión, amistad, afinidad, unión, concordia, simpatía, correspondencia entre los sexos y —como sugerencia ajena a todo oficio adivinatorio— aquel deseo que no pertenece a la Naturaleza, pero por el cual la Naturaleza es santificada.',
      meaningRev:
        'Lujuria, codicia, celos, anhelo, deseo; pero la carta puede indicar también, según dice W., «ese deseo que no pertenece a la naturaleza, pero mediante el cual la naturaleza es santificada».',
      exposition:
        'Un joven y una doncella se brindan fidelidad mutua, y sobre sus copas se alza el Caduceo de Hermes, entre cuyas grandes alas asoma una cabeza de león. Es variante de un signo hallado en unos pocos ejemplares antiguos de esta carta. Se le asocian ciertos curiosos sentidos emblemáticos que no nos conciernen en este lugar.',
    },
    'cups-03': {
      meaningUp:
        'La conclusión de cualquier asunto en abundancia, perfección y regocijo; feliz desenlace, victoria, cumplimiento, consuelo, curación.',
      meaningRev:
        'Prontitud, despacho, logro, término. Significa también el lado del exceso en el goce físico y los placeres de los sentidos.',
      exposition:
        'Doncellas en un jardín con las copas alzadas, como brindando unas por otras.',
    },
    'cups-04': {
      meaningUp:
        'Hastío, disgusto, aversión, sinsabores imaginarios, como si el vino de este mundo no hubiera producido sino saciedad; otro vino, a modo de don feérico, se ofrece ahora al disipado, pero este no ve consuelo alguno en él. Es también una carta de placer mezclado.',
      meaningRev:
        'Novedad, presagio, nueva instrucción, nuevas relaciones.',
      exposition:
        'Un joven está sentado bajo un árbol y contempla tres copas dispuestas sobre la hierba ante él; un brazo que surge de una nube le ofrece otra copa. Su expresión, no obstante, es de descontento con su entorno.',
    },
    'cups-05': {
      meaningUp:
        'Es una carta de pérdida, pero algo subsiste; tres han sido arrebatadas, mas quedan dos; es carta de herencia, patrimonio, transmisión, aunque sin corresponder a las expectativas; para algunos intérpretes es carta de matrimonio, pero no exento de amargura o frustración.',
      meaningRev:
        'Noticias, alianzas, afinidad, consanguinidad, linaje, regreso, proyectos falsos.',
      exposition:
        'Una figura sombría, envuelta en una capa, mira de soslayo tres copas derribadas; otras dos permanecen erguidas a sus espaldas; al fondo un puente conduce hacia una pequeña fortaleza o morada.',
    },
    'cups-06': {
      meaningUp:
        'Carta del pasado y de los recuerdos, que vuelve la vista atrás, por ejemplo hacia la infancia; felicidad y disfrute, pero procedentes más bien del pasado; cosas que se han desvanecido. Otra lectura invierte esto y anuncia nuevas relaciones, nuevos conocimientos y nuevo entorno, caso en el cual los niños se recrean en un recinto desconocido.',
      meaningRev:
        'El porvenir, renovación, aquello que acontecerá en breve.',
      exposition:
        'Niños en un antiguo jardín, con sus copas colmadas de flores.',
    },
    'cups-07': {
      meaningUp:
        'Favores feéricos, imágenes de reflejo, sentimiento, imaginación, visiones en el espejo de la contemplación; cierto logro en estos grados, pero nada permanente ni sustancial se sugiere.',
      meaningRev:
        'Deseo, voluntad, determinación, proyecto.',
      exposition:
        'Extraños cálices de visión, aunque las imágenes pertenecen más especialmente al espíritu fantástico.',
    },
    'cups-08': {
      meaningUp:
        'La carta habla por sí misma en la superficie, mas otras lecturas son enteramente antitéticas y atribuyen gozo, dulzura, timidez, honor y modestia. En la práctica suele comprobarse que la carta señala el declive de un asunto, o que un asunto tenido por importante resulta en verdad de escasa monta, sea para bien o para mal.',
      meaningRev:
        'Gran alegría, felicidad, festejo.',
      exposition:
        'Un hombre de semblante abatido abandona las copas de su felicidad, empresa, cometido o anterior empeño.',
    },
    'cups-09': {
      meaningUp:
        'Concordia, contentamiento, bienestar físico; también victoria, éxito, ventaja; satisfacción para el Consultante o la persona por quien se efectúa la consulta.',
      meaningRev:
        'Verdad, lealtad, libertad; pero las lecturas varían e incluyen errores, imperfecciones, etcétera.',
      exposition:
        'Un personaje rozagante ha festejado a pedir de boca, y abundantes reservas de vino reposan sobre el aparador arqueado a sus espaldas, pareciendo indicar que el futuro también está asegurado. La estampa ofrece solo el plano material, pero existen otros aspectos.',
    },
    'cups-10': {
      meaningUp:
        'Contentamiento, reposo pleno del corazón; la perfección de ese estado; asimismo perfección del amor humano y de la amistad; si aparece acompañada de varias cartas de figura, persona que vela por los intereses del Consultante; también la ciudad, aldea o país habitado por el Consultante.',
      meaningRev:
        'Reposo del corazón falso, indignación, violencia.',
      exposition:
        'Aparición de Copas en un arco iris, contemplada con asombro y éxtasis por un hombre y una mujer debajo, evidentemente esposos. Él la rodea con el brazo derecho y alza el izquierdo; ella levanta el brazo derecho. Los dos niños que danzan cerca no han advertido el prodigio, pero son dichosos a su manera. Más allá se divisa un hogar.',
    },
    'cups-11': {
      meaningUp:
        'Joven rubio, inclinado a prestar servicio y con quien el Consultante trabará relación; mozo estudioso; noticias, mensaje; aplicación, reflexión, meditación; también estas mismas cualidades aplicadas a los negocios.',
      meaningRev:
        'Gusto, inclinación, apego, seducción, engaño, artificio.',
      exposition:
        'Un paje rubio, agraciado y algo afeminado, de porte estudioso y atento, contempla un pez que asoma de una copa para mirarlo. Son las imágenes de la mente tomando forma.',
    },
    'cups-12': {
      meaningUp:
        'Llegada, aproximación —a veces la de un mensajero—; avances, proposición, compostura, invitación, estímulo.',
      meaningRev:
        'Engaño, artificio, sutileza, estafa, doblez, fraude.',
      exposition:
        'Grácil, mas no belicoso; cabalga con sosiego portando un yelmo alado, alusión a aquellas gracias superiores de la imaginación que a veces caracterizan esta carta. También él es un soñador, pero las imágenes del plano sensitivo pueblan su visión.',
    },
    'cups-13': {
      meaningUp:
        'Mujer buena y rubia; mujer honrada y devota que prestará servicio al Consultante; inteligencia amorosa y, de ahí, don de visión; éxito, dicha, placer; también sabiduría, virtud; esposa perfecta y buena madre.',
      meaningRev:
        'Las versiones difieren: mujer buena; o bien mujer distinguida en quien no cabe confiar; mujer perversa; vicio, deshonra, depravación.',
      exposition:
        'Hermosa, rubia, soñadora, como quien contempla visiones en una copa. Sin embargo, este es solo uno de sus aspectos: ve, pero también obra, y su actividad alimenta su ensueño.',
    },
    'cups-14': {
      meaningUp:
        'Hombre rubio, hombre de negocios, de leyes o de teología; responsable, dispuesto a favorecer al Consultante; también equidad, arte y ciencia, incluidos quienes profesan la ciencia, el derecho y las artes; inteligencia creadora.',
      meaningRev:
        'Hombre deshonesto y de doble trato; picardía, exacción, injusticia, vicio, escándalo, pillaje, pérdida considerable.',
      exposition:
        'Sostiene un cetro corto en la mano izquierda y una gran copa en la derecha; su trono se asienta sobre el mar; a un lado navega un navío y al otro salta un delfín. Lo implícito es que el signo de la Copa remite naturalmente al agua, presente en todas las figuras cortesanas del palo.',
    },
    'swords-01': {
      meaningUp:
        'Triunfo, grado extremo en todas las cosas, conquista, triunfo de la fuerza. Es una carta de gran potencia, tanto en el amor como en el odio. La corona puede encerrar una significación mucho más elevada de la que suele entrar en la esfera de la buenaventura.',
      meaningRev:
        'Lo mismo, pero con resultados desastrosos; otra versión señala concepción, alumbramiento, aumento, multiplicidad.',
      exposition:
        'Una mano surge de una nube empuñando una espada cuya punta está ceñida por una corona.',
    },
    'swords-02': {
      meaningUp:
        'Conformidad y el equilibrio que esta sugiere, valor, amistad, concordia en estado de armas; otra lectura otorga ternura, afecto, intimidad. La sugerencia de armonía y otras lecturas favorables han de tomarse con reserva, pues las Espadas no suelen simbolizar fuerzas benéficas en los asuntos humanos.',
      meaningRev:
        'Impostura, falsedad, doblez, deslealtad.',
      exposition:
        'Una figura femenina con los ojos vendados mantiene en equilibrio dos espadas sobre sus hombros.',
    },
    'swords-03': {
      meaningUp:
        'Alejamiento, ausencia, demora, división, ruptura, dispersión y cuanto el diseño significa de modo natural, por ser harto sencillo y evidente para requerir enumeración pormenorizada.',
      meaningRev:
        'Enajenación mental, error, pérdida, distracción, desorden, confusión.',
      exposition:
        'Tres espadas atraviesan un corazón; detrás hay nubes y lluvia.',
    },
    'swords-04': {
      meaningUp:
        'Vigilancia, retiro, soledad, reposo del ermitaño, exilio, tumba y ataúd. Son estas últimas nociones las que han sugerido el diseño.',
      meaningRev:
        'Sabia administración, circunspección, economía, avaricia, precaución, testamento.',
      exposition:
        'La efigie de un caballero en actitud de oración, tendido a lo largo sobre su sepulcro.',
    },
    'swords-05': {
      meaningUp:
        'Degradación, destrucción, revocación, infamia, deshonra, pérdida, junto con sus variantes y analogías.',
      meaningRev:
        'Lo mismo; sepelio y exequias.',
      exposition:
        'Un hombre desdeñoso observa alejarse a dos figuras abatidas. Sus espadas yacen en el suelo. Él lleva otras dos sobre el hombro izquierdo y sostiene una tercera en la mano derecha, con la punta hacia tierra. Es el dueño en posesión del campo.',
    },
    'swords-06': {
      meaningUp:
        'Viaje por agua, ruta, camino, enviado, comisionado, expediente.',
      meaningRev:
        'Declaración, confesión, publicidad; una versión dice que se trata de una propuesta amorosa.',
      exposition:
        'Un barquero transporta pasajeros en su barca hacia la orilla opuesta. La travesía es apacible y, visto lo liviano de la carga, se advierte que la tarea no supera sus fuerzas.',
    },
    'swords-07': {
      meaningUp:
        'Designio, tentativa, deseo, esperanza, confianza; también riña, plan que puede malograrse, fastidio. El alcance del diseño es incierto, porque sus significaciones discrepan ampliamente entre sí.',
      meaningRev:
        'Buen consejo, asesoramiento, instrucción, calumnia, habladurías.',
      exposition:
        'Un hombre se lleva apresuradamente cinco espadas; las otras dos de la carta permanecen clavadas en tierra. Hay un campamento muy cerca.',
    },
    'swords-08': {
      meaningUp:
        'Malas noticias, violenta pesadumbre, crisis, censura, poder encadenado, conflicto, calumnia; también enfermedad.',
      meaningRev:
        'Desasosiego, dificultad, oposición, accidente, traición; lo imprevisto; fatalidad.',
      exposition:
        'Una mujer atada y con los ojos vendados, rodeada por las espadas de la carta. Con todo, es más bien carta de cautiverio temporal que de servidumbre irremediable.',
    },
    'swords-09': {
      meaningUp:
        'Muerte, fracaso, malogro, demora, engaño, desilusión, desesperación.',
      meaningRev:
        'Encarcelamiento, sospecha, duda, temor fundado, vergüenza.',
      exposition:
        'Una mujer sentada en su lecho en actitud de lamentación, con las espadas suspendidas sobre ella. Es como quien no conoce dolor semejante al suyo. Es una carta de absoluta desolación.',
    },
    'swords-10': {
      meaningUp:
        'Todo cuanto el diseño insinúa; asimismo dolor, aflicción, lágrimas, tristeza, desolación. No es especialmente una carta de muerte violenta.',
      meaningRev:
        'Ventaja, provecho, éxito, favor, aunque ninguno de estos sea permanente; también poder y autoridad.',
      exposition:
        'Una figura postrada, atravesada por todas las espadas pertenecientes a la carta.',
    },
    'swords-11': {
      meaningUp:
        'Autoridad, supervisión, servicio secreto, vigilancia, espionaje, examen y las cualidades que a ello corresponden.',
      meaningRev:
        'El lado más siniestro de estas cualidades; lo imprevisto, estado de impreparación; también se insinúa enfermedad.',
      exposition:
        'Una figura ágil y activa sostiene una espada erguida con ambas manos mientras camina a paso veloz. Atraviesa un terreno abrupto y sobre su senda las nubes se agolpan con violencia. Está alerta y resuelta, mirando a uno y otro lado como si un enemigo esperado pudiera aparecer en cualquier instante.',
    },
    'swords-12': {
      meaningUp:
        'Destreza, bravura, capacidad, defensa, soltura, enemistad, cólera, guerra, destrucción, oposición, resistencia, ruina. Existe, pues, un sentido en que la carta significa muerte, pero solo comporta este significado en proximidad de otras cartas de fatalidad.',
      meaningRev:
        'Imprudencia, incapacidad, extravagancia.',
      exposition:
        'Cabalga a todo galope, como dispersando a sus enemigos. En el diseño es verdaderamente un héroe arquetípico de la caballería romántica. Bien podría ser Galahad, cuya espada es veloz y certera porque tiene el corazón puro.',
    },
    'swords-13': {
      meaningUp:
        'Viudez, tristeza y apuro femenino, ausencia, esterilidad, duelo, privación, separación.',
      meaningRev:
        'Malicia, fanatismo, artificio, gazmoñería, infortunio, engaño.',
      exposition:
        'Su mano derecha alza el arma verticalmente y la empuñadura descansa sobre un brazo de su sitial regio; la mano izquierda está extendida y el brazo levantado; su semblante es severo pero purificado por la prueba, y delata familiaridad con el pesar. No representa la misericordia y, pese a su espada, apenas constituye un símbolo de poder.',
    },
    'swords-14': {
      meaningUp:
        'Cuanto brota de la idea del juicio y todas sus conexiones: poder, mando, autoridad, inteligencia militante, ley, cargos de la corona y demás.',
      meaningRev:
        'Crueldad, perversidad, barbarie, perfidia, mala intención.',
      exposition:
        'Se sienta en tribunal empuñando desenvainado el signo de su palo. Evoca, por supuesto, el símbolo convencional de la Justicia en los Triunfos Mayores y puede representar esa virtud, pero encarna más bien la potestad de vida y muerte en razón de su oficio.',
    },
    'pentacles-01': {
      meaningUp:
        'Contentamiento perfecto, felicidad, éxtasis; también inteligencia pronta; oro.',
      meaningRev:
        'El lado pernicioso de la riqueza, mala inteligencia; también grandes riquezas. En todo caso muestra prosperidad y condiciones materiales holgadas, mas que resulten provechosas para quien las posee dependerá de si la carta sale invertida o no.',
      exposition:
        'Una mano —que surge, como de costumbre, de una nube— sostiene en alto un pentáculo.',
    },
    'pentacles-02': {
      meaningUp:
        'Por un lado se la presenta como carta de alegría, recreo y sus afinidades, que es el tema del diseño; pero se lee también como noticias y mensajes por escrito, obstáculos, agitación, inquietud, embrollo.',
      meaningRev:
        'Alegría forzada, disfrute fingido, sentido literal, caligrafía, composición, letras de cambio.',
      exposition:
        'Un joven, en ademán de danza, lleva un pentáculo en cada mano, unidos ambos por aquel cordón sin fin que semeja el número ocho invertido.',
    },
    'pentacles-03': {
      meaningUp:
        'Oficio, arte mecánica, labor diestra; sin embargo, se la considera por lo común carta de nobleza, aristocracia, renombre y gloria.',
      meaningRev:
        'Mediocridad, en el trabajo y en lo demás, puerilidad, mezquindad, debilidad.',
      exposition:
        'Un escultor entregado a su labor en un monasterio. Compárese con el diseño que ilustra el Ocho de Pentáculos: el aprendiz o aficionado de aquella carta ha recibido allí su recompensa y trabaja ahora formalmente.',
    },
    'pentacles-04': {
      meaningUp:
        'Seguridad en las posesiones, aferrarse a lo que se tiene, donación, legado, herencia.',
      meaningRev:
        'Suspensión, demora, oposición.',
      exposition:
        'Una figura coronada, con un pentáculo sobre su corona, estrecha otro con manos y brazos; dos pentáculos yacen bajo sus pies. Retiene aquello que posee.',
    },
    'pentacles-05': {
      meaningUp:
        'La carta augura ante todo apuro material, ya sea bajo la forma ilustrada —esto es, indigencia— o de otro modo. Para algunos cartománticos es carta de amor y amantes: esposa, esposo, amigo, amada; también concordancia y afinidades. Tales alternativas no pueden armonizarse.',
      meaningRev:
        'Desorden, caos, ruina, discordia, libertinaje.',
      exposition:
        'Dos mendigos en medio de una tormenta de nieve pasan ante una vidriera iluminada.',
    },
    'pentacles-06': {
      meaningUp:
        'Presentes, dádivas, gratificación; otra versión señala atención y vigilancia, que ahora es el tiempo propicio, prosperidad presente, etcétera.',
      meaningRev:
        'Deseo, codicia, envidia, celos, ilusión.',
      exposition:
        'Un personaje con aspecto de mercader pesa monedas en una balanza y las reparte entre los menesterosos y afligidos. Es testimonio de su propio éxito en la vida, así como de la bondad de su corazón.',
    },
    'pentacles-07': {
      meaningUp:
        'Resultan sumamente contradictorios: en lo esencial es carta de dinero, negocios y trueque; pero una lectura ofrece altercados y querellas, y otra inocencia, ingenuidad y purgación.',
      meaningRev:
        'Motivo de inquietud acerca de un dinero que se propone prestar.',
      exposition:
        'Un joven, apoyado en su báculo, contempla atentamente siete pentáculos prendidos en una mata de verdor a su derecha; diríase que esos eran sus tesoros y que allí estaba su corazón.',
    },
    'pentacles-08': {
      meaningUp:
        'Trabajo, empleo, encargo, maestría artesanal, pericia en el oficio y los negocios, acaso en etapa preparatoria.',
      meaningRev:
        'Ambición frustrada, vanidad, codicia, exacción, usura. Puede significar también la posesión de destreza, en el sentido de la mente ingeniosa vuelta hacia la astucia y la intriga.',
      exposition:
        'Un artífice de la piedra entregado a su obra, que exhibe a modo de trofeos.',
    },
    'pentacles-09': {
      meaningUp:
        'Prudencia, seguridad, éxito, realización, certidumbre, discernimiento.',
      meaningRev:
        'Picardía, engaño, proyecto frustrado, mala fe.',
      exposition:
        'Una mujer, con un ave posada sobre la muñeca, se halla en medio de gran abundancia de vides en el jardín de una casa señorial. Es un vasto dominio que sugiere plenitud en todas las cosas. Posiblemente sea posesión suya y atestigüe bienestar material.',
    },
    'pentacles-10': {
      meaningUp:
        'Ganancia, riquezas; asuntos familiares, archivos, linaje, la morada de una familia.',
      meaningRev:
        'Azar, fatalidad, pérdida, robo, juegos de azar; a veces dádiva, dote, pensión.',
      exposition:
        'Un hombre y una mujer bajo un arco que da entrada a una casa y su heredad. Los acompaña un niño que mira con curiosidad a dos perros que se acercan a un anciano sentado en primer plano. La mano del niño descansa sobre uno de ellos.',
    },
    'pentacles-11': {
      meaningUp:
        'Aplicación, estudio, erudición, reflexión; otra lectura indica noticias, mensajes y su portador; también gobierno y administración.',
      meaningRev:
        'Prodigalidad, disipación, liberalidad excesiva, lujo; noticias desfavorables.',
      exposition:
        'Una figura juvenil contempla atentamente el pentáculo que se suspende sobre sus manos alzadas. Avanza despacio, ajena a cuanto la rodea.',
    },
    'pentacles-12': {
      meaningUp:
        'Utilidad, servicialidad, interés, responsabilidad, rectitud, todo ello en el plano normal y externo.',
      meaningRev:
        'Inercia, ociosidad, reposo de esa índole, estancamiento; también placidez, desaliento, descuido.',
      exposition:
        'Monta un caballo lento, resistente y pesado, al cual corresponde su propio porte. Exhibe su símbolo, pero no fija la vista en él.',
    },
    'pentacles-13': {
      meaningUp:
        'Opulencia, generosidad, magnificencia, seguridad, libertad.',
      meaningRev:
        'Mal, sospecha, incertidumbre, temor, desconfianza.',
      exposition:
        'El rostro sugiere el de una mujer morena cuyas cualidades podrían resumirse en la idea de grandeza de alma; posee también un temple serio de inteligencia; contempla su símbolo y acaso divise mundos en él.',
    },
    'pentacles-14': {
      meaningUp:
        'Valor, inteligencia realizadora, aptitud mercantil e intelectual normal, en ocasiones dotes matemáticas y logros de esa índole; éxito en tales sendas.',
      meaningRev:
        'Vicio, debilidad, fealdad, perversidad, corrupción, peligro.',
      exposition:
        'La figura no requiere descripción especial: el rostro es más bien moreno y sugiere valor, aunque con cierta propensión al letargo. Debe notarse la cabeza de toro como símbolo recurrente en el trono. El signo de este palo se representa en toda la serie grabado o blasonado con el pentagrama, tipificando la correspondencia de los cuatro elementos en la naturaleza humana y aquello por lo cual pueden ser gobernados. En muchas barajas antiguas del Tarot este palo designaba moneda corriente, dinero, dineros. No he inventado la sustitución por pentáculos ni tengo causa particular que defender respecto de la alternativa; pero el consenso de los significados adivinatorios respalda cierto cambio, porque las cartas no tratan especialmente de asuntos de dinero.',
    },
  },
  bookT: {
    // 22 Arcanos Mayores
    'major-00': {
      title: 'El Espíritu del Éter',
      sephirah: 'Sendero 11 · Kéter → Jojmá',
    },
    'major-01': {
      title: 'El Mago del Poder',
      sephirah: 'Sendero 12 · Kéter → Biná',
    },
    'major-02': {
      title: 'La Sacerdotisa de la Estrella de Plata',
      sephirah: 'Sendero 13 · Kéter → Tiféret',
    },
    'major-03': {
      title: 'La Hija de los Poderosos',
      sephirah: 'Sendero 14 · Jojmá → Biná',
    },
    'major-04': {
      title: 'Hijo de la Mañana, Jefe entre los Poderosos',
      sephirah: 'Sendero 15 · Jojmá → Tiféret',
    },
    'major-05': {
      title: 'El Mago de lo Eterno',
      sephirah: 'Sendero 16 · Jojmá → Jésed',
    },
    'major-06': {
      title: 'Los Hijos de la Voz; Oráculo de los Dioses Poderosos',
      sephirah: 'Sendero 17 · Biná → Tiféret',
    },
    'major-07': {
      title: 'El Hijo de los Poderes de las Aguas; Señor del Triunfo de la Luz',
      sephirah: 'Sendero 18 · Biná → Gevurá',
    },
    'major-08': {
      title: 'La Hija de la Espada Flamígera',
      sephirah: 'Sendero 19 · Jésed → Gevurá',
    },
    'major-09': {
      title: 'El Mago de la Voz del Poder; Profeta de lo Eterno',
      sephirah: 'Sendero 20 · Jésed → Tiféret',
    },
    'major-10': {
      title: 'El Señor de las Fuerzas de la Vida',
      sephirah: 'Sendero 21 · Jésed → Nétzaj',
    },
    'major-11': {
      title: 'La Hija de los Señores de la Verdad; Regente de la Balanza',
      sephirah: 'Sendero 22 · Gevurá → Tiféret',
    },
    'major-12': {
      title: 'El Espíritu de las Aguas Poderosas',
      sephirah: 'Sendero 23 · Gevurá → Hod',
    },
    'major-13': {
      title: 'El Hijo de los Grandes Transformadores; Señor de la Puerta de la Muerte',
      sephirah: 'Sendero 24 · Tiféret → Nétzaj',
    },
    'major-14': {
      title: 'La Hija de los Reconciliadores; Dadora de Vida',
      sephirah: 'Sendero 25 · Tiféret → Yesod',
    },
    'major-15': {
      title: 'El Señor de las Puertas de la Materia; Hijo de las Fuerzas del Tiempo',
      sephirah: 'Sendero 26 · Tiféret → Hod',
    },
    'major-16': {
      title: 'El Señor de las Huestes de los Poderosos',
      sephirah: 'Sendero 27 · Nétzaj → Hod',
    },
    'major-17': {
      title: 'La Hija del Firmamento; Moradora entre las Aguas',
      sephirah: 'Sendero 28 · Nétzaj → Yesod',
    },
    'major-18': {
      title: 'El Regente del Flujo y del Reflujo; Hijo de los Hijos de los Poderosos',
      sephirah: 'Sendero 29 · Nétzaj → Maljut',
    },
    'major-19': {
      title: 'El Señor del Fuego del Mundo',
      sephirah: 'Sendero 30 · Hod → Yesod',
    },
    'major-20': {
      title: 'El Espíritu del Fuego Primordial',
      sephirah: 'Sendero 31 · Hod → Maljut',
    },
    'major-21': {
      title: 'El Grande de la Noche del Tiempo',
      sephirah: 'Sendero 32 · Yesod → Maljut',
    },

    // Bastos (Fuego — Atzilut)
    'wands-01': { title: 'La Raíz de los Poderes del Fuego', sephirah: SEPHIROTH_ES[1] },
    'wands-02': { title: 'Señor del Dominio', sephirah: SEPHIROTH_ES[2] },
    'wands-03': { title: 'Señor de la Fuerza Establecida', sephirah: SEPHIROTH_ES[3] },
    'wands-04': { title: 'Señor de la Obra Perfeccionada', sephirah: SEPHIROTH_ES[4] },
    'wands-05': { title: 'Señor de la Contienda', sephirah: SEPHIROTH_ES[5] },
    'wands-06': { title: 'Señor de la Victoria', sephirah: SEPHIROTH_ES[6] },
    'wands-07': { title: 'Señor del Valor', sephirah: SEPHIROTH_ES[7] },
    'wands-08': { title: 'Señor de la Prontitud', sephirah: SEPHIROTH_ES[8] },
    'wands-09': { title: 'Señor de la Gran Fuerza', sephirah: SEPHIROTH_ES[9] },
    'wands-10': { title: 'Señor de la Opresión', sephirah: SEPHIROTH_ES[10] },
    'wands-11': { title: 'Princesa de la Llama Resplandeciente', sephirah: 'Maljut de Atzilut' },
    'wands-12': { title: 'Príncipe del Carro de Fuego', sephirah: 'Tiféret de Atzilut' },
    'wands-13': { title: 'Reina de los Tronos de la Llama', sephirah: 'Biná de Atzilut' },
    'wands-14': { title: 'Señor de la Llama y del Relámpago', sephirah: 'Jojmá de Atzilut' },

    // Copas (Agua — Briá)
    'cups-01': { title: 'La Raíz de los Poderes del Agua', sephirah: SEPHIROTH_ES[1] },
    'cups-02': { title: 'Señor del Amor', sephirah: SEPHIROTH_ES[2] },
    'cups-03': { title: 'Señor de la Abundancia', sephirah: SEPHIROTH_ES[3] },
    'cups-04': { title: 'Señor del Placer Mezclado', sephirah: SEPHIROTH_ES[4] },
    'cups-05': { title: 'Señor de la Pérdida en el Placer', sephirah: SEPHIROTH_ES[5] },
    'cups-06': { title: 'Señor del Placer', sephirah: SEPHIROTH_ES[6] },
    'cups-07': { title: 'Señor del Éxito Ilusorio', sephirah: SEPHIROTH_ES[7] },
    'cups-08': { title: 'Señor del Éxito Abandonado', sephirah: SEPHIROTH_ES[8] },
    'cups-09': { title: 'Señor de la Felicidad Material', sephirah: SEPHIROTH_ES[9] },
    'cups-10': { title: 'Señor del Éxito Perfeccionado', sephirah: SEPHIROTH_ES[10] },
    'cups-11': {
      title: 'Princesa de las Aguas; Loto del Palacio de las Crecidas',
      sephirah: 'Maljut de Briá',
    },
    'cups-12': { title: 'Príncipe del Carro de las Aguas', sephirah: 'Tiféret de Briá' },
    'cups-13': { title: 'Reina de los Tronos de las Aguas', sephirah: 'Biná de Briá' },
    'cups-14': { title: 'Señor de las Olas y de las Aguas', sephirah: 'Jojmá de Briá' },

    // Espadas (Aire — Yetzirá)
    'swords-01': { title: 'La Raíz de los Poderes del Aire', sephirah: SEPHIROTH_ES[1] },
    'swords-02': { title: 'Señor de la Paz Restaurada', sephirah: SEPHIROTH_ES[2] },
    'swords-03': { title: 'Señor del Dolor', sephirah: SEPHIROTH_ES[3] },
    'swords-04': { title: 'Señor del Descanso tras la Contienda', sephirah: SEPHIROTH_ES[4] },
    'swords-05': { title: 'Señor de la Derrota', sephirah: SEPHIROTH_ES[5] },
    'swords-06': { title: 'Señor del Éxito Merecido', sephirah: SEPHIROTH_ES[6] },
    'swords-07': { title: 'Señor del Esfuerzo Inestable', sephirah: SEPHIROTH_ES[7] },
    'swords-08': { title: 'Señor de la Fuerza Acortada', sephirah: SEPHIROTH_ES[8] },
    'swords-09': { title: 'Señor de la Desesperación y la Crueldad', sephirah: SEPHIROTH_ES[9] },
    'swords-10': { title: 'Señor de la Ruina', sephirah: SEPHIROTH_ES[10] },
    'swords-11': { title: 'Princesa de los Vientos Impetuosos', sephirah: 'Maljut de Yetzirá' },
    'swords-12': { title: 'Príncipe del Carro de los Vientos', sephirah: 'Tiféret de Yetzirá' },
    'swords-13': { title: 'Reina de los Tronos del Aire', sephirah: 'Biná de Yetzirá' },
    'swords-14': { title: 'Señor de los Vientos y de las Brisas', sephirah: 'Jojmá de Yetzirá' },

    // Oros / Pentáculos (Tierra — Asiá)
    'pentacles-01': { title: 'La Raíz de los Poderes de la Tierra', sephirah: SEPHIROTH_ES[1] },
    'pentacles-02': { title: 'Señor del Cambio Armonioso', sephirah: SEPHIROTH_ES[2] },
    'pentacles-03': { title: 'Señor de las Obras Materiales', sephirah: SEPHIROTH_ES[3] },
    'pentacles-04': { title: 'Señor del Poder Terrenal', sephirah: SEPHIROTH_ES[4] },
    'pentacles-05': { title: 'Señor de la Tribulación Material', sephirah: SEPHIROTH_ES[5] },
    'pentacles-06': { title: 'Señor del Éxito Material', sephirah: SEPHIROTH_ES[6] },
    'pentacles-07': { title: 'Señor del Éxito Inacabado', sephirah: SEPHIROTH_ES[7] },
    'pentacles-08': { title: 'Señor de la Prudencia', sephirah: SEPHIROTH_ES[8] },
    'pentacles-09': { title: 'Señor de la Ganancia Material', sephirah: SEPHIROTH_ES[9] },
    'pentacles-10': { title: 'Señor de la Riqueza', sephirah: SEPHIROTH_ES[10] },
    'pentacles-11': {
      title: 'Princesa de las Colinas Resonantes; Rosa del Palacio de la Tierra',
      sephirah: 'Maljut de Asiá',
    },
    'pentacles-12': { title: 'Príncipe del Carro de la Tierra', sephirah: 'Tiféret de Asiá' },
    'pentacles-13': { title: 'Reina de los Tronos de la Tierra', sephirah: 'Biná de Asiá' },
    'pentacles-14': { title: 'Señor de la Tierra Vasta y Fértil', sephirah: 'Jojmá de Asiá' },
  },
  marseille: {
    subLabelMajor: 'Septenario de Papus',
    subLabelMinor: 'Sistema numérico de Marsella',
    majors: {
      'major-00': {
        septenary: 'Sin número · Lo Absoluto y el movimiento libre',
        up: 'Impulso libre, partida sin ataduras, espontaneidad, búsqueda de experiencia directa, energía vital libre de forma fija.',
        rev: 'Locura, irreflexión, extravagancia, huida ante las responsabilidades, dispersión.',
        exp: 'En el Tarot de Marsella, El Loco no lleva número alguno y circula libremente a lo largo de toda la secuencia de arcanos. Peregrino con bastón y hatillo, apremiado por un animal que lo insta a avanzar, representa en Papus (1889) la fuerza vital situada fuera de los tres septenarios: potencia aún no fijada en forma estable, suspendida entre la liberación y la insensatez ciega.',
      },
      'major-01': {
        septenary: '1.er Septenario (Teogonía) · Principio activo',
        up: 'Voluntad creadora, destreza, iniciativa, maestría naciente, comienzo de una empresa activa.',
        rev: 'Artificio, charlatanería, dispersión de energía, vacilación, talento mal empleado.',
        exp: 'El Mago se yergue ante una mesa de tres patas provista de los instrumentos de los cuatro palos —copas, cuchillo, monedas y vara—, tocado con un sombrero en forma de lemniscata. Papus (1889) ve en él el Principio Activo de la Unidad: la voluntad humana que moldea la materia prima en acción concreta.',
      },
      'major-02': {
        septenary: '1.er Septenario · Principio pasivo y santuario',
        up: 'Ciencia oculta, intuición, gestación silenciosa, paciencia, conocimiento interior, discreción.',
        rev: 'Disimulo, saber superficial, frialdad afectiva, secreto opresivo, inercia.',
        exp: 'Sentada ante un velo tendido, con un libro abierto sobre su regazo —sustituida por Juno en la variante de Besanzón—, La Papisa encarna en Papus (1889) el Santuario: el principio receptivo de la ley interior, el estudio reservado y la maduración paciente antes de la acción.',
      },
      'major-03': {
        septenary: '1.er Septenario · Fecundidad y expresión',
        up: 'Fecundidad, creación viva, inteligencia práctica, abundancia, irradiación, expresión productiva.',
        rev: 'Esterilidad pasajera, disipación, vanidad, exceso de carga, proyecto inconcluso.',
        exp: 'Coronada y provista del cetro y del escudo con el águila, La Emperatriz concilia el principio activo (I) y el receptivo (II) para engendrar forma viviente. Papus (1889) la asocia a la generación universal y a la inteligencia que fructifica.',
      },
      'major-04': {
        septenary: '1.er Septenario · Realización y autoridad',
        up: 'Estabilidad, autoridad legítima, realización concreta, estructura duradera, protección, razón firme.',
        rev: 'Rigidez, abuso de autoridad, obstinación, falta de gobierno o de cimientos sólidos.',
        exp: 'Representado de perfil, con las piernas cruzadas formando la cifra cuatro junto a su escudo del águila, El Emperador apoya su cetro sobre el mundo material. Papus (1889) reconoce en él el Cuaternario realizado: el orden, la ley civil, la solidez estructural y la ejecución firme.',
      },
      'major-05': {
        septenary: '1.er Septenario · Tradición y mediación',
        up: 'Enseñanza, consejo sabio, alianza moral, tradición viva, mediación, benevolencia.',
        rev: 'Dogmatismo, consejo erróneo, intolerancia, conformismo rígido y estéril.',
        exp: 'Bendiciendo con la diestra a dos discípulos arrodillados mientras empuña la cruz triple —representado como Júpiter en la tradición de Besanzón—, El Papa figura en Papus (1889) el puente entre la ley superior y la vida social: magisterio, linaje formal y norma ética.',
      },
      'major-06': {
        septenary: '1.er Septenario · Prueba y libre albedrío',
        up: 'Elección decisiva, libre albedrío, afinidad del corazón, unión consciente, armonía alcanzada tras la prueba.',
        rev: 'Vacilación prolongada, tentación, lealtades divididas, decisión imprudente, discordia.',
        exp: 'A diferencia de la pareja edénica del diseño Rider-Waite, el Marsella clásico muestra a un joven situado entre dos mujeres bajo la flecha de un arquero solar: en Papus (1889) es por excelencia el arcano de la encrucijada moral y del compromiso consciente.',
      },
      'major-07': {
        septenary: 'Cierre del 1.er Septenario · Triunfo y gobierno',
        up: 'Triunfo, avance resuelto, dominio de fuerzas contrarias, viaje, conquista, progreso rápido.',
        rev: 'Precipitación, pérdida de control, soberbia, direcciones en conflicto, impulso frenado.',
        exp: 'Un príncipe coronado avanza en un carro con dosel tirado por dos caballos que tiran en direcciones opuestas sin riendas visibles: en Papus (1889), la carta VII culmina el Primer Septenario como la victoria del espíritu que gobierna impulsos divergentes mediante el autodominio.',
      },
      'major-08': {
        septenary: '2.º Septenario (Androgonía) · Equilibrio y ley',
        up: 'Equilibrio, rectitud, juicio equitativo, ley de causa y efecto, contrato claro, rigor.',
        rev: 'Parcialidad, complicación jurídica, severidad excesiva, desequilibrio, evasión de responsabilidades.',
        exp: 'En el orden histórico de Marsella, La Justicia ocupa siempre el rango VIII (y no el XI). Sentada de frente con la espada erguida y la balanza, abre en Papus (1889) el Segundo Septenario consagrado a la ley moral y al equilibrio objetivo.',
      },
      'major-09': {
        septenary: '2.º Septenario · Prudencia y luz interior',
        up: 'Prudencia, retiro lúcido, sabiduría madurada por el tiempo, indagación solitaria, discreción.',
        rev: 'Aislamiento excesivo, desconfianza estéril, cautela paralizante, rechazo de consejo.',
        exp: 'Envuelto en su manto y apoyado en un báculo mientras resguarda una linterna que ilumina el paso inmediato, El Ermitaño representa en Papus (1889) la circunspección que protege la luz interior y la sabiduría acrisolada en la soledad.',
      },
      'major-10': {
        septenary: '2.º Septenario · Ciclo y destino',
        up: 'Punto de inflexión favorable, ciclo en movimiento, oportunidad imprevista, elevación, renovación.',
        rev: 'Revés pasajero, resistencia al cambio, repetición de inercias, inestabilidad.',
        exp: 'Tres figuras emblemáticas ascienden, reinan en la cima y descienden en torno a una rueda de seis radios: en Papus (1889), la carta X señala la ley de los ciclos humanos y recuerda la necesidad de mantenerse centrado en el eje en medio del vaivén de la fortuna.',
      },
      'major-11': {
        septenary: '2.º Septenario · Fortaleza moral y dominio',
        up: 'Fuerza serena, valor templado, perseverancia, gobierno suave de los instintos, energía vital.',
        rev: 'Agotamiento pasajero, arrebato, dureza, abuso de fuerza o duda de sí mismo.',
        exp: 'Situada en el puesto XI según la secuencia auténtica de Marsella, una mujer con sombrero de lemniscata abre sin violencia las fauces de un león. Para Papus (1889) encarna la fortaleza moral del alma que rige el instinto mediante la serenidad y no por la brutalidad.',
      },
      'major-12': {
        septenary: '2.º Septenario · Suspensión y perspectiva invertida',
        up: 'Suspensión fecunda, cambio de perspectiva, desprendimiento, pausa formativa, entrega voluntaria.',
        rev: 'Bloqueo estéril, terquedad, sacrificio inútil, negativa a contemplar las cosas de otro modo.',
        exp: 'Suspendido de un pie en un travesaño sostenido por dos troncos podados, con las manos tras la espalda pero semblante sereno, El Colgado encarna en Papus (1889) la prueba que invierte la mirada habitual para abrir paso a una comprensión renovada.',
      },
      'major-13': {
        septenary: '2.º Septenario · Transformación radical y renovación',
        up: 'Transformación profunda, cierre de un ciclo agotado, despojamiento necesario, renovación fértil.',
        rev: 'Inercia, temor al cambio, apego al pasado, transición demorada.',
        exp: 'En los grabados clásicos de Marsella, el Arcano XIII carece deliberadamente de título en la cartela: un esqueleto siega coronas y extremidades sobre un suelo oscuro del que brotan hierbas nuevas. Papus (1889) lo interpreta como la ley de transformación perpetua y no como mera destrucción.',
      },
      'major-14': {
        septenary: 'Cierre del 2.º Septenario · Armonía y síntesis',
        up: 'Moderación, intercambio fluido, curación, conciliación de opuestos, paciencia medida.',
        rev: 'Exceso, impaciencia, discordia, falta de mesura, circulación entorpecida.',
        exp: 'Un ángel alado trasvasa sin derramar una gota una corriente viva entre dos vasijas azul y roja. En Papus (1889), la carta XIIII clausura el Segundo Septenario mediante la síntesis viva y equilibrada entre espíritu y materia.',
      },
      'major-15': {
        septenary: '3.er Septenario (Cosmogonía) · Instinto y atadura',
        up: 'Fuerza magnética, deseo intenso, apego material, ambición poderosa, vitalidad elemental.',
        rev: 'Servidumbre, dependencia, ceguera, manipulación o pugna por romper una cadena.',
        exp: 'Sobre un pedestal, un genio cornudo y alado domina a dos figuras menores sujetas por una cuerda holgada. Papus (1889) inaugura con él el Tercer Septenario como la fuerza astral ciega: temible cuando esclaviza de modo inconsciente, fecunda cuando la conciencia la gobierna.',
      },
      'major-16': {
        septenary: '3.er Septenario · Ruptura súbita y despertar',
        up: 'Ruptura súbita, derrumbe de una ilusión, sacudida liberadora, recomienzo radical.',
        rev: 'Tensión contenida, temor al derrumbe, aplazamiento de una ruptura inevitable.',
        exp: 'Titulada tradicionalmente La Casa de Dios («La Maison Dieu»), una llama celeste descabeza la corona de la torre mientras caen esferas coloreadas y dos personajes. Papus (1889) lee en ella la caída de la soberbia falsa ante la irrupción inapelable de la realidad.',
      },
      'major-17': {
        septenary: '3.er Septenario · Esperanza y gracia serena',
        up: 'Esperanza, claridad serena, inspiración pura, confianza renovada, sosiego, horizontes luminosos.',
        rev: 'Desaliento pasajero, duda, fe empañada en el porvenir, sensibilidad herida.',
        exp: 'Arrodillada a la orilla del agua bajo ocho estrellas —una mayor en el centro—, una joven vierte dos cántaros sobre la tierra y la corriente. Papus (1889) discierne aquí la inmortalidad de la esperanza y la gracia apacible tras la conmoción.',
      },
      'major-18': {
        septenary: '3.er Septenario · Imaginación y honduras ocultas',
        up: 'Imaginación fecunda, profundidad psíquica, presentimiento sutil, travesía lúcida de la sombra.',
        rev: 'Ilusión, confusión, rumor, inquietud nocturna, niebla que tarda en disiparse.',
        exp: 'Bajo una luna de perfil rodeada de gotas coloreadas, dos perros aúllan frente a sendas torres mientras un cangrejo reposa en el fondo del estanque. Papus (1889) identifica esta lámina con el reino crepuscular de los reflejos y las profundidades inconscientes.',
      },
      'major-19': {
        septenary: '3.er Septenario · Iluminación y concordia',
        up: 'Claridad plena, alegría compartida, éxito franco, fraternidad, verdad a plena luz, vitalidad.',
        rev: 'Éxito diferido, vanidad, brillo superficial, malentendido menor.',
        exp: 'El Marsella clásico representa a dos niños fraternos ante un murete bajo un gran sol radiante: en Papus (1889) significa la iluminación directa del espíritu, la concordia y el éxito exento de sombras.',
      },
      'major-20': {
        septenary: '3.er Septenario · Despertar y renovación',
        up: 'Despertar decisivo, llamado interior, balance claro, renovación, liberación de un estado antiguo.',
        rev: 'Vacilación ante el llamado, juicio excesivamente severo hacia uno mismo, decisión postergada.',
        exp: 'Un ángel tañe la trompeta desde las nubes mientras tres figuras se incorporan de un sepulcro abierto. Papus (1889) interpreta la carta XX como el despertar espiritual, el tránsito a un nuevo plano de conciencia y la respuesta a una vocación.',
      },
      'major-21': {
        septenary: 'Corona del 3.er Septenario · Consumación y síntesis',
        up: 'Consumación completa, síntesis armónica, apertura al mundo amplio, plenitud, reconocimiento.',
        rev: 'Cierre inconcluso, resistencia a concluir un capítulo, dispersión en el umbral de la meta.',
        exp: 'En el centro de una mandorla de laurel flanqueada por los cuatro Seres Vivientes —Ángel, Águila, León y Toro—, la figura danzante corona todo el sistema de Papus (1889) como la síntesis perfecta entre el macrocosmos y el microcosmos.',
      },
    },
    suits: {
      wands: 'Bastos (Fuego): voluntad creadora, deseo, energía vital y empresa',
      cups: 'Copas (Agua): vida afectiva, vínculo, receptividad e impulso del corazón',
      swords: 'Espadas (Aire): intelecto, palabra, discernimiento, verdad y decisión tajante',
      pentacles: 'Oros (Tierra): materia, cuerpo, recursos concretos y oficio',
    },
    pips: {
      1: {
        up: 'Origen puro, germen concentrado presto a manifestarse.',
        rev: 'Impulso bloqueado, comienzo demorado o potencia mal arraigada.',
      },
      2: {
        up: 'Dualidad, gestación, polaridad, frente a frente o elección latente.',
        rev: 'Tensión estéril, vacilación o equilibrio perturbado.',
      },
      3: {
        up: 'Primera expresión visible, síntesis creadora, eclosión activa.',
        rev: 'Dispersión, resultado prematuro o crecimiento contrariado.',
      },
      4: {
        up: 'Estabilidad, marco sólido, consolidación material y orden establecido.',
        rev: 'Rigidez, encierro, inmovilismo o estructura excesivamente defensiva.',
      },
      5: {
        up: 'Umbral dinámico, fricción probatoria, apertura que rompe la rutina.',
        rev: 'Fricción prolongada, desorden o resistencia a adaptarse.',
      },
      6: {
        up: 'Armonía, reciprocidad, belleza, resonancia compartida y fluidez.',
        rev: 'Asimetría, complacencia, equilibrio frágil o expectativa frustrada.',
      },
      7: {
        up: 'Acción afirmada en el mundo, empuje singular, irrupción decisiva.',
        rev: 'Esfuerzo disperso, duda táctica o terquedad aislada.',
      },
      8: {
        up: 'Maestría estructurada, precisión formal, rigor y claridad disciplinada.',
        rev: 'Saturación, perfeccionismo paralizante o restricción excesiva.',
      },
      9: {
        up: 'Maduración solitaria, realización interior, víspera de una transición.',
        rev: 'Fatiga, repliegue defensivo o resistencia a cerrar el ciclo.',
      },
      10: {
        up: 'Plenitud extrema y saturación de un ciclo al borde de un orden nuevo.',
        rev: 'Sobrecarga, inercia de fin de ciclo o transición dificultosa.',
      },
      11: {
        up: 'Sota — Aprendizaje, energía naciente, curiosidad y anuncio.',
        rev: 'Inmadurez, vacilación, enfoque disperso o mensaje confuso.',
      },
      12: {
        up: 'Caballero — Movimiento activo, búsqueda resuelta, impulso proyectado hacia el exterior.',
        rev: 'Impulsividad, inestabilidad o ímpetu que pierde aliento.',
      },
      13: {
        up: 'Reina — Maestría interior, gestación fecunda, autoridad receptiva.',
        rev: 'Repliegue posesivo, clausura emocional o rigidez interior.',
      },
      14: {
        up: 'Rey — Soberanía consumada, gobierno claro, mando maduro sobre la realidad.',
        rev: 'Rigidez, autoritarismo o distanciamiento excesivo.',
      },
    },
    minorExpPrefix:
      'En el Tarot de Marsella clásico, los arcanos menores numerados no son escenas figurativas sino composiciones xilográficas puramente geométricas. La lectura tradicional cruza el dominio del palo —',
    minorExpMid:
      '— con el valor simbólico de su grado numérico o cortesano: ',
    minorExpSuffix:
      ' De esta conjunción brota la manifestación concreta del elemento.',
  },
  solaBusca: {
    minorSubLabel: 'Primera tradición renacentista de Arcanos Menores escénicos',
    trumps: {
      'major-00': {
        up: 'Libertad incondicionada, desapego lúdico frente a las convenciones, escucha de la naturaleza y del instinto vivo.',
        rev: 'Falta de rumbo, vagabundeo irreflexivo, desatención a las advertencias manifiestas.',
        exp: 'Inscrita como «MATO», el Loco de 1491 tañe un instrumento semejante a una gaita bajo un ave en vuelo: emblema del espíritu errante aún no sujeto a rango cívico antes de que se inicie la serie romana.',
      },
      'major-01': {
        up: 'Oficio estratégico, elocuencia, autoridad serena en el umbral de una gran empresa.',
        rev: 'Astucia carente de sustancia, vacilación táctica, propósito dividido.',
        exp: 'Inscrita como «PANFILIO» (Marco Bebio Tánfilo, cónsul romano), abre los triunfos numerados como un estadista sereno que sostiene los instrumentos del mando disciplinado.',
      },
      'major-02': {
        up: 'Custodia cívica, vigilancia serena, prudencia reservada antes de obrar.',
        rev: 'Decisión diferida, cautela que degenera en rigidez.',
        exp: 'Inscrita como «POSTVMIO» (Aulo Postumio), presenta la determinación cívico-militar romana aunada a la contención vigilante.',
      },
      'major-03': {
        up: 'Inventiva práctica, temple bajo presión, ambición mesurada.',
        rev: 'Inquietud precipitada, extralimitación antes de asentar los cimientos.',
        exp: 'Inscrita como «LENPIO» (Cneo Cornelio Léntulo), encarna la iniciativa activa dentro del ciclo político de la Roma clásica propio de la baraja de Ferrara de 1491.',
      },
      'major-04': {
        up: 'Mando curtido, reforma de sistemas caducos, resolución templada por la experiencia.',
        rev: 'Inclemencia, pugna por el poder, obstinada negativa a ceder.',
        exp: 'Inscrita como «MARIO» (Cayo Mario, siete veces cónsul de Roma), encarna la autoridad marcial veterana y la reforma institucional forjada en largas campañas.',
      },
      'major-05': {
        up: 'Alianza fundada en principios, dignidad en el liderazgo, defensa del honor colectivo.',
        rev: 'Soberbia, fricción política, inflexibilidad.',
        exp: 'Inscrita como «CATVLO» (Quinto Lutacio Cátulo), cónsul y orador romano celebrado por su virtud cívica y su gobierno mesurado.',
      },
      'major-06': {
        up: 'Navegación audaz, aprovechamiento de ventajas marítimas o insólitas, independencia resuelta.',
        rev: 'Alianzas volátiles, desafío sin puerto seguro a largo plazo.',
        exp: 'Inscrita como «SESTO» (Sexto Pompeyo), evoca la osadía ágil y el dominio sobre mares cambiantes y fortunas inciertas.',
      },
      'major-07': {
        up: 'Diplomacia transfronteriza, supervivencia mediante alianzas sagaces, resistencia alquímica del toro.',
        rev: 'Atrapado entre potencias mayores, autonomía comprometida.',
        exp: 'Inscrita como «DEO TAVRO» (el rey Deyótaro de Galacia), funde la diplomacia del monarca aliado de Roma con la iconografía alquímica renacentista del toro.',
      },
      'major-08': {
        up: 'Poder dramático intenso, combustión de formas decadentes, confrontación con el ego y el espectáculo.',
        rev: 'Tiranía, autocomplacencia, vanidad destructiva, temeridad.',
        exp: 'Inscrita como «NERONE» (el emperador Nerón), representada entre llamas e insignias imperiales: severa advertencia renacentista sobre la pasión desbocada, la ostentación y la prueba del fuego.',
      },
      'major-09': {
        up: 'Observación aguda, seguimiento paciente, visión penetrante desde las alturas.',
        rev: 'Impaciencia rapaz, fijación estrecha, distanciamiento frío.',
        exp: 'Inscrita como «FALCO», combina la onomástica romana con el emblema del halcón: mirada certera, precisión y sentido disciplinado de la oportunidad.',
      },
      'major-10': {
        up: 'Ascenso inesperado, triunfo ganado desde orígenes humildes, giro de la fortuna.',
        rev: 'Revés súbito de la suerte, exceso de confianza tras un encumbramiento veloz.',
        exp: 'Inscrita como «VENTVRIO» (Publio Ventidio Baso, cautivo convertido en general triunfante de Roma), refleja el motivo clásico de la Rueda de la Fortuna en su brusca inversión y elevación.',
      },
      'major-11': {
        up: 'Razón elocuente, persuasión moral, defensa del equilibrio legal mediante la palabra.',
        rev: 'Retórica vacía, vacilación cuando se precisa obrar con firmeza.',
        exp: 'Inscrita como «TVLIO» (Marco Tulio Cicerón / Tulo), representa la elocuencia razonada, la justicia cívica y la fuerza disciplinada del discurso.',
      },
      'major-12': {
        up: 'Prueba en las brasas, entereza en el exilio o la suspensión, purificación silenciosa.',
        rev: 'Amargura, derrota irresuelta, resentimiento persistente.',
        exp: 'Inscrita como «CARBONE» (Cneo Papirio Carbón, literalmente «carbón / brasa»), vincula las guerras civiles romanas con la nigredo alquímica: ennegrecimiento y prueba previos a la renovación.',
      },
      'major-13': {
        up: 'Integridad insobornable, ruptura limpia con la corrupción, dignidad estoica.',
        rev: 'Severidad inflexible, afán de martirio, negativa a adaptarse.',
        exp: 'Inscrita como «CATONE» (Catón el Joven), el estoico arquetípico que eligió la ruptura definitiva antes que la sumisión, en eco de la finalidad purificadora del Arcano XIII.',
      },
      'major-14': {
        up: 'Negociación mesurada, puente entre facciones rivales, reconciliación pragmática.',
        rev: 'Doble trato, compromiso incómodo, confianza quebrada.',
        exp: 'Inscrita como «BOCHO» (el rey Boco I de Mauritania), refleja la mediación sagaz entre potencias enfrentadas y el prudente temple de los intereses.',
      },
      'major-15': {
        up: 'Resolución formidable, enfrentamiento con poderes arraigados, resistencia fiera.',
        rev: 'Orgullo rígido, rencillas enredadas, ceguera ante el cambio de los tiempos.',
        exp: 'Inscrita como «METELO» (Metelo Escipión), imponente figura guerrera que significa fuerza inflexible y el grave peso de las viejas lealtades.',
      },
      'major-16': {
        up: 'Paz duradera tras el conflicto, tregua consagrada, óleo alquímico de sanación.',
        rev: 'Tregua frágil, relajación prematura antes de que amaine la tormenta.',
        exp: 'Inscrita como «OLIVO», se aparta de los generales romanos para ofrecer un emblema renacentista puro de paz, unción y restauración.',
      },
      'major-17': {
        up: 'Aspiración elevada, honor discreto, devoción constante hacia un ideal lejano.',
        rev: 'Ambición incumplida, confianza que se atenúa.',
        exp: 'Inscrita como «IPEO» (Hipseo), representa la perseverancia digna y la fe mesurada bajo cielos mudables.',
      },
      'major-18': {
        up: 'Intriga oculta, móviles velados, discernimiento de la verdad tras las sombras políticas.',
        rev: 'Conspiración descubierta, autoengaño, enredo en rumores.',
        exp: 'Inscrita como «LENTVLO» (Publio Cornelio Léntulo Sura), evoca la política clandestina, las sombras nocturnas y la prueba del discernimiento.',
      },
      'major-19': {
        up: 'Deber claro, salida a plena luz del día, prueba de la lealtad en la acción.',
        rev: 'Confianza mal juzgada, internarse en una emboscada evitable.',
        exp: 'Inscrita como «SABINO» (Quinto Titurio Sabino), retrata la milicia franca y el imperativo de verificar el consejo antes de marchar a campo abierto.',
      },
      'major-20': {
        up: 'Ambición monumental, edificación de grandes obras, confrontación con los límites del alcance humano.',
        rev: 'Soberbia desmesurada, confusión de lenguas, gran designio que flaquea.',
        exp: 'Inscrita como «NENBROTO» (Nemrod, legendario constructor de Babel), figura colosal que enlaza la ambición, la grandeza arquitectónica y el juicio divino.',
      },
      'major-21': {
        up: 'Consumación soberana, dominio cósmico, sabiduría humillada y restituida a su plena majestad.',
        rev: 'Apego al imperio, estancamiento en la cumbre, olvido de la humildad.',
        exp: 'Inscrita como «NABVCHODENASOR» (el rey Nabucodonosor II de Babilonia), corona los veintidós triunfos del Sola Busca de 1491 como la soberanía terrenal suprema probada y perfeccionada.',
      },
    },
    lineage: {
      'swords-03':
        '[Linaje RWS 1907] El motivo del corazón atravesado en esta plancha de 1491 fue estudiado por Pamela Colman Smith en el Museo Británico en 1907 y adaptado directamente al célebre Tres de Espadas de la baraja Rider-Waite-Smith de 1909.',
      'swords-10':
        '[Linaje RWS 1907] El guerrero caído y postrado de esta lámina de 1491 se reconoce ampliamente como precursor visual directo del Diez de Espadas de la baraja Rider-Waite-Smith de 1909.',
      'pentacles-05':
        '[Linaje RWS 1907] Esta escena de cruda indigencia de 1491 inspiró directamente a los mendigos invernales del Cinco de Oros de la baraja Rider-Waite-Smith de 1909.',
      'pentacles-07':
        '[Linaje RWS 1907] Esta figura de 1491 que contempla los discos entre el follaje inspiró directamente la composición reflexiva del Siete de Oros de la baraja Rider-Waite-Smith de 1909.',
      'wands-02':
        '[Linaje RWS 1907] La figura erguida junto a dos bastos inspiró la postura vigilante desde lo alto del Dos de Bastos de la baraja Rider-Waite-Smith de 1909.',
      'wands-08':
        '[Linaje RWS 1907] Los bastos diagonales y dinámicos de esta plancha resuenan directamente en el veloz movimiento del Ocho de Bastos de la baraja Rider-Waite-Smith de 1909.',
      'cups-07':
        '[Linaje RWS 1907] Esta composición visionaria de vasijas de 1491 prefiguró los cálices suspendidos entre nubes del Siete de Copas de la baraja Rider-Waite-Smith de 1909.',
      'wands-13':
        '[Linaje RWS 1907] Esta ardiente figura entronizada influyó en la Reina de Bastos concebida por Pamela Colman Smith para la baraja Rider-Waite-Smith de 1909.',
    },
    minorBaseExp:
      'Creado en Ferrara hacia 1491, el Sola Busca es la baraja conservada más antigua que ilustra los cincuenta y seis Arcanos Menores con escenas narrativas completas en lugar de meras figuras geométricas, entrelazando la vida cívica del Renacimiento con la iconografía hermética.',
  },
};

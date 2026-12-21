import type { LocaleLiteratureBundle } from './types';

/**
 * Corpus littéraire français intégral des sources primaires du Tarot :
 * 1. Arthur Edward Waite, « The Pictorial Key to the Tarot » (William Rider & Son, Londres, 1910/1911 — Domaine public) :
 *    traduction fidèle et savante des 78 lames (sens divinatoires et commentaire original de Waite).
 * 2. Ordre Hermétique de la Golden Dawn, « Book T » (S. L. MacGregor Mathers, v. 1888 — Domaine public) :
 *    titres ésotériques et sentiers kabbalistiques des 78 lames.
 * 3. Tarot Sola Busca (Ferrare, v. 1491 — Pinacothèque de Brera / Catalogue du British Museum de 1907).
 *
 * Note : le Tarot de Marseille (Papus, « Le Tarot des Bohémiens », Paris, 1889) étant rédigé
 * nativement en français dans le corpus principal, la section `marseille` est volontairement omise ici.
 */

const SEPHIROTH_FR: Record<number, string> = {
  1: '1 · Kether (Couronne)',
  2: '2 · Chokmah (Sagesse)',
  3: '3 · Binah (Intelligence)',
  4: '4 · Chesed (Miséricorde)',
  5: '5 · Geburah (Rigueur)',
  6: '6 · Tiphareth (Beauté)',
  7: '7 · Netzach (Victoire)',
  8: '8 · Hod (Splendeur)',
  9: '9 · Yesod (Fondement)',
  10: '10 · Malkuth (Royaume)',
};

export const LITERATURE_FR: LocaleLiteratureBundle = {
  waite1910: {
    'major-00': {
      meaningUp: 'Folie, manie, extravagance, ivresse, délire, frénésie, trahison involontaire.',
      meaningRev: 'Négligence, absence, dispersion, insouciance, apathie, nullité, vanité.',
      exposition:
        'D’un pas léger, comme si la terre et ses entraves n’avaient guère de prise sur lui, un jeune homme vêtu d’habits somptueux s’arrête au bord d’un précipice, parmi les hauts sommets du monde ; il contemple devant lui le lointain bleu — l’étendue du ciel plutôt que l’abîme sous ses pieds. Son allure empressée demeure sensible, bien qu’il soit immobile à cet instant précis ; son chien bondit encore auprès de lui. Le bord qui s’ouvre sur le gouffre ne lui inspire nul effroi ; il semble que des anges attendent de le soutenir s’il venait à s’élancer des hauteurs. Son visage respire l’intelligence et le rêve dans l’attente. Il tient une rose d’une main et, de l’autre, un bâton précieux auquel pend, par-dessus son épaule droite, une besace curieusement brodée. C’est un prince de l’autre monde en voyage dans celui-ci — tout baigné de la gloire du matin, dans l’air vif. Le soleil, qui brille derrière lui, sait d’où il vient, où il va, et comment il reviendra par un autre chemin après bien des jours. Il est l’esprit en quête d’expérience. Maints symboles des Mystères Institués se résument dans cette lame, qui renverse, sous de hauts garants, toutes les confusions qui l’ont précédée. Dans son Manuel de Cartomancie, Grand Orient avance une curieuse suggestion quant à l’office du Fou Mystique dans son procédé de haute divination ; mais il faudrait des dons hors du commun pour la mettre en œuvre. Nous verrons quel sort la divination vulgaire réserve à cette lame, ce qui illustrera, pour qui sait discerner, ce fait par ailleurs si évident que les Atouts Majeurs n’avaient à l’origine nulle place dans les arts de la divination ludique, où les cartes servent de jetons et de prétextes. Des circonstances dans lesquelles cet art prit naissance, nous ne savons toutefois que fort peu de chose. Les explications conventionnelles affirment que le Fou signifie la chair, la vie sensible, et, par une singulière satire, son nom subsidiaire fut autrefois celui d’alchimiste, comme pour peindre la folie à son degré le plus insensé.',
    },
    'major-01': {
      meaningUp:
        'Habileté, diplomatie, adresse, subtilité ; maladie, douleur, perte, désastre, pièges d’ennemis ; confiance en soi, volonté ; le Consultant, s’il est un homme.',
      meaningRev: 'Médecin, Mage, maladie mentale, disgrâce, inquiétude.',
      exposition:
        'Une figure juvénile vêtue de la robe du magicien, au visage du divin Apollon, animée d’un sourire confiant et d’yeux étincelants. Au-dessus de sa tête flotte le signe mystérieux du Saint-Esprit, le signe de la vie, semblable à un cordon sans fin formant le chiffre 8 en position horizontale. Autour de sa taille est nouée une ceinture-serpent, le serpent paraissant dévorer sa propre queue. Ce motif est familier à la plupart comme symbole conventionnel de l’éternité, mais il indique ici plus spécialement l’éternité de l’accomplissement dans l’esprit. Dans la main droite du Magicien s’élève une baguette tendue vers le ciel, tandis que la main gauche désigne la terre. Ce double signe est connu dans de très hauts grades des Mystères Institués ; il manifeste la descente de la grâce, de la vertu et de la lumière, puisées aux choses d’en haut et transmises aux choses d’en bas. Tout concourt donc à suggérer la possession et la communication des Puissances et des Dons de l’Esprit. Sur la table devant le Magicien reposent les emblèmes des quatre enseignes du Tarot, figurant les éléments de la vie naturelle, disposés comme des jetons devant l’adepte qui les ordonne à son gré. Au-dessous croissent des roses et des lis — le flos campi et le lilium convallium — changés en fleurs de jardin afin de montrer la culture de l’aspiration. Cette lame signifie le mobile divin en l’homme, reflétant Dieu, la volonté dans la libération de son union avec ce qui est en haut. Elle exprime aussi l’unité de l’être individuel sur tous les plans et, dans un sens très élevé, la pensée dans sa fixation même. Pour revenir à ce que j’ai nommé le signe de la vie et à son rapport avec le nombre 8, on se souviendra que le gnosticisme chrétien parle de la renaissance dans le Christ comme d’un passage « vers l’Ogdoade ». Ce nombre mystique est appelé la Jérusalem d’en haut, la Terre où coulent le lait et le miel, le Saint-Esprit et la Terre du Seigneur. Selon le martinisme, 8 est le nombre du Christ.',
    },
    'major-02': {
      meaningUp:
        'Secrets, mystère, avenir encore voilé ; la femme qui intéresse le Consultant, s’il s’agit d’un homme ; la Consultante elle-même, s’il s’agit d’une femme ; silence, ténacité ; mystère, sagesse, science.',
      meaningRev: 'Passion, ardeur morale ou physique, vanité, savoir superficiel.',
      exposition:
        'Elle a le croissant lunaire à ses pieds, sur la tête un diadème cornu portant un globe en son centre, et une grande croix solaire sur la poitrine. Le rouleau qu’elle tient entre ses mains porte le mot Tora, signifiant la Grande Loi, la Loi Secrète et le second sens du Verbe. Il est à demi recouvert par son manteau, afin de montrer que certaines choses sont sous-entendues et d’autres énoncées. Elle siège entre les colonnes blanche et noire — J. et B. — du Temple mystique, et le voile du Temple est tendu derrière elle, brodé de palmiers et de grenades. Ses vêtements sont amples et vaporeux, et son manteau évoque la lumière — un rayonnement chatoyant. On l’a appelée la Science occulte au seuil du Sanctuaire d’Isis, mais elle est en vérité l’Église Secrète, la Demeure qui est de Dieu et de l’homme. Elle figure également les Secondes Noces du Prince qui n’est plus de ce monde ; elle est l’Épouse et la Mère spirituelle, la fille des étoiles et le Jardin d’Éden Supérieur. Elle est enfin la Reine de la lumière empruntée, mais cette lumière est celle de toutes choses. Elle est la Lune nourrie du lait de la Mère Suprême. En un sens, elle est aussi la Mère Suprême elle-même — c’est-à-dire son reflet lumineux. C’est en ce sens de reflet que son nom le plus vrai et le plus élevé dans la Kabbale est Shekinah — la gloire cohabitante. Selon la Kabbale, il existe une Shekinah en haut comme en bas. Dans le monde supérieur, elle se nomme Binah, l’Intelligence Suprême qui se reflète vers les émanations inférieures. Dans le monde inférieur, elle est Malkuth — ce monde étant entendu ici comme un Royaume béni, et ce par quoi il est béni étant la Gloire qui y demeure. Mystiquement parlant, la Shekinah est l’Épouse Spirituelle du juste, et lorsqu’il lit la Loi, elle lui en révèle le sens divin. À certains égards, cette lame est la plus haute et la plus sainte des Grands Arcanes.',
    },
    'major-03': {
      meaningUp:
        'Fécondité, action, initiative, longévité ; l’inconnu, le clandestin ; aussi difficulté, doute, ignorance.',
      meaningRev:
        'Lumière, vérité, dénouement d’affaires embrouillées, réjouissances publiques ; selon une autre lecture, hésitation.',
      exposition:
        'Une figure majestueuse, assise, parée de riches vêtements et d’un port royal, telle une fille du ciel et de la terre. Son diadème est formé de douze étoiles réunies en couronne. L’emblème de Vénus figure sur l’écu qui repose auprès d’elle. Un champ de blé mûrit devant elle, et au-delà tombe une chute d’eau. Le sceptre qu’elle porte est surmonté du globe de ce monde. Elle est le Jardin d’Éden inférieur, le Paradis Terrestre, tout ce que symbolise la maison visible de l’homme. Elle n’est point Regina coeli, mais elle demeure refugium peccatorum, la mère féconde d’innombrables êtres. Sous certains rapports, on l’a justement décrite comme le désir et ses ailes, comme la femme revêtue du soleil, comme Gloria Mundi et le voile du Sanctum Sanctorum ; mais j’ajouterai qu’elle n’est pas l’âme qui a conquis des ailes, à moins de recomposer tout le symbolisme d’une manière inhabituelle. Elle est avant toute chose la fécondité universelle et le sens extérieur du Verbe. Cela est manifeste, car nul message direct n’a été donné à l’homme qui égale celui que porte la femme ; mais elle n’en détient pas elle-même l’interprétation. Dans un autre ordre d’idées, la lame de l’Impératrice signifie la porte par laquelle on entre en cette vie, comme dans le Jardin de Vénus ; tandis que la voie qui en fait sortir, vers ce qui est au-delà, constitue le secret connu de la Grande Prêtresse, qu’elle communique aux élus. La plupart des attributions anciennes de cette lame se trompent entièrement sur son symbolisme — telle son identification avec le Verbe, la Nature Divine, la Triade, et ainsi de suite.',
    },
    'major-04': {
      meaningUp:
        'Stabilité, puissance, protection, réalisation ; un grand personnage ; secours, raison, conviction ; également autorité et volonté.',
      meaningRev:
        'Bienveillance, compassion, crédit ; aussi confusion pour les ennemis, obstruction, immaturité.',
      exposition:
        'Il tient en guise de sceptre une forme de Crux ansata et porte un globe dans sa main gauche. C’est un monarque couronné — impérieux, majestueux, assis sur un trône dont les accoudoirs s’ornent de têtes de bélier. Il est l’exécutif et la réalisation, la puissance de ce monde revêtue ici des plus élevés de ses attributs naturels. On le représente parfois assis sur une pierre cubique, ce qui obscurcit cependant plusieurs aspects de la figure. Il est la puissance virile à laquelle répond l’Impératrice et, en ce sens, celui qui cherche à soulever le Voile d’Isis ; pourtant elle demeure virgo intacta. Il convient d’entendre que cette lame et celle de l’Impératrice ne représentent pas précisément l’état conjugal, bien que cet état y soit impliqué. En surface, comme je l’ai indiqué, elles désignent la royauté terrestre élevée sur le siège des puissants ; mais au-dessus de cela affleure la suggestion d’une autre présence. Elles signifient aussi — et la figure masculine tout particulièrement — la royauté supérieure qui occupe le trône intellectuel. C’est ici la seigneurie de la pensée plutôt que celle du monde animal. Les deux personnages, chacun à sa manière, sont « riches d’une étrange expérience », mais la leur n’est pas consciemment la sagesse puisée à un monde plus haut. L’Empereur a été décrit (a) comme la volonté sous sa forme incarnée, ce qui n’est qu’une de ses applications, et (b) comme une expression des virtualités contenues dans l’Être Absolu — ce qui relève de la pure fantaisie.',
    },
    'major-05': {
      meaningUp:
        'Mariage, alliance, captivité, servitude ; selon un autre exposé, miséricorde et bonté ; inspiration ; l’homme auprès duquel le Consultant trouve recours.',
      meaningRev: 'Société, bonne entente, concorde, excès de bonté, faiblesse.',
      exposition:
        'Il porte la triple couronne et siège entre deux colonnes, qui ne sont toutefois pas celles du Temple gardé par la Grande Prêtresse. De la main gauche il tient un sceptre terminé par la triple croix, et de la main droite il trace le signe ecclésiastique bien connu qu’on appelle le signe d’ésotérisme, distinguant la part manifeste de la part voilée de la doctrine. On remarquera à cet égard que la Grande Prêtresse ne fait aucun signe. À ses pieds reposent les clefs croisées, et deux ministres sacerdotaux en aube s’agenouillent devant lui. On l’a d’ordinaire nommé le Pape, ce qui n’est qu’une application particulière de la charge plus générale qu’il symbolise. Il est le pouvoir directeur de la religion extérieure, de même que la Grande Prêtresse est le génie souverain du pouvoir ésotérique retiré. Les sens propres de cette lame ont souffert un déplorable mélange sous presque toutes les plumes. Grand Orient dit avec justesse que le Hiérophante est le pouvoir des clefs, la doctrine orthodoxe exotérique et l’aspect extérieur de la vie qui conduit à la doctrine ; mais il n’est assurément pas le prince de la doctrine occulte, comme l’a suggéré un autre commentateur. Il est plutôt la summa totius theologiæ lorsqu’elle a passé dans la dernière rigidité de l’expression ; mais il symbolise aussi tout ce qui est juste et sacré du côté manifeste. À ce titre, il est le canal de la grâce appartenant au monde de l’institution par opposition à celui de la Nature, et le guide du salut pour l’ensemble du genre humain. Il est l’ordre et le chef de la hiérarchie reconnue, reflet d’un autre ordre hiérarchique plus vaste ; mais il peut advenir que le pontife oublie la portée de cet état symbolique et agisse comme s’il contenait dans sa propre mesure tout ce que son signe indique ou tout ce que son symbole tente de manifester. Il n’est point, comme on l’a cru, la philosophie — sinon sous son rapport théologique ; il n’est pas l’inspiration ; et il n’est pas la religion, bien qu’il en soit un mode d’expression.',
    },
    'major-06': {
      meaningUp: 'Attraction, amour, beauté, épreuves surmontées.',
      meaningRev:
        'Échec, desseins insensés. Un autre exposé mentionne un mariage contrarié et des contrariétés de toute sorte.',
      exposition:
        'Le soleil resplendit au zénith et, au-dessous, une grande figure ailée aux bras étendus répand ses influences. Au premier plan se tiennent deux êtres humains, homme et femme, dévoilés l’un devant l’autre, tels Adam et Ève lorsqu’ils habitèrent d’abord le paradis du corps terrestre. Derrière l’homme se dresse l’Arbre de Vie, portant douze fruits, et derrière la femme l’Arbre de la Connaissance du Bien et du Mal, autour duquel s’enroule le serpent. Les figures évoquent la jeunesse, la virginité, l’innocence et l’amour avant qu’il ne soit souillé par le désir matériel grossier. C’est en toute simplicité la lame de l’amour humain, montré ici comme part de la voie, de la vérité et de la vie. Par un retour aux premiers principes, elle remplace l’ancienne lame du mariage que j’ai décrite plus haut, ainsi que les sottises plus tardives qui représentaient l’homme entre le vice et la vertu. En un sens très élevé, cette lame est un mystère de l’Alliance et du Sabbat. Quant à la femme, elle suggère cet attrait vers la vie sensible qui porte en soi l’idée de la Chute de l’Homme, mais elle est l’instrument d’une Loi Secrète de la Providence bien plutôt qu’une tentatrice volontaire et consciente. C’est par sa chute imputée que l’homme finira par se relever, et c’est par elle seule qu’il peut se parachever. Cette lame constitue donc, à sa manière, une nouvelle révélation touchant le grand mystère de la féminité. Les significations anciennes s’effondrent nécessairement avec les anciennes figures ; mais même comme interprétations de celles-ci, les unes relevaient du lieu commun et les autres faussaient le symbolisme.',
    },
    'major-07': {
      meaningUp:
        'Secours, providence ; également guerre, triomphe, présomption, vengeance, trouble.',
      meaningRev: 'Émeute, querelle, dispute, litige, défaite.',
      exposition:
        'Un personnage droit et princier portant une épée nue, conforme dans ses grandes lignes à la description traditionnelle que j’en ai donnée dans la première partie. Sur les épaules du héros victorieux sont censés figurer l’Urim et le Thummim. Il a mené la captivité captive ; il est la conquête sur tous les plans — dans l’esprit, dans la science, dans le progrès, dans certaines épreuves d’initiation. Il a ainsi répondu au sphinx, et c’est pour ce motif que j’ai retenu la variante d’Éliphas Lévi : deux sphinx tirent son char. Il est avant toute chose le triomphe dans l’intellect. Il faut entendre par là (a) que l’énigme du sphinx concerne un Mystère de la Nature et non du monde de la Grâce, auquel le conducteur du char ne saurait offrir de réponse ; (b) que les plans de sa conquête sont manifestes ou extérieurs, et non au-dedans de lui-même ; (c) que la libération qu’il opère peut le laisser prisonnier de l’entendement logique ; (d) que les épreuves initiatiques dont il sort vainqueur doivent s’entendre sur le plan physique ou rationnel ; et (e) que s’il parvenait aux colonnes du Temple entre lesquelles siège la Grande Prêtresse, il ne saurait ouvrir le rouleau nommé Tora, ni lui répondre si elle venait à l’interroger. Il n’est ni royauté héréditaire ni sacerdoce.',
    },
    'major-08': {
      meaningUp:
        'Puissance, énergie, action, courage, magnanimité ; également succès complet et honneurs.',
      meaningRev: 'Despotisme, abus de pouvoir, faiblesse, discorde, parfois même disgrâce.',
      exposition:
        'Une femme, au-dessus de la tête de laquelle plane le même symbole de vie que nous avons observé sur la lame du Magicien, referme la gueule d’un lion. Le seul point par lequel ce dessin s’écarte des représentations conventionnelles est que sa force bienfaisante a déjà soumis le lion, lequel est conduit par une chaîne de fleurs. Pour des raisons qui me satisfont pleinement, cette lame a été intervertie avec celle de la Justice, ordinairement numérotée huit. Comme cette modification n’emporte rien qui importe au lecteur, il n’y a pas lieu de s’en expliquer. La Force, dans l’un de ses aspects les plus exaltés, se rattache au Divin Mystère de l’Union ; cette vertu opère bien entendu sur tous les plans et puise dès lors à tous dans son symbolisme. Elle se lie aussi à l’innocentia inviolata et à la vigueur qui réside dans la contemplation. Ces sens supérieurs relèvent toutefois de l’inférence, et je ne prétends pas qu’ils affleurent à la surface de la carte. Ils sont suggérés de façon voilée par la chaîne de fleurs, qui signifie entre autres choses le joug doux et le fardeau léger de la Loi Divine lorsqu’elle a été reçue au plus intime du cœur. Cette lame n’a rien à voir avec la confiance en soi au sens ordinaire, quoi qu’on en ait dit — mais elle concerne la confiance de ceux dont la force est Dieu, et qui ont trouvé en Lui leur refuge. Sous un aspect, le lion signifie les passions, et celle qui se nomme la Force représente la nature supérieure dans sa libération. Elle a marché sur l’aspic et le basilic, et foulé aux pieds le lion et le dragon.',
    },
    'major-09': {
      meaningUp:
        'Prudence, circonspection ; aussi et tout spécialement trahison, dissimulation, fourberie, corruption.',
      meaningRev: 'Dissimulation, déguisement, calcul politique, crainte, prudence irraisonnée.',
      exposition:
        'La seule variante par rapport aux modèles conventionnels consiste en ce que la lampe n’est pas à demi enveloppée dans le manteau de son porteur, lequel unit l’idée de l’Ancien des Jours à celle de la Lumière du Monde. C’est une étoile qui luit dans la lanterne. J’ai dit qu’il s’agit d’une lame d’accomplissement et, pour prolonger cette conception, le personnage élève son fanal sur une éminence. L’Ermite n’est donc point, comme l’expliquait Court de Gébelin, un sage en quête de vérité et de justice ; il n’est pas non plus, selon une explication ultérieure, un modèle particulier d’expérience. Son fanal laisse entendre : « Là où je suis, vous pouvez être aussi. » On comprend en outre cette lame tout à rebours lorsqu’on la rattache à l’idée d’un isolement occulte visant à préserver le magnétisme personnel de tout mélange. C’est là l’une des interprétations frivoles que nous devons à Éliphas Lévi. Elle a été reprise par l’Ordre français du Martinisme, et plusieurs d’entre nous ont abondamment entendu parler de la Philosophie Silencieuse et Inconnue soustraite par son manteau au regard des profanes. Dans le véritable martinisme, la portée du terme Philosophe inconnu était d’un tout autre ordre : il ne désignait nullement la dissimulation délibérée des Mystères Institués, et moins encore de leurs substituts, mais — à l’image de la lame elle-même — cette vérité que les Mystères Divins assurent d’eux-mêmes leur protection contre ceux qui ne sont pas préparés.',
    },
    'major-10': {
      meaningUp: 'Destinée, fortune, succès, élévation, chance, félicité.',
      meaningRev: 'Accroissement, abondance, superfluité.',
      exposition:
        'Pour ce symbole, j’ai suivi derechef la reconstitution d’Éliphas Lévi, qui en a fourni plusieurs variantes. Il est légitime — comme je l’ai indiqué — de recourir au symbolisme égyptien lorsqu’il sert notre dessein, pourvu que nulle théorie d’origine n’y soit impliquée. J’ai cependant représenté Typhon sous sa forme serpentine. Le symbolisme n’est évidemment pas exclusivement égyptien, puisque les quatre Vivants d’Ézéchiel occupent les angles de la lame et que la roue elle-même suit d’autres indications de Lévi relatives à la vision d’Ézéchiel en tant qu’illustration de cette Clef du Tarot. Chez l’occultiste français comme dans le dessin lui-même, l’image symbolique figure le mouvement perpétuel d’un univers fluidique et le flux de la vie humaine. Le Sphinx y incarne l’équilibre. La translittération de Taro en Rota s’inscrit sur la roue, entrelacée avec les lettres du Nom Divin — afin de montrer que la Providence est impliquée en toutes choses. Mais telle est l’intention divine au-dedans, tandis que la même intention au-dehors est manifestée par les quatre Vivants. Parfois le sphinx est représenté couché sur un piédestal au sommet, ce qui trahit le symbolisme en ruinant l’idée essentielle de stabilité au sein du mouvement. Sous la notion générale exprimée par l’emblème réside la négation du hasard et de la fatalité qui s’y attache. On peut ajouter que, depuis l’époque de Lévi, les explications occultes de cette lame sont — même pour l’occultisme — d’une singulière fatuité. On lui a fait signifier principe, fécondité, honneur viril, autorité souveraine, etc. Les données de la cartomancie ordinaire valent mieux que cela sur leur propre plan.',
    },
    'major-11': {
      meaningUp:
        'Équité, droiture, probité, pouvoir exécutif ; triomphe de la cause légitime en justice.',
      meaningRev:
        'La loi dans tous ses ressorts, complications juridiques, bigoterie, partialité, sévérité excessive.',
      exposition:
        'Comme cette lame suit le symbolisme traditionnel et comporte avant tout ses significations manifestes, il reste peu à dire à son sujet en dehors des quelques considérations réunies dans la première partie, à laquelle le lecteur est renvoyé. On remarquera toutefois que la figure siège entre des colonnes, tout comme la Grande Prêtresse ; aussi paraît-il opportun d’indiquer que le principe moral qui rend à chacun selon ses œuvres — tout en demeurant bien entendu en stricte analogie avec les réalités supérieures — diffère par essence de la justice spirituelle impliquée dans l’idée d’élection. Celle-ci appartient à un ordre mystérieux de la Providence, en vertu duquel il est donné à certains hommes de concevoir la consécration aux réalités les plus hautes. Son opération ressemble au souffle de l’Esprit là où il veut, et nous ne disposons à son égard d’aucun canon critique ni d’aucun principe d’explication. Elle est analogue à la possession des dons féeriques, des hauts dons et des dons gracieux du poète : on les possède ou on ne les possède pas, et leur présence est un mystère au même titre que leur absence. La loi de Justice n’est cependant engagée dans aucune des deux alternatives. En conclusion, les colonnes de la Justice s’ouvrent sur un monde, et les colonnes de la Grande Prêtresse sur un autre.',
    },
    'major-12': {
      meaningUp:
        'Sagesse, circonspection, discernement, épreuves, sacrifice, intuition, divination, prophétie.',
      meaningRev: 'Égoïsme, la foule, le corps politique.',
      exposition:
        'Le gibet auquel il est suspendu forme une croix en Tau, tandis que le personnage — par la position de ses jambes — dessine une croix gammée. Un nimbe auréole la tête de cet apparent martyr. Il convient d’observer (1) que l’arbre du sacrifice est en bois vivant, garni de feuilles ; (2) que le visage exprime un profond ravissement et non la souffrance ; (3) que la figure, dans son ensemble, suggère la vie en suspension, mais bien la vie et non la mort. C’est une lame d’une signification profonde, mais toute cette signification est voilée. L’un de ses éditeurs avance qu’Éliphas Lévi n’en connaissait pas le sens, ce qui est indubitable — et l’éditeur ne le connaissait pas davantage. On l’a faussement appelée une lame de martyre, une lame de prudence, une lame du Grand Œuvre, une lame de devoir ; mais on peut épuiser toutes les interprétations publiées et n’y trouver que vanité. Je dirai très simplement, pour ma part, qu’elle exprime sous l’un de ses aspects la relation entre le Divin et l’Univers. Celui qui saura discerner que l’histoire de sa nature supérieure est enclose dans ce symbolisme recevra des pressentiments touchant un grand éveil possible, et saura qu’après le Mystère sacré de la Mort vient un glorieux Mystère de Résurrection.',
    },
    'major-13': {
      meaningUp:
        'Fin, mortalité, destruction, corruption ; également, pour un homme, la perte d’un bienfaiteur ; pour une femme, maints déboires ; pour une jeune fille, l’échec de projets de mariage.',
      meaningRev: 'Inertie, sommeil, léthargie, pétrification, somnambulisme ; espoir anéanti.',
      exposition:
        'Le voile ou le masque de la vie se perpétue dans le changement, la transformation et le passage de l’inférieur au supérieur, ce que le Tarot rectifié figure bien plus justement par une vision apocalyptique que par l’image grossière du squelette faucheur. Derrière elle s’étend tout l’univers de l’ascension dans l’esprit. Le mystérieux cavalier s’avance lentement, portant une bannière noire chargée de la Rose Mystique, emblème de la vie. Entre deux piliers, à la limite de l’horizon, brille le soleil d’immortalité. Le cavalier ne porte aucune arme visible, mais roi, enfant et jeune fille tombent devant lui, tandis qu’un prélat, mains jointes, attend sa fin. Point n’est besoin de souligner que l’allusion à la mort formulée à propos de la lame précédente doit naturellement s’entendre en un sens mystique, ce qui n’est pas le cas ici. Le passage naturel de l’homme au stade suivant de son être constitue ou peut constituer une forme de son progrès ; mais l’entrée rare et presque inconnue, dès cette vie, dans l’état de mort mystique est une mutation dans la forme de la conscience et le passage en un état dont la mort ordinaire n’est ni la voie ni la porte. Les explications occultes existantes de la treizième lame sont dans l’ensemble meilleures que de coutume : renaissance, création, destination, renouvellement, et le reste.',
    },
    'major-14': {
      meaningUp: 'Économie, modération, frugalité, gestion, accommodement.',
      meaningRev:
        'Choses liées aux églises, religions, sectes, au sacerdoce, parfois même le prêtre qui mariera le Consultant ; aussi désunion, combinaisons malheureuses, intérêts rivaux.',
      exposition:
        'Un ange ailé, portant le signe du soleil sur le front et, sur la poitrine, le carré et le triangle du septénaire. Je parle de lui au masculin, mais la figure n’est ni homme ni femme. Elle est censée verser les essences de vie d’un calice dans un autre. Elle pose un pied sur la terre et l’autre sur les eaux, illustrant ainsi la nature des essences. Un chemin droit s’élève vers des hauteurs au bord de l’horizon, au-dessus desquelles brille une grande lumière à travers laquelle on distingue vaguement une couronne. Là réside une part du Secret de la Vie Éternelle, telle qu’elle est accessible à l’homme dans son incarnation. Tous les emblèmes conventionnels sont ici abandonnés, et avec eux les sens traditionnels qui renvoient au cours des saisons, au mouvement perpétuel de la vie ou même à la combinaison des idées. Il est en outre inexact d’affirmer que la figure symbolise le génie du soleil, bien qu’elle soit l’analogie de la lumière solaire réalisée dans la troisième partie de notre triplicité humaine. On la nomme Tempérance par fantaisie, parce que, lorsque sa règle prévaut dans notre conscience, elle tempère, associe et harmonise la nature psychique et la nature matérielle. Sous cet empire, nous connaissons dans notre part rationnelle quelque chose de notre origine et de notre destination.',
    },
    'major-15': {
      meaningUp:
        'Ravage, violence, véhémence, efforts extraordinaires, force, fatalité ; ce qui est prédestiné, sans être pour autant mauvais.',
      meaningRev: 'Fatalité funeste, faiblesse, petitesse, aveuglement.',
      exposition:
        'Le dessin constitue un compromis, un moyen terme ou une harmonisation entre plusieurs motifs mentionnés dans la première partie. Le Bouc Cornu de Mendès, pourvu d’ailes semblables à celles d’une chauve-souris, se dresse sur un autel. Au creux de l’estomac figure le signe de Mercure. La main droite est levée et étendue, offrant l’inverse de la bénédiction donnée par le Hiérophante sur la cinquième lame. Dans la main gauche brûle une grande torche enflammée, renversée vers la terre. Un pentagramme inversé marque son front. Devant l’autel est fixé un anneau d’où partent deux chaînes passées au cou de deux personnages, homme et femme. Ceux-ci sont analogues aux figures de la sixième lame, tels Adam et Ève après la Chute. Telle est la chaîne et la fatalité de la vie matérielle. Les personnages portent une queue, signe de la nature animale, mais l’intelligence humaine transparaît sur leurs visages, et celui qui s’élève au-dessus d’eux ne sera pas éternellement leur maître. Dès à présent, lui aussi est un esclave, entretenu par le mal qui réside en lui et aveugle à la liberté du service. Avec plus que sa dérision accoutumée pour les arts qu’il prétendait respecter et interpréter en maître, Éliphas Lévi affirme que la figure baphométique représente la science occulte et la magie. Un autre commentateur prétend que, dans le monde divin, elle signifie la prédestination ; mais il n’existe dans ce monde nulle correspondance avec ce qui, ici-bas, appartient à la brute. Ce qu’elle signifie en vérité, c’est le Gardien du Seuil au-dehors du Jardin Mystique, lorsque en sont chassés ceux qui ont goûté au fruit défendu.',
    },
    'major-16': {
      meaningUp:
        'Misère, détresse, indigence, adversité, calamité, disgrâce, déception, ruine. C’est en particulier une lame de catastrophe imprévue.',
      meaningRev:
        'Selon un exposé, les mêmes choses à un moindre degré ; également oppression, emprisonnement, tyrannie.',
      exposition:
        'Les explications occultes attachées à cette lame sont maigres et le plus souvent déconcertantes. Il est oiseux de signaler qu’elle dépeint la ruine sous tous ses aspects, car cette évidence éclate à la surface même. On dit encore qu’elle renferme la première allusion à un édifice matériel, mais je ne conçois pas que la Tour soit plus ni moins matérielle que les colonnes rencontrées dans trois cas antérieurs. Je ne vois rien qui autorise Papus à supposer qu’il s’agisse littéralement de la chute d’Adam, bien qu’il y ait davantage à retenir de son autre hypothèse — qu’elle signifie la matérialisation du verbe spirituel. Le bibliographe Christian imagine qu’elle figure la chute de l’esprit cherchant à pénétrer le mystère de Dieu. Je m’accorde plutôt avec Grand Orient pour y voir la ruine de la Maison de Vie lorsque le mal y a prévalu, et par-dessus tout le déchirement d’une Maison de Doctrine. J’entends toutefois qu’il s’agit d’une Maison de Mensonge. Elle illustre aussi de la manière la plus complète l’antique vérité selon laquelle « si le Seigneur ne bâtit la maison, ceux qui la bâtissent travaillent en vain ». En un sens, cette catastrophe est un reflet de la lame précédente, mais non sous l’angle du symbolisme que j’ai tenté d’y indiquer. Il s’agit plus exactement d’une analogie : l’une concerne la chute dans l’état matériel et animal, tandis que l’autre signifie la destruction sur le plan intellectuel. On a parlé de la Tour comme du châtiment de l’orgueil et de l’intellect terrassé dans sa tentative de sonder le Mystère de Dieu ; mais ni l’une ni l’autre explication ne rend compte des deux personnes qui en subissent le sort. L’une est la lettre vidée de son sens, et l’autre sa fausse interprétation. En un sens plus profond encore, elle peut signifier la fin d’une dispensation, mais il n’est point loisible ici d’aborder une question aussi complexe.',
    },
    'major-17': {
      meaningUp:
        'Perte, vol, privation, abandon ; une autre lecture indique l’espérance et de lumineuses perspectives.',
      meaningRev: 'Arrogance, hauteur, impuissance.',
      exposition:
        'Une grande étoile rayonnante à huit pointes, entourée de sept étoiles moindres — elles aussi à huit pointes. Au premier plan, la figure féminine est entièrement nue. Son genou gauche repose sur la terre et son pied droit sur l’eau. De deux grandes aiguières elle verse l’Eau de Vie, irriguant la mer et la terre. Derrière elle s’élève un tertre et, sur la droite, un arbuste ou un arbre sur lequel se pose un oiseau. La figure exprime l’éternelle jeunesse et la beauté. L’étoile est l’étoile flamboyante qui apparaît dans le symbolisme maçonnique, mais y a été confondue. Ce que la figure communique à la scène vivante est la substance des cieux et des éléments. On a justement dit que les devises de cette lame sont « Les Eaux de la Vie gratuitement » et « Les Dons de l’Esprit ». Le résumé de plusieurs explications de pacotille assure qu’il s’agit d’une lame d’espérance. Sur d’autres plans, on l’a certifiée comme l’immortalité et la lumière intérieure. Aux yeux de la plupart des esprits préparés, la figure apparaîtra comme le type de la Vérité dévoilée, glorieuse d’une beauté impérissable, versant sur les eaux de l’âme une part et une mesure de son bien sans prix. Mais elle est en réalité la Grande Mère dans la Sephira kabbalistique Binah, l’Intelligence Suprême, qui communique aux Sephiroth inférieures dans la mesure où elles peuvent recevoir son influx.',
    },
    'major-18': {
      meaningUp:
        'Ennemis cachés, danger, calomnie, ténèbres, terreur, tromperie, forces occultes, erreur.',
      meaningRev: 'Instabilité, inconstance, silence, tromperie et erreur à de moindres degrés.',
      exposition:
        'La distinction entre cette lame et certains types conventionnels tient à ce que la lune croît du côté appelé côté de la miséricorde, à la droite de l’observateur. Elle compte seize rayons principaux et seize rayons secondaires. La lame représente la vie de l’imagination séparée de la vie de l’esprit. Le sentier entre les tours est l’issue vers l’inconnu. Le chien et le loup figurent les craintes de l’esprit naturel devant ce passage de sortie, lorsqu’il n’a pour guide qu’une lumière réfléchie. Cette dernière remarque offre la clef d’une autre forme de symbolisme. La lumière intellectuelle est un reflet, et au-delà s’étend le mystère inconnu qu’elle ne peut manifester. Elle éclaire notre nature animale, dont les types sont figurés au-dessous — le chien, le loup et ce qui monte des profondeurs, la tendance sans nom et hideuse qui est plus basse encore que la bête sauvage. Elle s’efforce d’atteindre la manifestation, symbolisée par sa reptation de l’abîme des eaux vers la terre ferme, mais elle retombe d’ordinaire là d’où elle venait. Le visage de l’esprit porte un regard calme sur l’agitation d’en bas ; la rosée de la pensée descend ; le message est : Paix, tais-toi ; et il se peut que le calme s’établisse sur la nature animale, tandis que l’abîme inférieur cessera de livrer une forme.',
    },
    'major-19': {
      meaningUp: 'Bonheur matériel, mariage heureux, contentement.',
      meaningRev: 'Les mêmes choses en un sens atténué.',
      exposition:
        'L’enfant nu monté sur un cheval blanc et brandissant un étendard rouge a déjà été mentionné comme le meilleur symbolisme attaché à cette lame. C’est la destinée de l’Orient Surnaturel et la grande et sainte lumière qui précède l’interminable cortège de l’humanité sortant du jardin clos de la vie sensible et cheminant vers sa patrie. La lame signifie donc le passage de la lumière manifeste de ce monde, figurée par le glorieux soleil terrestre, à la lumière du monde à venir, qui devance l’aspiration et que symbolise le cœur de l’enfant. Mais cette dernière allusion ouvre encore la clef d’un autre aspect du symbolisme. Ce soleil est celui de la conscience dans l’esprit — la lumière directe, antithèse de la lumière réfléchie. Le type caractéristique de l’humanité y est redevenu un petit enfant — enfant au sens de la simplicité, et innocence au sens de la sagesse. Dans cette simplicité, il porte le sceau de la Nature et de l’Art ; dans cette innocence, il signifie le monde restauré. Lorsque l’esprit qui se connaît lui-même s’est levé dans la conscience au-dessus du mental naturel, ce mental renouvelé conduit la nature animale dans un état de parfaite conformité.',
    },
    'major-20': {
      meaningUp:
        'Changement de situation, renouvellement, issue. Un autre exposé spécifie la perte totale à la suite d’un procès.',
      meaningRev: 'Faiblesse, pusillanimité, simplicité ; aussi délibération, décision, sentence.',
      exposition:
        'J’ai dit que ce symbole est essentiellement invariable dans tous les jeux de Tarot, ou du moins que les variantes n’en altèrent point le caractère. Le grand ange est ici environné de nuées, mais il souffle dans sa trompette ornée d’une bannière, sur laquelle s’inscrit la croix selon l’usage. Les morts se lèvent de leurs tombeaux — une femme à droite, un homme à gauche, et entre eux leur enfant vu de dos. Mais sur cette lame, plus de trois êtres sont rendus à la vie, et il a paru opportun d’introduire cette variante pour illustrer l’insuffisance des explications courantes. On observera que toutes les figures ne font qu’un dans l’émerveillement, l’adoration et l’extase qu’expriment leurs attitudes. C’est la lame qui enregistre l’accomplissement du grand œuvre de transformation en réponse à l’appel d’En-Haut — appel entendu et exaucé au-dedans. Là se trouve l’indication d’une portée qu’on ne saurait pousser plus avant ici. Quel est donc ce principe en nous qui fait retentir une trompette, si bien que tout ce qu’il y a d’inférieur dans notre nature se relève pour y répondre — presque en un instant, presque en un clin d’œil ? Que la lame continue de dépeindre, pour ceux qui ne voient pas plus loin, le Jugement Dernier et la résurrection dans le corps naturel ; mais que ceux qui possèdent des yeux intérieurs regardent et découvrent par eux-mêmes. Ils comprendront qu’on l’a nommée jadis à juste titre une lame de vie éternelle, et qu’à ce titre elle peut être rapprochée de celle qui porte le nom de Tempérance.',
    },
    'major-21': {
      meaningUp:
        'Succès assuré, récompense, voyage, itinéraire, émigration, fuite, changement de lieu.',
      meaningRev: 'Inertie, fixité, stagnation, permanence.',
      exposition:
        'Comme cet ultime message des Atouts Majeurs est immuable — et même inaltérable — dans son dessin, il a déjà été en partie décrit quant à son sens profond. Il représente aussi la perfection et la fin du Cosmos, le secret qui y demeure, le ravissement de l’univers lorsqu’il se comprend lui-même en Dieu. C’est encore l’état de l’âme dans la conscience de la Vision Divine, reflétée depuis l’esprit qui se connaît lui-même. Mais ces significations ne portent aucun préjudice à ce que j’en ai dit sur le plan matériel. Elle comporte plus d’un message sur le plan macrocosmique et figure, par exemple, l’état du monde restauré lorsque la loi de manifestation aura été portée au plus haut degré de perfection naturelle. Mais c’est peut-être plus spécialement encore une histoire du passé, renvoyant au jour où toute chose fut déclarée bonne, où les étoiles du matin chantaient ensemble et où tous les Fils de Dieu poussaient des cris de joie. L’une des pires explications à son propos veut que la figure symbolise le Mage parvenu au suprême degré d’initiation ; un autre exposé prétend qu’elle représente l’absolu, ce qui est ridicule. On a dit que la figure incarnait la Vérité, laquelle revient pourtant plus légitimement à la dix-septième lame. Enfin, on l’a appelée la Couronne des Mages.',
    },
    'wands-01': {
      meaningUp:
        'Création, invention, entreprise, les pouvoirs qui en résultent ; principe, commencement, source ; naissance, famille, origine, et en un sens la virilité qui les sous-tend ; point de départ des entreprises ; selon un autre exposé, argent, fortune, héritage.',
      meaningRev: 'Chute, décadence, ruine, perdition, périr ; également une certaine joie assombrie.',
      exposition: 'Une main sortant d’un nuage saisit un solide bâton ou une massue.',
    },
    'wands-02': {
      meaningUp:
        'Entre les lectures possibles, nul accord ne se laisse établir : d’une part, richesses, fortune, magnificence ; de l’autre, souffrance physique, maladie, chagrin, tristesse, mortification. Le dessin offre une indication : voici un seigneur dominant son domaine et contemplant tour à tour un globe ; on dirait le mal, la mortification, la tristesse d’Alexandre au milieu de la splendeur des richesses de ce monde.',
      meaningRev: 'Surprise, émerveillement, enchantement, émotion, trouble, crainte.',
      exposition:
        'Un homme de haute stature contemple la mer et le rivage depuis un toit crénelé ; il tient un globe dans sa main droite, tandis qu’un bâton dans sa main gauche repose sur le parapet ; un autre bâton est fixé dans un anneau. On remarquera, sur le côté gauche, la Rose, la Croix et le Lis.',
    },
    'wands-03': {
      meaningUp:
        'Il symbolise la force établie, l’entreprise, l’effort, le négoce, le commerce, la découverte ; ce sont ses vaisseaux, chargés de ses marchandises, qui sillonnent la mer. La lame signifie aussi une coopération habile en affaires, comme si le prince marchand prospère tournait son regard de son bord vers le vôtre afin de vous prêter secours.',
      meaningRev:
        'Fin des troubles, suspension ou cessation de l’adversité, du labeur et de la déception.',
      exposition:
        'Un personnage calme et majestueux, vu de dos, regarde depuis le bord d’une falaise des navires passer sur la mer. Trois bâtons sont plantés en terre, et il s’appuie légèrement sur l’un d’eux.',
    },
    'wands-04': {
      meaningUp:
        'Les significations affleurent pour une fois presque à la surface : vie champêtre, havre de refuge, sorte de fête domestique des moissons, repos, concorde, harmonie, prospérité, paix et l’œuvre accomplie qui en résulte.',
      meaningRev:
        'Le sens demeure inchangé : c’est prospérité, accroissement, félicité, beauté, embellissement.',
      exposition:
        'Aux quatre grands bâtons plantés au premier plan est suspendue une grande guirlande ; deux figures féminines lèvent des bouquets ; à côté d’elles, un pont franchissant des douves conduit à une vieille demeure seigneuriale.',
    },
    'wands-05': {
      meaningUp:
        'Imitation, tel un combat simulé, mais aussi l’âpre compétition et la lutte dans la recherche des richesses et de la fortune. En ce sens, elle touche au combat de la vie. De là vient que certaines attributions en font une lame d’or, de gain, d’opulence.',
      meaningRev: 'Litiges, disputes, ruse, contradiction.',
      exposition:
        'Une troupe de jeunes gens brandissant des bâtons, comme par jeu ou dans une rixe. C’est un simulacre de guerre, auquel correspondent les sens divinatoires.',
    },
    'wands-06': {
      meaningUp:
        'La lame a été conçue de manière à recouvrir plusieurs significations : en surface, c’est un vainqueur triomphant, mais aussi une grande nouvelle, telle qu’en porterait en apparat le courrier du Roi ; c’est l’attente couronnée de son propre désir, la couronne de l’espérance, et ainsi de suite.',
      meaningRev:
        'Appréhension, crainte, comme d’un ennemi victorieux aux portes ; trahison, déloyauté, comme des portes ouvertes à l’ennemi ; également retard indéfini.',
      exposition:
        'Un cavalier couronné de laurier porte un bâton orné d’une couronne de laurier ; des hommes à pied munis de bâtons l’escortent.',
    },
    'wands-07': {
      meaningUp:
        'C’est une lame de vaillance, car, en apparence, six assaillants en attaquent un seul, qui occupe toutefois la position dominante. Sur le plan intellectuel, elle signifie discussion, lutte verbale ; en affaires : négociations, guerre commerciale, troc, concurrence. C’est encore une lame de succès, car le combattant tient la hauteur et ses ennemis risquent de ne pouvoir l’atteindre.',
      meaningRev: 'Perplexité, embarras, anxiété. C’est aussi un avertissement contre l’indécision.',
      exposition:
        'Un jeune homme debout sur une éminence escarpée brandit un bâton ; six autres bâtons se dressent contre lui d’en bas.',
    },
    'wands-08': {
      meaningUp:
        'Activité dans les entreprises, cours de cette activité, rapidité comparable à celle d’un messager exprès ; grande hâte, grande espérance, élan rapide vers une fin qui promet une félicité assurée ; en général, ce qui est en mouvement ; aussi les flèches de l’amour.',
      meaningRev:
        'Flèches de jalousie, discorde intérieure, remords de conscience, querelles ; et disputes domestiques pour les personnes mariées.',
      exposition:
        'La lame figure le mouvement à travers l’immobile — une volée de bâtons traversant une campagne découverte ; mais ils approchent du terme de leur course. Ce qu’ils signifient est tout proche, peut-être déjà sur le seuil.',
    },
    'wands-09': {
      meaningUp:
        'La lame signifie la force dans l’opposition. S’il est attaqué, le sujet soutiendra l’assaut avec hardiesse, et sa carrure montre qu’il peut se révéler un redoutable adversaire. À ce sens principal s’adjoignent tous ses corollaires possibles : retard, suspension, ajournement.',
      meaningRev: 'Obstacles, adversité, calamité.',
      exposition:
        'Le personnage s’appuie sur son bâton avec un regard vigilant, comme s’il attendait un ennemi. Derrière lui se dressent huit autres bâtons, alignés en bon ordre à la manière d’une palissade.',
    },
    'wands-10': {
      meaningUp:
        'Lame aux multiples significations, dont certaines lectures ne sauraient s’accorder. J’écarte celle qui la rattache à l’honneur et à la bonne foi. Le sens principal est tout simplement l’oppression, mais aussi la fortune, le gain, toute sorte de succès, et dès lors le fardeau qu’imposent ces biens mêmes. C’est encore une lame de faux-semblant, de déguisement, de perfidie. Le lieu dont approche le personnage risque de pâtir des verges qu’il transporte. Le succès se trouve annulé si le Neuf d’Épées suit, et s’il s’agit d’un procès, la perte est assurée.',
      meaningRev: 'Contrariétés, difficultés, intrigues et leurs analogues.',
      exposition: 'Un homme accablé sous le poids des dix bâtons qu’il porte.',
    },
    'wands-11': {
      meaningUp:
        'Jeune homme brun, fidèle, amoureux, envoyé, messager. Placé auprès d’un homme, il portera un témoignage favorable à son sujet. Rival dangereux s’il est suivi du Valet de Coupes. Il possède les principales qualités de son enseigne et peut annoncer des nouvelles de famille.',
      meaningRev:
        'Anecdotes, annonces, mauvaises nouvelles. Également indécision et l’instabilité qui l’accompagne.',
      exposition:
        'Dans un décor semblable au précédent, un jeune homme se tient dans l’attitude de la proclamation. Il est inconnu mais fidèle, et ses nouvelles sont étranges.',
    },
    'wands-12': {
      meaningUp:
        'Départ, absence, fuite, émigration. Un jeune homme brun, bienveillant. Changement de résidence.',
      meaningRev: 'Rupture, division, interruption, discorde.',
      exposition:
        'Il est représenté comme en voyage, armé d’un bâton court et, quoique revêtu d’une cotte de mailles, il n’accomplit point une mission guerrière. Il passe devant des tertres ou des pyramides. L’allure du cheval livre la clef du caractère de son cavalier et suggère un tempérament précipité ou ce qui s’y rattache.',
    },
    'wands-13': {
      meaningUp:
        'Femme brune, femme de la campagne, affable, chaste, aimante, honorable. Si la lame voisine désigne un homme, elle lui est favorablement disposée ; si c’est une femme, elle s’intéresse au Consultant. Également amour de l’argent ou certain succès en affaires.',
      meaningRev:
        'Bonne, économe, obligeante, serviable. Signifie aussi — mais dans certaines positions et au voisinage d’autres lames inclinant en ce sens — opposition, jalousie, voire tromperie et infidélité.',
      exposition:
        'Les Bâtons, tout au long de cette enseigne, portent toujours des feuilles, car c’est une enseigne de vie et d’animation. Sur le plan affectif comme ailleurs, la personnalité de la Reine correspond à celle du Roi, mais en plus magnétique.',
    },
    'wands-14': {
      meaningUp:
        'Homme brun, bienveillant, homme de la campagne, généralement marié, honnête et consciencieux. La lame signifie toujours l’honnêteté et peut annoncer la nouvelle d’un héritage inattendu qui doit échoir sous peu.',
      meaningRev: 'Bon mais sévère ; austère, et pourtant tolérant.',
      exposition:
        'La nature physique et affective attribuée à cette lame est brune, ardente, souple, vive, passionnée, noble. Le Roi élève un bâton fleuri et porte, comme ses trois homologues des autres enseignes, ce que l’on appelle une toque de maintien sous sa couronne. Il se rattache à l’emblème du lion, blasonné sur le dossier de son trône.',
    },
    'cups-01': {
      meaningUp:
        'Maison du cœur véritable, joie, contentement, demeure, nourriture, abondance, fertilité ; Table Sainte et félicité qui en procède.',
      meaningRev: 'Maison du cœur faux, mutation, instabilité, bouleversement.',
      exposition:
        'Les eaux s’étendent au-dessous, couvertes de nénuphars ; la main sort du nuage, tenant dans sa paume la coupe d’où s’épanchent quatre flots ; une colombe, portant en son bec une Hostie marquée d’une croix, descend déposer l’Oublie dans la Coupe ; une rosée d’eau tombe de toutes parts. C’est là un pressentiment de ce qui peut se cacher derrière les Arcanes Mineurs.',
    },
    'cups-02': {
      meaningUp:
        'Amour, passion, amitié, affinité, union, concorde, sympathie, relation réciproque des sexes et — suggestion étrangère à tout office divinatoire — ce désir qui n’est pas dans la Nature, mais par lequel la Nature est sanctifiée.',
      meaningRev:
        'Convoitise, cupidité, jalousie, souhait, désir ; mais la lame peut aussi donner, dit W., « ce désir qui n’est pas dans la nature, mais par lequel la nature est sanctifiée ».',
      exposition:
        'Un jeune homme et une jeune fille échangent leur serment, et au-dessus de leurs coupes s’élève le Caducée d’Hermès, entre les grandes ailes duquel apparaît une tête de lion. C’est une variante d’un signe qui se rencontre dans quelques anciens exemplaires de cette lame. De curieuses significations emblématiques y sont attachées, mais elles ne nous concernent point ici.',
    },
    'cups-03': {
      meaningUp:
        'Conclusion de toute affaire dans l’abondance, la perfection et l’allégresse ; issue heureuse, victoire, accomplissement, réconfort, guérison.',
      meaningRev:
        'Expédition, diligence, achèvement, terme. Signifie aussi le versant de l’excès dans la jouissance physique et les plaisirs des sens.',
      exposition:
        'Des jeunes filles dans un jardin lèvent leurs coupes, comme pour porter une santé les unes aux autres.',
    },
    'cups-04': {
      meaningUp:
        'Lassitude, dégoût, aversion, contrariétés imaginaires, comme si le vin de ce monde n’avait engendré que satiété ; un autre vin, tel un don féerique, est maintenant offert au prodigue, mais il n’y voit nulle consolation. C’est aussi une lame de plaisir mêlé.',
      meaningRev: 'Nouveauté, présage, nouvel enseignement, nouvelles relations.',
      exposition:
        'Un jeune homme assis sous un arbre contemple trois coupes posées sur l’herbe devant lui ; un bras sortant d’un nuage lui tend une autre coupe. Son expression n’en trahit pas moins le mécontentement envers ce qui l’entoure.',
    },
    'cups-05': {
      meaningUp:
        'C’est une lame de perte, mais quelque chose demeure : trois coupes ont été ravies, deux restent debout ; c’est une lame d’héritage, de patrimoine, de transmission, mais qui ne répond pas aux espérances ; chez certains interprètes, c’est une lame de mariage, mais non sans amertume ni déception.',
      meaningRev:
        'Nouvelles, alliances, affinité, consanguinité, ascendance, retour, faux projets.',
      exposition:
        'Une figure sombre, enveloppée d’un manteau, regarde de côté trois coupes renversées ; deux autres se dressent derrière elle ; à l’arrière-plan, un pont mène vers un petit donjon ou manoir.',
    },
    'cups-06': {
      meaningUp:
        'Lame du passé et des souvenirs, regard tourné en arrière — par exemple vers l’enfance ; bonheur, jouissance, mais procédant plutôt du passé ; choses évanouies. Une autre lecture renverse ce sens et donne de nouvelles relations, de nouvelles connaissances, un milieu neuf, et alors les enfants s’ébattent dans une enceinte inconnue.',
      meaningRev: 'L’avenir, le renouvellement, ce qui adviendra prochainement.',
      exposition: 'Des enfants dans un vieux jardin, leurs coupes remplies de fleurs.',
    },
    'cups-07': {
      meaningUp:
        'Faveurs féeriques, images de reflet, sentiment, imagination, choses aperçues dans le miroir de la contemplation ; quelque réussite dans ces domaines, mais rien de durable ni de substantiel n’est suggéré.',
      meaningRev: 'Désir, volonté, détermination, projet.',
      exposition:
        'D’étranges calices de vision, mais les figures y appartiennent plus particulièrement à l’esprit fantastique.',
    },
    'cups-08': {
      meaningUp:
        'La lame parle d’elle-même en apparence, mais d’autres lectures lui sont entièrement opposées, annonçant joie, douceur, timidité, honneur, modestie. En pratique, l’on constate le plus souvent qu’elle indique le déclin d’une affaire, ou qu’une chose tenue pour importante est en réalité de faible conséquence — en bien comme en mal.',
      meaningRev: 'Grande joie, bonheur, festin.',
      exposition:
        'Un homme à l’aspect abattu abandonne les coupes de sa félicité, de son entreprise, de son dessein ou de son souci antérieur.',
    },
    'cups-09': {
      meaningUp:
        'Concorde, contentement, bien-être physique ; aussi victoire, succès, avantage ; satisfaction pour le Consultant ou pour la personne au sujet de laquelle se fait la consultation.',
      meaningRev:
        'Vérité, loyauté, liberté ; mais les lectures varient et comprennent erreurs, imperfections, etc.',
      exposition:
        'Un personnage de belle prestance a festoyé tout son saoul, et d’abondantes provisions de vin garnissent le comptoir cintré derrière lui, paraissant indiquer que l’avenir aussi est assuré. Le tableau n’offre que le versant matériel, mais il comporte d’autres aspects.',
    },
    'cups-10': {
      meaningUp:
        'Contentement, repos du cœur tout entier ; perfection de cet état ; aussi perfection de l’amour humain et de l’amitié ; entourée de plusieurs figures, une personne qui prend en charge les intérêts du Consultant ; également la ville, le village ou le pays habité par le Consultant.',
      meaningRev: 'Repos du cœur faux, indignation, violence.',
      exposition:
        'Apparition de Coupes dans un arc-en-ciel ; elles sont contemplées avec émerveillement et extase par un homme et une femme au-dessous, manifestement époux et épouse. Son bras droit l’entoure et son bras gauche se lève vers le ciel ; elle-même élève le bras droit. Les deux enfants qui dansent près d’eux n’ont pas remarqué le prodige, mais sont heureux à leur manière. Au loin s’aperçoit une demeure familiale.',
    },
    'cups-11': {
      meaningUp:
        'Jeune homme blond, porté à rendre service et avec lequel le Consultant entrera en rapport ; jeune homme studieux ; nouvelle, message ; application, réflexion, méditation ; ces mêmes dispositions appliquées aux affaires.',
      meaningRev: 'Goût, inclination, attachement, séduction, tromperie, artifice.',
      exposition:
        'Un page blond, agréable, quelque peu efféminé, à l’air studieux et attentif, contemple un poisson qui surgit d’une coupe pour le regarder. Ce sont les images de l’esprit prenant forme.',
    },
    'cups-12': {
      meaningUp:
        'Arrivée, approche — parfois celle d’un messager ; avances, proposition, maintien, invitation, incitation.',
      meaningRev: 'Ruse, artifice, subtilité, escroquerie, duplicité, fraude.',
      exposition:
        'Gracieux mais point guerrier ; il chevauche paisiblement, coiffé d’un heaume ailé qui renvoie à ces grâces supérieures de l’imagination qui caractérisent parfois cette lame. Lui aussi est un rêveur, mais ce sont les images du côté sensible qui le hantent dans sa vision.',
    },
    'cups-13': {
      meaningUp:
        'Femme bonne et blonde ; femme honnête et dévouée qui rendra service au Consultant ; intelligence aimante et, partant, don de vision ; succès, bonheur, plaisir ; également sagesse, vertu ; épouse parfaite et bonne mère.',
      meaningRev:
        'Les exposés divergent : femme bonne ; autrement, femme distinguée à qui l’on ne saurait se fier ; femme perverse ; vice, déshonneur, dépravation.',
      exposition:
        'Belle, blonde, rêveuse — comme celle qui perçoit des visions dans une coupe. Ce n’est toutefois là qu’un de ses aspects : elle voit, mais elle agit aussi, et son activité nourrit son rêve.',
    },
    'cups-14': {
      meaningUp:
        'Homme blond, homme d’affaires, de loi ou de théologie ; responsable, disposé à obliger le Consultant ; également équité, art et science, y compris ceux qui professent la science, le droit et l’art ; intelligence créatrice.',
      meaningRev:
        'Homme malhonnête et double ; fourberie, exaction, injustice, vice, scandale, pillage, perte considérable.',
      exposition:
        'Il tient un sceptre court dans la main gauche et une grande coupe dans la droite ; son trône est posé sur la mer ; d’un côté vogue un navire et de l’autre bondit un dauphin. Il est sous-entendu que l’enseigne de la Coupe se rapporte naturellement à l’eau, qui apparaît dans toutes les figures de cour.',
    },
    'swords-01': {
      meaningUp:
        'Triomphe, degré excessif en toutes choses, conquête, triomphe de la force. C’est une lame d’une grande puissance, en amour comme en haine. La couronne peut receler une portée bien plus haute que ce qui relève ordinairement de la cartomancie.',
      meaningRev:
        'Les mêmes choses, mais avec des conséquences désastreuses ; un autre exposé mentionne conception, enfantement, accroissement, multiplicité.',
      exposition:
        'Une main sort d’un nuage, empoignant une épée dont la pointe est ceinte d’une couronne.',
    },
    'swords-02': {
      meaningUp:
        'Conformité et l’équilibre qu’elle suggère, courage, amitié, concorde en état de guerre ; une autre lecture donne tendresse, affection, intimité. L’idée d’harmonie et les autres sens favorables doivent être pris avec réserve, car les Épées ne symbolisent généralement point des forces bienfaisantes dans les affaires humaines.',
      meaningRev: 'Imposture, fausseté, duplicité, déloyauté.',
      exposition:
        'Une figure féminine aux yeux bandés maintient en équilibre deux épées sur ses épaules.',
    },
    'swords-03': {
      meaningUp:
        'Éloignement, absence, retard, division, rupture, dispersion, et tout ce que le dessin signifie naturellement, tant il est simple et évident pour appeler une énumération particulière.',
      meaningRev: 'Aliénation mentale, erreur, perte, égarement, désordre, confusion.',
      exposition: 'Trois épées perçant un cœur ; derrière, nuages et pluie.',
    },
    'swords-04': {
      meaningUp:
        'Vigilance, retraite, solitude, repos de l’ermite, exil, tombeau et cercueil. Ce sont ces derniers termes qui ont inspiré le dessin.',
      meaningRev: 'Sage administration, circonspection, économie, avarice, précaution, testament.',
      exposition:
        'Le gisant d’un chevalier dans l’attitude de la prière, étendu de tout son long sur son tombeau.',
    },
    'swords-05': {
      meaningUp:
        'Dégradation, destruction, révocation, infamie, déshonneur, perte, avec leurs variantes et leurs analogues.',
      meaningRev: 'Les mêmes choses ; ensevelissement et obsèques.',
      exposition:
        'Un homme dédaigneux regarde s’éloigner deux figures abattues en retraite. Leurs épées gisent à terre. Il en porte deux autres sur son épaule gauche et tient une troisième épée dans la main droite, pointe tournée vers le sol. Il demeure le maître en possession du champ de bataille.',
    },
    'swords-06': {
      meaningUp: 'Voyage par eau, route, chemin, envoyé, commissionnaire, expédient.',
      meaningRev:
        'Déclaration, aveu, publicité ; selon un exposé, il s’agit d’une déclaration d’amour.',
      exposition:
        'Un passeur conduit des passagers dans sa barque vers l’autre rive. La traversée est paisible et, comme la charge est légère, on observera que la tâche n’excède pas ses forces.',
    },
    'swords-07': {
      meaningUp:
        'Dessein, tentative, souhait, espérance, confiance ; également querelle, projet susceptible d’échouer, contrariété. Le dessin demeure incertain quant à sa portée, car les significations divergent fortement entre elles.',
      meaningRev: 'Bon avis, conseil, instruction, calomnie, bavardage.',
      exposition:
        'Un homme occupé à emporter rapidement cinq épées ; les deux autres épées de la lame restent fichées en terre. Un campement se trouve tout proche.',
    },
    'swords-08': {
      meaningUp:
        'Mauvaises nouvelles, violent chagrin, crise, censure, puissance entravée, conflit, calomnie ; également maladie.',
      meaningRev:
        'Inquiétude, difficulté, opposition, accident, trahison ; ce qui est imprévu ; fatalité.',
      exposition:
        'Une femme ligotée et les yeux bandés, entourée par les épées de la lame. C’est pourtant plutôt une lame de captivité temporaire que d’asservissement irrémédiable.',
    },
    'swords-09': {
      meaningUp: 'Mort, échec, avortement, retard, tromperie, déception, désespoir.',
      meaningRev: 'Emprisonnement, soupçon, doute, crainte légitime, honte.',
      exposition:
        'Une femme assise sur sa couche en proie aux lamentations, les épées suspendues au-dessus d’elle. Elle semble telle celle qui ne connaît aucune douleur pareille à la sienne. C’est une lame d’extrême désolation.',
    },
    'swords-10': {
      meaningUp:
        'Tout ce que le dessin laisse entendre ; également douleur, affliction, larmes, tristesse, désolation. Ce n’est pas spécialement une lame de mort violente.',
      meaningRev:
        'Avantage, profit, succès, faveur, mais rien de tout cela n’est durable ; également pouvoir et autorité.',
      exposition:
        'Une figure étendue face contre terre, transpercée par toutes les épées appartenant à la lame.',
    },
    'swords-11': {
      meaningUp:
        'Autorité, surveillance, service secret, vigilance, espionnage, examen, et les qualités qui s’y rattachent.',
      meaningRev:
        'Le versant plus funeste de ces qualités ; ce qui est imprévu, état d’impréparation ; la maladie est également suggérée.',
      exposition:
        'Une figure souple et vive tient une épée dressée des deux mains tout en marchant d’un pas rapide. Il traverse un terrain accidenté, tandis que les nuages s’amassent furieusement autour de sa route. Alerte et agile, il scrute çà et là, comme si un ennemi attendu pouvait surgir à tout moment.',
    },
    'swords-12': {
      meaningUp:
        'Habileté, bravoure, capacité, défense, adresse, inimitié, colère, guerre, destruction, opposition, résistance, ruine. Il y a donc un sens où cette lame signifie la mort, mais elle ne revêt cette portée qu’à proximité d’autres lames de fatalité.',
      meaningRev: 'Imprudence, incapacité, extravagance.',
      exposition:
        'Il galope à bride abattue, comme s’il dispersait ses ennemis. Dans le dessin, il est véritablement un héros archétypal de la chevalerie romanesque. On dirait presque Galaad, dont l’épée est prompte et sûre parce qu’il a le cœur pur.',
    },
    'swords-13': {
      meaningUp:
        'Veuvage, tristesse et embarras féminins, absence, stérilité, deuil, privation, séparation.',
      meaningRev: 'Malice, bigoterie, artifice, pruderie, malfaisance, tromperie.',
      exposition:
        'Sa main droite lève l’arme à la verticale et la garde repose sur un accoudoir de son trône royal ; la main gauche est étendue, le bras levé ; son visage est sévère mais épuré ; il révèle une longue familiarité avec le chagrin. Elle ne figure point la miséricorde et, malgré son épée, elle n’est guère un symbole de puissance.',
    },
    'swords-14': {
      meaningUp:
        'Tout ce qui découle de l’idée de jugement et de tout ce qui s’y rattache : pouvoir, commandement, autorité, intelligence militante, loi, charges de la couronne, et ainsi de suite.',
      meaningRev: 'Cruauté, perversité, barbarie, perfidie, intention maligne.',
      exposition:
        'Il siège pour rendre la justice, tenant dégainé l’emblème de son enseigne. Il rappelle naturellement le symbole traditionnel de la Justice parmi les Atouts Majeurs et peut représenter cette vertu, mais il incarne bien plutôt le pouvoir de vie et de mort attaché à sa charge.',
    },
    'pentacles-01': {
      meaningUp: 'Contentement parfait, félicité, extase ; aussi prompte intelligence ; or.',
      meaningRev:
        'Le mauvais côté de la richesse, mauvaise intelligence ; aussi grandes richesses. En tout cas, la lame annonce prospérité et conditions matérielles aisées, mais que celles-ci tournent à l’avantage de leur possesseur dépendra de ce que la carte est renversée ou non.',
      exposition: 'Une main — sortant, comme d’ordinaire, d’un nuage — élève un pentacle.',
    },
    'pentacles-02': {
      meaningUp:
        'D’une part, elle est présentée comme une lame de gaieté, de divertissement et de ce qui s’y rapporte, sujet même du dessin ; mais on la lit aussi comme nouvelles et messages par écrit, obstacles, agitation, trouble, embrouillement.',
      meaningRev:
        'Gaieté forcée, plaisir simulé, sens littéral, écriture manuscrite, rédaction, lettres de change.',
      exposition:
        'Un jeune homme, dans l’attitude de la danse, tient un pentacle dans chaque main, reliés par ce cordon sans fin qui ressemble au chiffre 8 renversé.',
    },
    'pentacles-03': {
      meaningUp:
        'Métier, négoce, travail qualifié ; ordinairement considérée toutefois comme une lame de noblesse, d’aristocratie, de renommée, de gloire.',
      meaningRev: 'Médiocrité, dans le travail comme ailleurs, puérilité, petitesse, faiblesse.',
      exposition:
        'Un sculpteur à son ouvrage dans un monastère. Que l’on compare avec le dessin qui illustre le Huit de Pentacles : l’apprenti ou l’amateur de cette lame-là a reçu sa récompense et œuvre désormais pour de bon.',
    },
    'pentacles-04': {
      meaningUp:
        'Sûreté des biens, attachement à ce que l’on possède, don, legs, héritage.',
      meaningRev: 'Suspens, retard, opposition.',
      exposition:
        'Une figure couronnée, portant un pentacle au-dessus de sa couronne, en serre un autre de ses mains et de ses bras ; deux pentacles reposent sous ses pieds. Elle tient ferme ce qu’elle possède.',
    },
    'pentacles-05': {
      meaningUp:
        'La lame présage avant tout des embarras matériels, soit sous la forme illustrée — c’est-à-dire le dénuement —, soit autrement. Pour certains cartomanciens, c’est une lame d’amour et d’amants — épouse, époux, ami, maîtresse ; également concorde, affinités. Ces alternatives ne peuvent être conciliées.',
      meaningRev: 'Désordre, chaos, ruine, discorde, débauche.',
      exposition:
        'Deux mendiants dans une tempête de neige passent devant un vitrail illuminé.',
    },
    'pentacles-06': {
      meaningUp:
        'Présents, dons, gratification ; un autre exposé dit attention, vigilance, voici le temps favorable, prospérité présente, etc.',
      meaningRev: 'Désir, cupidité, envie, jalousie, illusion.',
      exposition:
        'Un personnage sous les traits d’un marchand pèse de la monnaie dans une balance et la distribue aux indigents et aux affligés. C’est un témoignage de sa propre réussite dans la vie autant que de sa bonté de cœur.',
    },
    'pentacles-07': {
      meaningUp:
        'Les sens en sont extrêmement contradictoires : pour l’essentiel, c’est une lame d’argent, d’affaires, de troc ; mais une lecture donne altercations et querelles — et une autre innocence, ingénuité, purgation.',
      meaningRev: 'Motif d’anxiété au sujet d’une somme d’argent que l’on se proposerait de prêter.',
      exposition:
        'Un jeune homme, appuyé sur son bâton, contemple attentivement sept pentacles attachés à un buisson de verdure sur sa droite ; on dirait que ce sont là ses trésors et que son cœur s’y trouve.',
    },
    'pentacles-08': {
      meaningUp:
        'Travail, emploi, commande, artisanat, habileté dans le métier et les affaires, peut-être au stade préparatoire.',
      meaningRev:
        'Ambition vaine, vanité, cupidité, exaction, usure. Peut aussi signifier la possession d’habileté, au sens d’un esprit ingénieux tourné vers la ruse et l’intrigue.',
      exposition: 'Un tailleur de pierre à son ouvrage, qu’il expose à la manière de trophées.',
    },
    'pentacles-09': {
      meaningUp: 'Prudence, sûreté, succès, accomplissement, certitude, discernement.',
      meaningRev: 'Fourberie, tromperie, projet avorté, mauvaise foi.',
      exposition:
        'Une femme, un oiseau posé sur le poing, se tient au milieu d’une grande abondance de vignes dans le jardin d’une demeure seigneuriale. C’est un vaste domaine qui évoque l’abondance en toutes choses. Peut-être est-ce son propre bien, témoignant de son aisance matérielle.',
    },
    'pentacles-10': {
      meaningUp:
        'Gain, richesses ; affaires de famille, archives, lignage, demeure familiale.',
      meaningRev:
        'Hasard, fatalité, perte, vol, jeux de hasard ; parfois don, dot, pension.',
      exposition:
        'Un homme et une femme sous une arche ouvrant l’entrée d’une maison et d’un domaine. Ils sont accompagnés d’un enfant qui regarde curieusement deux chiens s’approchant d’un vieillard assis au premier plan. L’enfant pose la main sur l’un d’eux.',
    },
    'pentacles-11': {
      meaningUp:
        'Application, étude, érudition, réflexion ; une autre lecture indique nouvelles, messages et leur porteur ; également règle, gestion.',
      meaningRev: 'Prodigalité, dissipation, libéralité, luxe ; nouvelles défavorables.',
      exposition:
        'Une figure juvénile contemple attentivement le pentacle qui flotte au-dessus de ses mains levées. Il avance lentement, insensible à ce qui l’entoure.',
    },
    'pentacles-12': {
      meaningUp:
        'Utilité, serviabilité, intérêt, responsabilité, droiture — le tout sur le plan ordinaire et extérieur.',
      meaningRev:
        'Inertie, oisiveté, repos de cette nature, stagnation ; également placidité, découragement, insouciance.',
      exposition:
        'Il monte un cheval lent, endurant et lourd, auquel correspond son propre aspect. Il présente son emblème, mais ne plonge pas son regard en lui.',
    },
    'pentacles-13': {
      meaningUp: 'Opulence, générosité, magnificence, sécurité, liberté.',
      meaningRev: 'Mal, soupçon, incertitude, crainte, méfiance.',
      exposition:
        'Le visage évoque celui d’une femme brune dont les qualités pourraient se résumer dans l’idée de grandeur d’âme ; elle possède aussi un tour d’esprit grave ; elle contemple son symbole et peut y apercevoir des mondes.',
    },
    'pentacles-14': {
      meaningUp:
        'Vaillance, intelligence réalisatrice, aptitude aux affaires et aux travaux intellectuels ordinaires, parfois dons mathématiques et réussites de cet ordre ; succès dans ces voies.',
      meaningRev: 'Vice, faiblesse, laideur, perversité, corruption, péril.',
      exposition:
        'La figure n’appelle pas de description particulière : le visage est plutôt sombre, suggérant aussi le courage, mais d’une tendance quelque peu léthargique. On remarquera la tête de taureau comme symbole récurrent sur le trône. L’emblème de cette enseigne est figuré partout gravé ou blasonné du pentagramme, symbolisant la correspondance des quatre éléments dans la nature humaine et ce par quoi ils peuvent être gouvernés. Dans maints anciens jeux de Tarot, cette enseigne représentait la monnaie courante, l’argent, les deniers. Je n’ai point inventé la substitution des pentacles et je n’ai nul parti particulier à défendre touchant cette alternative. Mais le consensus des sens divinatoires penche pour un tel changement, car ces lames ne traitent précisément pas uniquement de questions d’argent.',
    },
  },
  bookT: {
    // 22 Arcanes Majeurs
    'major-00': {
      title: 'L’Esprit de l’Éther',
      sephirah: 'Sentier 11 · Kether → Chokmah',
    },
    'major-01': {
      title: 'Le Mage de la Puissance',
      sephirah: 'Sentier 12 · Kether → Binah',
    },
    'major-02': {
      title: 'La Prêtresse de l’Étoile d’Argent',
      sephirah: 'Sentier 13 · Kether → Tiphareth',
    },
    'major-03': {
      title: 'La Fille des Puissants',
      sephirah: 'Sentier 14 · Chokmah → Binah',
    },
    'major-04': {
      title: 'Fils du Matin, Chef parmi les Puissants',
      sephirah: 'Sentier 15 · Chokmah → Tiphareth',
    },
    'major-05': {
      title: 'Le Mage de l’Éternel',
      sephirah: 'Sentier 16 · Chokmah → Chesed',
    },
    'major-06': {
      title: 'Les Enfants de la Voix ; l’Oracle des Dieux Puissants',
      sephirah: 'Sentier 17 · Binah → Tiphareth',
    },
    'major-07': {
      title: 'L’Enfant des Puissances des Eaux ; le Seigneur du Triomphe de la Lumière',
      sephirah: 'Sentier 18 · Binah → Geburah',
    },
    'major-08': {
      title: 'La Fille de l’Épée Flamboyante',
      sephirah: 'Sentier 19 · Chesed → Geburah',
    },
    'major-09': {
      title: 'Le Mage de la Voix de Puissance ; le Prophète de l’Éternel',
      sephirah: 'Sentier 20 · Chesed → Tiphareth',
    },
    'major-10': {
      title: 'Le Seigneur des Forces de la Vie',
      sephirah: 'Sentier 21 · Chesed → Netzach',
    },
    'major-11': {
      title: 'La Fille des Seigneurs de la Vérité ; la Souveraine de la Balance',
      sephirah: 'Sentier 22 · Geburah → Tiphareth',
    },
    'major-12': {
      title: 'L’Esprit des Eaux Puissantes',
      sephirah: 'Sentier 23 · Geburah → Hod',
    },
    'major-13': {
      title: 'L’Enfant des Grands Transformateurs ; le Seigneur de la Porte de la Mort',
      sephirah: 'Sentier 24 · Tiphareth → Netzach',
    },
    'major-14': {
      title: 'La Fille des Réconciliateurs ; Celle qui enfante la Vie',
      sephirah: 'Sentier 25 · Tiphareth → Yesod',
    },
    'major-15': {
      title: 'Le Seigneur des Portes de la Matière ; l’Enfant des Forces du Temps',
      sephirah: 'Sentier 26 · Tiphareth → Hod',
    },
    'major-16': {
      title: 'Le Seigneur des Armées des Puissants',
      sephirah: 'Sentier 27 · Netzach → Hod',
    },
    'major-17': {
      title: 'La Fille du Firmament ; Celle qui demeure entre les Eaux',
      sephirah: 'Sentier 28 · Netzach → Yesod',
    },
    'major-18': {
      title: 'Le Souverain du Flux et du Reflux ; l’Enfant des Fils des Puissants',
      sephirah: 'Sentier 29 · Netzach → Malkuth',
    },
    'major-19': {
      title: 'Le Seigneur du Feu du Monde',
      sephirah: 'Sentier 30 · Hod → Yesod',
    },
    'major-20': {
      title: 'L’Esprit du Feu Primordial',
      sephirah: 'Sentier 31 · Hod → Malkuth',
    },
    'major-21': {
      title: 'Le Grand de la Nuit des Temps',
      sephirah: 'Sentier 32 · Yesod → Malkuth',
    },

    // Bâtons (Feu — Atziluth)
    'wands-01': { title: 'La Racine des Puissances du Feu', sephirah: SEPHIROTH_FR[1] },
    'wands-02': { title: 'Seigneur de la Domination', sephirah: SEPHIROTH_FR[2] },
    'wands-03': { title: 'Seigneur de la Force Établie', sephirah: SEPHIROTH_FR[3] },
    'wands-04': { title: 'Seigneur de l’Œuvre Accomplie', sephirah: SEPHIROTH_FR[4] },
    'wands-05': { title: 'Seigneur de la Lutte', sephirah: SEPHIROTH_FR[5] },
    'wands-06': { title: 'Seigneur de la Victoire', sephirah: SEPHIROTH_FR[6] },
    'wands-07': { title: 'Seigneur de la Vaillance', sephirah: SEPHIROTH_FR[7] },
    'wands-08': { title: 'Seigneur de la Rapidité', sephirah: SEPHIROTH_FR[8] },
    'wands-09': { title: 'Seigneur de la Grande Force', sephirah: SEPHIROTH_FR[9] },
    'wands-10': { title: 'Seigneur de l’Oppression', sephirah: SEPHIROTH_FR[10] },
    'wands-11': { title: 'Princesse de la Flamme Resplendissante', sephirah: 'Malkuth d’Atziluth' },
    'wands-12': { title: 'Prince du Chariot de Feu', sephirah: 'Tiphareth d’Atziluth' },
    'wands-13': { title: 'Reine des Trônes de Flamme', sephirah: 'Binah d’Atziluth' },
    'wands-14': { title: 'Seigneur de la Flamme et de la Foudre', sephirah: 'Chokmah d’Atziluth' },

    // Coupes (Eau — Briah)
    'cups-01': { title: 'La Racine des Puissances de l’Eau', sephirah: SEPHIROTH_FR[1] },
    'cups-02': { title: 'Seigneur de l’Amour', sephirah: SEPHIROTH_FR[2] },
    'cups-03': { title: 'Seigneur de l’Abondance', sephirah: SEPHIROTH_FR[3] },
    'cups-04': { title: 'Seigneur du Plaisir Mêlé', sephirah: SEPHIROTH_FR[4] },
    'cups-05': { title: 'Seigneur de la Perte dans le Plaisir', sephirah: SEPHIROTH_FR[5] },
    'cups-06': { title: 'Seigneur du Plaisir', sephirah: SEPHIROTH_FR[6] },
    'cups-07': { title: 'Seigneur du Succès Illusoire', sephirah: SEPHIROTH_FR[7] },
    'cups-08': { title: 'Seigneur du Succès Abandonné', sephirah: SEPHIROTH_FR[8] },
    'cups-09': { title: 'Seigneur du Bonheur Matériel', sephirah: SEPHIROTH_FR[9] },
    'cups-10': { title: 'Seigneur du Succès Parfait', sephirah: SEPHIROTH_FR[10] },
    'cups-11': {
      title: 'Princesse des Eaux ; Lotus du Palais des Flots',
      sephirah: 'Malkuth de Briah',
    },
    'cups-12': { title: 'Prince du Chariot des Eaux', sephirah: 'Tiphareth de Briah' },
    'cups-13': { title: 'Reine des Trônes des Eaux', sephirah: 'Binah de Briah' },
    'cups-14': { title: 'Seigneur des Vagues et des Eaux', sephirah: 'Chokmah de Briah' },

    // Épées (Air — Yetzirah)
    'swords-01': { title: 'La Racine des Puissances de l’Air', sephirah: SEPHIROTH_FR[1] },
    'swords-02': { title: 'Seigneur de la Paix Rétablie', sephirah: SEPHIROTH_FR[2] },
    'swords-03': { title: 'Seigneur du Chagrin', sephirah: SEPHIROTH_FR[3] },
    'swords-04': { title: 'Seigneur du Repos après la Lutte', sephirah: SEPHIROTH_FR[4] },
    'swords-05': { title: 'Seigneur de la Défaite', sephirah: SEPHIROTH_FR[5] },
    'swords-06': { title: 'Seigneur du Succès Mérité', sephirah: SEPHIROTH_FR[6] },
    'swords-07': { title: 'Seigneur de l’Effort Instable', sephirah: SEPHIROTH_FR[7] },
    'swords-08': { title: 'Seigneur de la Force Amoindrie', sephirah: SEPHIROTH_FR[8] },
    'swords-09': { title: 'Seigneur du Désespoir et de la Cruauté', sephirah: SEPHIROTH_FR[9] },
    'swords-10': { title: 'Seigneur de la Ruine', sephirah: SEPHIROTH_FR[10] },
    'swords-11': { title: 'Princesse des Vents Impétueux', sephirah: 'Malkuth de Yetzirah' },
    'swords-12': { title: 'Prince du Chariot des Vents', sephirah: 'Tiphareth de Yetzirah' },
    'swords-13': { title: 'Reine des Trônes de l’Air', sephirah: 'Binah de Yetzirah' },
    'swords-14': { title: 'Seigneur des Vents et des Brises', sephirah: 'Chokmah de Yetzirah' },

    // Pentacles / Deniers (Terre — Assiah)
    'pentacles-01': { title: 'La Racine des Puissances de la Terre', sephirah: SEPHIROTH_FR[1] },
    'pentacles-02': { title: 'Seigneur du Changement Harmonieux', sephirah: SEPHIROTH_FR[2] },
    'pentacles-03': { title: 'Seigneur des Œuvres Matérielles', sephirah: SEPHIROTH_FR[3] },
    'pentacles-04': { title: 'Seigneur du Pouvoir Terrestre', sephirah: SEPHIROTH_FR[4] },
    'pentacles-05': { title: 'Seigneur du Trouble Matériel', sephirah: SEPHIROTH_FR[5] },
    'pentacles-06': { title: 'Seigneur du Succès Matériel', sephirah: SEPHIROTH_FR[6] },
    'pentacles-07': { title: 'Seigneur du Succès Inachevé', sephirah: SEPHIROTH_FR[7] },
    'pentacles-08': { title: 'Seigneur de la Prudence', sephirah: SEPHIROTH_FR[8] },
    'pentacles-09': { title: 'Seigneur du Gain Matériel', sephirah: SEPHIROTH_FR[9] },
    'pentacles-10': { title: 'Seigneur de la Richesse', sephirah: SEPHIROTH_FR[10] },
    'pentacles-11': {
      title: 'Princesse des Collines Résonnantes ; Rose du Palais de la Terre',
      sephirah: 'Malkuth d’Assiah',
    },
    'pentacles-12': { title: 'Prince du Chariot de la Terre', sephirah: 'Tiphareth d’Assiah' },
    'pentacles-13': { title: 'Reine des Trônes de la Terre', sephirah: 'Binah d’Assiah' },
    'pentacles-14': { title: 'Seigneur de la Terre Vaste et Fertile', sephirah: 'Chokmah d’Assiah' },
  },
  solaBusca: {
    minorSubLabel: 'Première tradition d’arcanes mineurs historiés',
    trumps: {
      'major-00': {
        up: 'Liberté inconditionnée, détachement joueur à l’égard des conventions, écoute de la nature et de l’instinct brut.',
        rev: 'Errance sans but, vagabondage irréfléchi, mépris des avertissements manifestes.',
        exp: 'Inscrit « MATO », le Fou de 1491 joue d’un instrument semblable à une cornemuse sous un oiseau en plein vol — emblème de l’esprit errant, affranchi de tout rang civique avant que ne s’ouvre la suite romaine.',
      },
      'major-01': {
        up: 'Habileté stratégique, éloquence, autorité posée au seuil d’une grande entreprise.',
        rev: 'Ruse sans substance, hésitation tactique, dessein divisé.',
        exp: 'Inscrit « PANFILIO » (Marcus Baebius Tamphilus, consul romain), il ouvre la série des atouts numérotés sous les traits d’un homme d’État assuré tenant les instruments d’un commandement discipliné.',
      },
      'major-02': {
        up: 'Garde civique, vigilance calme, réserve avisée avant l’action.',
        rev: 'Décision différée, circonspection tournant à la rigidité.',
        exp: 'Inscrit « POSTVMIO » (Aulus Postumius), il incarne la fermeté militaire et civique romaine alliée à une retenue vigilante.',
      },
      'major-03': {
        up: 'Ingéniosité, résistance sous la pression, ambition mesurée.',
        rev: 'Agitation fébrile, démesure avant que les assises ne soient affermies.',
        exp: 'Inscrit « LENPIO » (Gnaeus Cornelius Lentulus), il représente l’initiative active au sein du cycle politique romain classique du jeu ferrarais de 1491.',
      },
      'major-04': {
        up: 'Commandement durable, réforme des systèmes vieillis, résolution aguerrie.',
        rev: 'Implacabilité, lutte de pouvoir, refus obstiné de céder.',
        exp: 'Inscrit « MARIO » (Caius Marius, sept fois consul romain), il incarne l’autorité martiale aguerrie et la réforme institutionnelle forgées par de longues campagnes.',
      },
      'major-05': {
        up: 'Alliance de principe, dignité dans le commandement, sauvegarde de l’honneur collectif.',
        rev: 'Orgueil, frictions politiques, inflexibilité.',
        exp: 'Inscrit « CATVLO » (Quintus Lutatius Catulus), consul romain et orateur célébré pour sa vertu civique et la mesure de son gouvernement.',
      },
      'major-06': {
        up: 'Navigation hardie, saisie d’un avantage maritime ou hors norme, indépendance.',
        rev: 'Alliances instables, défi sans port d’attache durable.',
        exp: 'Inscrit « SESTO » (Sextus Pompée), il évoque l’audace mobile et la maîtrise des mers changeantes comme des fortunes incertaines.',
      },
      'major-07': {
        up: 'Diplomatie par-delà les frontières, survie par l’alliance avisée, force alchimique du taureau.',
        rev: 'Pris entre des puissances supérieures, autonomie compromise.',
        exp: 'Inscrit « DEO TAVRO » (le roi Déiotaros de Galatie), il conjugue la diplomatie d’un souverain allié de Rome à l’iconographie alchimique du taureau à la Renaissance.',
      },
      'major-08': {
        up: 'Puissance dramatique intense, combustion des formes décadentes, confrontation à l’ego et au spectacle.',
        rev: 'Tyrannie, complaisance envers soi-même, vanité destructrice, témérité.',
        exp: 'Inscrit « NERONE » (l’empereur Néron), figuré parmi les flammes et les insignes impériaux — sévère avertissement de la Renaissance contre la passion débridée, le faste et l’épreuve du feu.',
      },
      'major-09': {
        up: 'Observation aiguë, pistage patient, vision perçante depuis les hauteurs.',
        rev: 'Impatience prédatrice, obsession étroite, distance hautaine.',
        exp: 'Inscrit « FALCO », il associe la nomenclature romaine à l’emblème du faucon : vue perçante, précision et sens discipliné du moment juste.',
      },
      'major-10': {
        up: 'Ascension inattendue, triomphe conquis depuis d’humbles origines, revirement de fortune.',
        rev: 'Brusque revers de fortune, excès de confiance après une élévation rapide.',
        exp: 'Inscrit « VENTVRIO » (Publius Ventidius Bassus, captif devenu général romain triomphateur), il fait écho au motif classique de la Roue de Fortune, entre revers soudain et élévation éclatante.',
      },
      'major-11': {
        up: 'Raison articulée, persuasion morale, défense par la parole de l’équilibre légitime.',
        rev: 'Rhétorique creuse, hésitation à l’heure où s’impose l’action décisive.',
        exp: 'Inscrit « TVLIO » (Marcus Tullius Cicéron / Tullus), il incarne l’éloquence raisonnée, la justice civique et la puissance disciplinée de la parole.',
      },
      'major-12': {
        up: 'Épreuve par la braise, endurance dans l’exil ou la suspension, purification silencieuse.',
        rev: 'Amertume, défaite irrésolue, ressentiment tenace.',
        exp: 'Inscrit « CARBONE » (Gnaeus Papirius Carbo, littéralement « charbon / braise »), il relie les guerres civiles romaines à la nigredo alchimique — l’œuvre au noir et l’épreuve qui précèdent le renouvellement.',
      },
      'major-13': {
        up: 'Intégrité sans compromis, rupture nette avec la corruption, dignité stoïcienne.',
        rev: 'Sévérité inflexible, posture de martyre, refus de toute souplesse.',
        exp: 'Inscrit « CATONE » (Caton le Jeune), figure archétypale du stoïcien qui préféra la rupture totale à la soumission — faisant écho à la finalité purificatrice de l’Arcane XIII.',
      },
      'major-14': {
        up: 'Négociation mesurée, rapprochement de factions rivales, réconciliation pragmatique.',
        rev: 'Double jeu, compromis fragile, confiance rompue.',
        exp: 'Inscrit « BOCHO » (le roi Bocchus Ier de Maurétanie), il reflète la médiation avisée entre puissances concurrentes et le savant tempérament des intérêts.',
      },
      'major-15': {
        up: 'Résolution redoutable, affrontement d’un pouvoir solidement établi, endurance farouche.',
        rev: 'Orgueil rigide, vendettas inextricables, aveuglement devant le renversement des temps.',
        exp: 'Inscrit « METELO » (Metellus Scipion), imposante figure guerrière signifiant la force inflexible et le lourd fardeau des allégeances anciennes.',
      },
      'major-16': {
        up: 'Paix durable après le conflit, trêve consacrée, huile alchimique de guérison.',
        rev: 'Trêve précaire, relâchement prématuré avant que l’orage ne soit dissipé.',
        exp: 'Inscrit « OLIVO » (l’Olivier), il s’écarte de la galerie des généraux romains pour offrir un pur emblème renaissant de paix, d’onction et de restauration.',
      },
      'major-17': {
        up: 'Aspiration, honneur discret, fidélité constante envers un idéal lointain.',
        rev: 'Ambition inaboutie, confiance qui s’érode.',
        exp: 'Inscrit « IPEO » (Hypsaeus), il dépeint une persévérance digne et une foi mesurée sous des cieux changeants.',
      },
      'major-18': {
        up: 'Intrigue souterraine, mobiles voilés, discernement de la vérité derrière les ombres politiques.',
        rev: 'Conspiration démasquée, aveuglement sur soi-même, enlisement dans la rumeur.',
        exp: 'Inscrit « LENTVLO » (Publius Cornelius Lentulus Sura), il évoque la politique clandestine, les ombres nocturnes et l’épreuve du discernement.',
      },
      'major-19': {
        up: 'Devoir limpide, avancée au grand jour, loyauté éprouvée dans l’action.',
        rev: 'Confiance mal placée, marche vers une embuscade évitable.',
        exp: 'Inscrit « SABINO » (Quintus Titurius Sabinus), il figure la droiture militaire et l’impératif d’éprouver tout conseil avant de s’avancer à découvert.',
      },
      'major-20': {
        up: 'Ambition monumentale, édification de grandes œuvres, confrontation aux limites de l’entreprise humaine.',
        rev: 'Hybris démesurée, confusion des langues, grand dessein qui vacille.',
        exp: 'Inscrit « NENBROTO » (Nemrod, légendaire bâtisseur de Babel), figure colossale tendue entre l’ambition, la grandeur architecturale et le jugement divin.',
      },
      'major-21': {
        up: 'Achèvement souverain, empire cosmique, sagesse humiliée puis restituée dans toute sa majesté.',
        rev: 'Attachement à l’empire, stagnation au sommet, oubli de l’humilité.',
        exp: 'Inscrit « NABVCHODENASOR » (Nabuchodonosor II, roi de Babylone), il couronne les atouts du Sola Busca de 1491 comme la souveraineté terrestre suprême, éprouvée puis parachevée.',
      },
    },
    lineage: {
      'swords-03':
        '[Filiation RWS 1907] Le motif du cœur transpercé de cette planche de 1491 fut étudié par Pamela Colman Smith au British Museum en 1907 et directement repris dans le célèbre Trois d’Épées du Rider-Waite-Smith de 1909.',
      'swords-10':
        '[Filiation RWS 1907] La figure du guerrier étendu à terre sur cette planche de 1491 est largement reconnue comme le précurseur visuel direct du Dix d’Épées du Rider-Waite-Smith de 1909.',
      'pentacles-05':
        '[Filiation RWS 1907] Cette scène de 1491 empreinte d’un profond dénuement inspira directement les mendiants dans la neige du Cinq de Pentacles du Rider-Waite-Smith de 1909.',
      'pentacles-07':
        '[Filiation RWS 1907] Cette figure de 1491 contemplant des disques parmi le feuillage inspira directement la composition méditative du Sept de Pentacles du Rider-Waite-Smith de 1909.',
      'wands-02':
        '[Filiation RWS 1907] Le personnage assuré se tenant auprès de deux bâtons inspira la posture contemplative surplombant l’horizon du Deux de Bâtons du Rider-Waite-Smith de 1909.',
      'wands-08':
        '[Filiation RWS 1907] Les bâtons lancés en diagonale sur cette planche se prolongent directement dans le mouvement fulgurant du Huit de Bâtons du Rider-Waite-Smith de 1909.',
      'cups-07':
        '[Filiation RWS 1907] Cette composition de 1491 aux coupes visionnaires préfigure les calices suspendus dans les nuées du Sept de Coupes du Rider-Waite-Smith de 1909.',
      'wands-13':
        '[Filiation RWS 1907] Cette figure ardente assise sur son trône influença directement la Reine de Bâtons dessinée par Pamela Colman Smith pour le Rider-Waite-Smith de 1909.',
    },
    minorBaseExp:
      'Créé à Ferrare vers 1491, le Tarot Sola Busca est le plus ancien jeu conservé qui illustre l’ensemble des cinquante-six arcanes mineurs par de véritables scènes narratives plutôt que par de simples enseignes géométriques, mêlant la vie civique de la Renaissance à l’iconographie hermétique.',
  },
};

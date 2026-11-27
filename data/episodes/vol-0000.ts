import type { Episode } from "@/lib/types";

/**
 * Saison 1 · Épisode 1 — Vol 0000
 * Source : Vol_0000_Dossier.pdf (novembre 2026).
 */
const vol0000: Episode = {
  slug: "vol-0000",
  season: 1,
  number: 1,
  title: "Vol 0000",
  status: "écrit",
  date: "Novembre 2026",
  start: 1,
  // Le bourdonnement de Kairos : présent à bord, il s'arrête net quand le temps repart.
  hum: { acts: ["acte-1", "acte-2", "acte-3"], except: [33, 35] },
  logline:
    "Un ingénieur escorte un prototype capable d'étirer les dernières secondes avant la mort. En plein vol, quelqu'un le déclenche exprès, et deux cents passagers deviennent les cobayes d'une expérience qu'ils n'ont jamais acceptée.",
  summary: [
    "Théo Marsan a conçu Kairos avec deux autres ingénieurs chez Aion Dynamics, un laboratoire de défense installé à Montréal. Face à une mort imminente, le cerveau ralentit le temps pendant une fraction de seconde ; Kairos amplifie ce phénomène pour laisser à un pilote ou à un soldat quelques secondes de plus pour réagir. Pendant les essais, trois volontaires ne se sont jamais réveillés. Théo a demandé l'arrêt du projet. Aion lui a proposé un dernier contrat : escorter le prototype jusqu'à Montréal pour une démonstration privée devant un acheteur. En échange, la direction paiera l'avocat qui l'aidera à revoir sa fille Jade, dix ans.",
    "Vol IC 482, Paris–Montréal. Kairos voyage dans une mallette scellée aux pieds de Théo. À 01:12, une explosion arrache le moteur gauche. Théo se réveille dans un avion figé : les passagers dorment, l'eau d'un verre flotte en l'air, une boule de feu reste immobile sous l'aile. À ses pieds, la mallette bourdonne. Kairos s'est allumé à pleine puissance, et il n'a jamais été conçu pour tenir plus de deux secondes.",
    "Ils sont quatre à être éveillés : Théo ; Hugo, sept ans, vers qui un éclat de métal avance millimètre par millimètre ; Léa Morel, la commandante de relève ; et Marc Delorme, un passager calme qui dit être médecin. Léa comprend vite que ce n'est pas une panne : quelqu'un a posé une charge. Elle soupçonne d'abord l'homme à la mallette lumineuse. Mais le saboteur, c'est Delorme, l'homme de la sécurité d'Aion. Il devait déclencher Kairos pour offrir à l'acheteur une démonstration grandeur nature, puis récupérer le module de mémoire qui enregistre tout.",
    "Seulement, Kairos n'agit que sur ceux qui vont mourir. Les autres dorment. Quand Théo met Hugo à l'abri, l'enfant s'endort au milieu d'une phrase, et la règle devient claire : ceux qui sont éveillés sont ceux qui vont mourir. Delorme est éveillé. Il fait partie des condamnés de sa propre expérience. Il découvre alors qu'on peut changer son destin en mettant quelqu'un d'autre à sa place. Quand il installe un passager endormi contre le trou, l'inconnu ouvre les yeux, terrifié, et Delorme respire mieux.",
    "Il reste quarante et une minutes. Théo doit convaincre Léa, protéger Hugo, arrêter Delorme et décider de ce qu'il fait de Kairos. S'il l'éteint, le temps repart avant que quiconque soit à l'abri. Dix jours après l'atterrissage, Aion lui propose un marché : le module contre le silence, et sa fille à Noël. S'il le donne à la police, Aion tombe, et lui avec.",
  ],
  commonEnding:
    "Dans toutes les fins, la dernière image est la même : quelques mois plus tard, une publicité. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
  sections: [
    {
      title: "Les noms",
      items: [
        {
          term: "Vol 0000",
          text: "Au moment où Kairos s'active, les écrans des sièges remplacent le numéro du vol, IC 482, par 0000. Le temps est remis à zéro, et pendant quarante et une minutes ce vol n'existe plus sur aucun écran. Le numéro réapparaît quand le temps repart.",
        },
        {
          term: "Kairos et Aion Dynamics",
          text: "Les Grecs avaient trois mots pour le temps : Chronos, le temps qui passe ; Kairos, le moment décisif, l'instant où tout se joue ; Aion, le temps sans fin. Le laboratoire se voit comme le maître du temps et a baptisé son produit d'après l'instant où tout bascule.",
        },
        {
          term: "Icaria Airlines",
          text: "Du nom d'Icare, qui a volé trop près du soleil grâce à une invention et qui est tombé.",
        },
      ],
    },
    {
      title: "Le sujet",
      items: [
        {
          text: "Une entreprise teste sa technologie sur des gens qui n'ont rien demandé, puis la leur revend comme une protection. Et le prix qu'on accepte de payer, ou de faire payer aux autres, pour gagner quelques secondes de plus.",
        },
      ],
    },
    {
      title: "Kairos, et la règle du jeu",
      items: [
        {
          text: "Kairos est un boîtier gris de la taille d'un gros livre. Il ne s'active qu'en cas d'événement critique et ralentit le temps autour de lui. Seuls restent conscients ceux dont la mort est imminente. Dès qu'une personne n'est plus en danger, elle s'endort. Si quelqu'un est mis en danger, il ouvre les yeux. Kairos tient quarante et une minutes avant que sa chaleur le coupe. Si on retire son module de mémoire, il s'éteint aussitôt et le temps repart.",
        },
        {
          text: "Au départ, quatre personnes vont mourir, et ce sont les quatre éveillées. Hugo, au 24A, va recevoir l'éclat. Théo, au 23A, et Delorme, au 22A, sont trop près du trou de la paroi. Léa compte rester debout dans le cockpit au moment de la reprise.",
        },
      ],
    },
  ],
  readingNotes: [
    "L'épisode est écrit comme un livre dont vous êtes le héros. Chaque scène porte un numéro. On lit la scène 1, on choisit, et le choix donne le numéro de la scène suivante. Tout ce qui s'est passé avant est déjà dans la scène où l'on arrive. Chaque partie s'ouvre sur une carte qui montre ses scènes et où mène chaque choix. Chaque scène se termine par un encadré pour les dessinateurs.",
    "Dans les dialogues, les indications entre parenthèses sont pour les comédiens. « (off) » signale une pensée de Théo : on l'entend, il ne la prononce pas. Les lignes en italique sans nom de personnage sont des actions.",
  ],
  characters: [
    {
      name: "Théo Marsan",
      age: "38 ans",
      role: "Ingénieur chez Aion, co-concepteur de Kairos. Divorcé, il n'a pas vu sa fille depuis un an.",
      look: "Grand et maigre, le dos un peu rond. Une barbe de quelques jours qui grisonne, des cernes, le teint gris de quelqu'un qui ne dort plus depuis des mois. Pull gris, jean, baskets. Pendant tout le premier acte, un câble d'acier relie sa cheville gauche à la mallette.",
      acting:
        "Il est déjà fatigué au début de l'histoire. Il parle peu. Ses pensées (« off ») sont plus intimes que ses répliques, presque murmurées, et souvent hésitantes : il se trompe, se reprend, n'est pas sûr de ce qu'il a vu. Il se met en colère une ou deux fois dans l'épisode. Avec Hugo, il retrouve une voix de père qu'il n'avait plus utilisée depuis longtemps.",
    },
    {
      name: "Léa Morel",
      age: "41 ans",
      role: "Commandante de relève. Directe, compétente, soupçonneuse.",
      look: "Cheveux châtains courts, pas coiffés. Chemise blanche de pilote à quatre galons, pantalon bleu marine, et en chaussettes : elle n'a pas eu le temps de mettre ses chaussures. Une coupure au front, côté droit, qui ne saigne pas, puisque le sang ne coule plus.",
      acting:
        "Des phrases courtes, des faits, aucune plainte. Elle parle comme dans un cockpit, calmement, même quand c'est grave. Elle a un humour sec, qu'elle n'utilise pas souvent. Dans la dernière minute, quand elle refuse de s'asseoir, on peut entendre pour la première fois qu'elle a peur.",
    },
    {
      name: "Marc Delorme",
      age: "52 ans",
      role: "Responsable de la sécurité chez Aion, se présente comme médecin. Poli, calme, sans états d'âme.",
      look: "La cinquantaine, costume anthracite impeccable, cheveux gris coupés court, une alliance. Des gestes doux et précis. Rien chez lui n'attire l'œil : il a tout d'un vrai médecin, jusqu'à ce qu'on trouve le badge Aion dans sa poche intérieure.",
      acting:
        "Poli, doux, raisonnable. Il ne hausse jamais le ton et reste le plus calme de tous, même quand il ment. Il ne faut pas le jouer comme un méchant. Il parle des passagers un peu comme d'un problème d'organisation. Quand il commence à avoir peur, sa voix change très peu, c'est surtout sa respiration qui s'accélère.",
    },
    {
      name: "Hugo",
      age: "7 ans",
      role: "Assis au 24A à côté de sa mère endormie. Son chien s'appelle Biscotte.",
      look: "Cheveux bouclés, un anorak rouge par-dessus son pyjama bleu à fusées, deux chaussettes qui ne vont pas ensemble. Sa mère dort à côté, au 24B, en pull beige, le masque de sommeil remonté sur le front.",
      acting:
        "Il parle vite quand il a peur, il saute d'un sujet à l'autre, il pose des questions concrètes sur sa mère, sur le bruit, sur son chien. Éviter le ton trop sage des enfants de doublage. Quand il se réveille contre le trou, il ne pleure pas, il dit qu'il a froid, d'une toute petite voix.",
    },
    {
      name: "Irène Vasseur",
      role: "Directrice des programmes d'Aion Dynamics.",
      look: "La cinquantaine, un long manteau, un parapluie. Elle ne s'agite jamais.",
      acting:
        "Chaleureuse, posée, polie. Elle parle à Théo comme une responsable des ressources humaines qui annonce une mauvaise nouvelle, et à aucun moment sa voix n'a l'air menaçante.",
    },
    {
      name: "Jade",
      age: "10 ans",
      role: "La fille de Théo, à Montréal.",
      look: "Cheveux longs, un appareil dentaire.",
      acting:
        "On ne l'entend que deux ou trois fois. Une voix de dix ans qui fait semblant que ça ne lui fait rien. Son « Salut » à la fin du message vocal, au début de l'épisode, doit revenir en tête du spectateur à chaque fin.",
    },
    {
      name: "Le vieil homme du 22A",
      age: "76 ans",
      role: "Passager endormi, utilisé comme remplaçant par Delorme.",
      look: "Pull jacquard, lunettes remontées sur le front. Il ne dit pas un mot, tout passe par son regard.",
    },
  ],
  actingIntro:
    "Tout l'épisode se passe dans un avion où le temps s'est presque arrêté, au milieu de deux cents personnes endormies. Les voix sont proches, souvent basses, comme dans une chambre où quelqu'un dort. On crie peu, et jamais longtemps.",
  visualNotes: [
    {
      title: "Kairos et la mallette",
      items: [
        { text: "Une mallette grise et rigide, au logo d'Aion Dynamics, fermée par un code à quatre chiffres. À l'intérieur, calé dans la mousse, Kairos : un boîtier gris mat aux coins arrondis, un anneau bleu qui pulse lentement, un petit écran, et sur le côté une cartouche noire, le module de mémoire. Dès qu'il est à l'image, la poussière autour de lui frémit en petites ondes." },
        { text: "Côté son, un bourdonnement très bas, deux notes presque pareilles qui sonnent faux. On l'entend dans toutes les scènes à bord, et il s'arrête net quand le temps repart." },
      ],
    },
    {
      title: "L'avion",
      items: [
        { text: "Un long-courrier d'Icaria Airlines, une compagnie inventée, sans vrai logo. En éco, les sièges sont en 3-3-3. Côté hublot gauche, au niveau du moteur 1 : Delorme au 22A, Théo au 23A, Hugo au 24A et sa mère au 24B. Le trou dans la paroi est entre les rangées 22 et 24." },
        { text: "La rangée 41 est la dernière, contre l'office. À l'avant, un petit escalier monte au repos de l'équipage, et une trappe dans le sol descend à la soute." },
      ],
    },
    {
      title: "Le temps ralenti",
      items: [
        { text: "Tout est figé sauf ceux qui sont éveillés : les gouttes, la poussière et la fumée restent en l'air, et le feu du moteur ressemble à du verre orange. L'éclat qui vise Hugo avance à peine. On le dessine un peu plus près à chaque retour au 24A." },
        { text: "Quand quelqu'un s'endort, il part d'un coup, en plein geste, en trois images : les yeux ouverts, les paupières qui tombent, la tête qui bascule. Quand on met quelqu'un en danger, il se réveille sans pouvoir bouger : seuls ses yeux s'ouvrent." },
      ],
    },
    {
      title: "Les couleurs",
      items: [
        { text: "Bleu-violet dans la cabine, la lumière de nuit d'un avion. Orange près du trou, à cause du feu. Vert et ambre dans le cockpit. Le bleu de Kairos partout où se trouve la mallette. Après l'atterrissage, une lumière naturelle et grise. Seule la publicité de la fin est chaude et gaie." },
      ],
    },
  ],
  acts: [
    { id: "acte-1", label: "Premier acte", title: "Le réveil" },
    { id: "acte-2", label: "Deuxième acte", title: "Le quatrième" },
    { id: "acte-3", label: "Troisième acte", title: "La reprise" },
    { id: "epilogue", label: "Épilogue", title: "Dix jours plus tard" },
    { id: "fins", label: "Les fins", title: "Les fins" },
  ],
  scenes: [
    // ───────────────────────── PREMIER ACTE ─────────────────────────
    {
      id: 1,
      title: "Le réveil",
      act: "acte-1",
      body: [
        "Vol IC 482, Paris–Montréal. Un peu après une heure du matin.",
        "Théo dormait la tête contre le hublot du 23A. À ses pieds, attachée à sa cheville par un câble d'acier, une mallette grise scellée aux armes d'Aion Dynamics. Il ne l'a pas quittée des yeux depuis Roissy. Il a fini par s'endormir quand même.",
        "Ce qui le réveille, c'est le silence. Plus de moteurs, plus de ventilation. Sur l'écran du dossier devant lui, à la place du numéro du vol, il y a écrit 0000. Deux cents passagers dorment dans des positions qu'on ne tient pas plus d'une seconde. Au-dessus de l'allée, l'eau d'un verre renversé fait un arc dans le vide et ne retombe pas. Au fond de l'oreille, un bourdonnement très bas : deux notes presque pareilles, qui sonnent faux ensemble.",
        "Ce bourdonnement, Théo le connaît. Il vient de la mallette. Une lumière bleue filtre par la fermeture.",
      ],
      script: [
        { c: "Jade", d: "message vocal, que Théo a réécouté trois fois avant de s'endormir", t: "Papa, c'est Jade. Maman dit que tu viens samedi. … T'es pas obligé, hein, si t'as du travail. Comme d'habitude. Bon. Salut." },
        { a: "Le silence de la cabine figée. Le bourdonnement." },
        { c: "Théo", d: "off", t: "Non. Attends. Je rêve, là. Je dois rêver." },
        { c: "Hugo", d: "tout bas, accroché à sa manche", t: "Monsieur. Ma mère, elle dort pas comme d'habitude." },
        { c: "Théo", d: "la voix pâteuse", t: "Comment ça ?" },
        { c: "Hugo", t: "Je sais pas. Elle dort pas pareil." },
      ],
      drawing: {
        decor: "La cabine éco, côté gauche, rangées 22 à 25, sièges en 3-3-3. Théo au 23A, contre le hublot, la mallette à ses pieds et le câble jusqu'à sa cheville.",
        personnages: "Théo qui se réveille, Hugo debout entre les sièges derrière lui, tous les autres figés en plein mouvement. Au 22A, juste devant Théo, un homme en costume sombre, vu de dos : il ne bouge pas, mais il ne dort pas non plus. On n'en montre pas plus.",
        lumiere: "La lumière de nuit, bleu-violet. La lueur bleue de la mallette éclaire le bas des sièges.",
        plans: [
          "Gros plan sur les yeux de Théo qui s'ouvrent.",
          "Le câble qui va de sa cheville à la mallette, et le bleu qui passe par la fermeture.",
          "Plan large sur la cabine immobile, avec l'arc d'eau suspendu au premier plan.",
          "Contrechamp : Hugo, très sérieux, entre deux sièges.",
        ],
      },
      choices: [
        { label: "Ouvrir la mallette", to: 2 },
        { label: "Te retourner vers l'enfant", to: 3 },
      ],
    },
    {
      id: 2,
      title: "Kairos",
      act: "acte-1",
      body: [
        "Les doigts de Théo tremblent sur le code. La mallette s'ouvre. Kairos est là, dans sa mousse grise : un boîtier de la taille d'un gros livre, un anneau de lumière bleue qui pulse sur le dessus, un petit écran.",
        "Il l'a dessiné, celui-là. Il a écrit la moitié du code qui tourne dedans. Il sait ce que veulent dire les lignes qui défilent.",
        "« ACTIVATION AUTOMATIQUE. ÉVÉNEMENT CRITIQUE DÉTECTÉ À 01:12:04. »",
        "« SUJETS CONSCIENTS : 4. »",
        "« AUTONOMIE THERMIQUE : 41 MIN. »",
        "Kairos n'a jamais été prévu pour tenir plus de deux secondes. Quatre personnes sont éveillées dans cet avion. Théo en est une.",
      ],
      script: [
        { c: "Théo", d: "off, en lisant", t: "Activation automatique. Tout seul ? Il peut pas faire ça tout seul. Si ? C'est moi qui ai écrit cette partie. Je crois." },
        { c: "Théo", d: "off", t: "Quatre conscients. Au labo, ils étaient trois, et ils… Non. Pense pas à ça. Pas maintenant." },
        { c: "Théo", d: "à voix basse, à la machine", t: "Deux secondes. Tu devais tenir deux secondes." },
        { a: "Sur l'écran, 41 devient 40." },
      ],
      drawing: {
        decor: "Le 23A, la mallette ouverte sur les genoux de Théo.",
        personnages: "Théo, seul, penché sur l'appareil.",
        lumiere: "Le bleu de Kairos éclaire son visage par en dessous. C'est la scène la plus bleue de l'épisode.",
        plans: [
          "La mallette qui s'ouvre sur la mousse grise et le boîtier.",
          "Les trois lignes de l'écran, l'une après l'autre.",
          "Gros plan sur Théo quand il lit « 4 ».",
          "Autour de Kairos, la poussière frémit en petites ondes. On retrouve ce détail à chaque fois qu'il est à l'image.",
        ],
      },
      choices: [
        { label: "Aller voir l'enfant", to: 3 },
        { label: "Chercher les trois autres", to: 4 },
      ],
    },
    {
      id: 3,
      title: "Le 24A",
      act: "acte-1",
      body: [
        "Hugo a sept ans, un pyjama à fusées sous son anorak rouge. Sa mère dort au 24B, la tête sur son épaule, un masque de sommeil remonté sur le front.",
        "À hauteur du hublot, la paroi est percée. Un éclat de métal gros comme une main est entré dans la cabine et s'est arrêté à trente centimètres de la tempe de l'enfant. Il fait un froid de congélateur.",
        "Théo regarde l'éclat. Puis il le voit bouger. Un millimètre.",
      ],
      script: [
        { c: "Hugo", t: "C'est quoi, ça ?" },
        { c: "Théo", t: "Un bout d'avion. Bouge pas, d'accord ?" },
        { c: "Hugo", t: "Il bouge, lui." },
        { c: "Théo", d: "un temps", t: "Je sais." },
        { c: "Hugo", t: "Maman, elle a peur de l'avion. Elle a pris un cachet. C'est pour ça qu'elle dort pas pareil ?" },
        { c: "Théo", t: "Oui. C'est sûrement pour ça." },
      ],
      drawing: {
        decor: "Rangée 24, côté hublot. Un trou gros comme un poing dans la paroi, le panneau retroussé vers l'intérieur.",
        personnages: "Hugo au 24A, sa mère endormie au 24B, Théo penché par-dessus le dossier. Au 22A, l'homme en costume, toujours de dos, toujours immobile.",
        lumiere: "Un filet orange entre par le trou, le feu du moteur dehors. Des cristaux de givre flottent autour.",
        plans: [
          "Plan serré sur l'éclat en l'air, avec la tempe d'Hugo nette juste derrière. On voit tout de suite qu'il est tout près.",
          "Théo, une joue dans l'orange, l'autre dans le bleu.",
          "Très gros plan sur l'éclat devant un repère fixe, le bord d'une étiquette, pour qu'on voie qu'il a avancé d'une image à l'autre.",
        ],
      },
      choices: [
        { label: "Prendre Hugo dans tes bras et l'emmener à l'arrière", to: 5 },
        { label: "Essayer d'arracher l'éclat", to: 6 },
      ],
    },
    {
      id: 4,
      title: "Le 22A",
      act: "acte-1",
      body: [
        "Théo se lève. Il n'a pas besoin d'aller loin. Au 22A, juste devant lui, un homme en costume sombre est assis, les yeux ouverts, les mains à plat sur les accoudoirs. Il ne dort pas. Il attendait.",
        "Il regarde la mallette avant de regarder Théo.",
      ],
      script: [
        { c: "Delorme", d: "sans se retourner", t: "Vous aussi." },
        { c: "Théo", t: "Pardon ?" },
        { c: "Delorme", t: "Vous aussi, vous êtes réveillé. On n'est pas nombreux." },
        { a: "Il se retourne. Son regard descend sur la mallette avant de remonter vers Théo." },
        { c: "Delorme", t: "Marc Delorme. Je suis médecin. Il y a un enfant derrière vous qui a besoin de quelqu'un. Allez-y." },
        { c: "Delorme", d: "aimable", t: "Laissez-moi la valise, vous irez plus vite. Le câble se défait par en dessous, je vais vous montrer." },
        { c: "Théo", d: "off", t: "Comment il sait, pour le câble ? Il a dû le voir à l'embarquement. Peut-être. Les médecins, ça remarque des trucs." },
      ],
      drawing: {
        decor: "Rangée 22, côté hublot.",
        personnages: "Delorme : la cinquantaine, costume anthracite impeccable, cheveux gris courts, une alliance. Le seul éveillé que rien n'a l'air de surprendre.",
        lumiere: "Bleu de nuit. Son visage reste dans l'ombre, sauf quand Théo approche et que la mallette y met un reflet bleu.",
        plans: [
          "Vu par Théo qui se penche : Delorme est déjà tourné vers lui.",
          "Gros plan sur son regard qui descend vers la mallette.",
          "Sa main tendue.",
        ],
      },
      choices: [
        { label: "Lui confier la mallette et courir vers l'enfant", to: 7 },
        { label: "Garder la mallette et aller vers l'enfant", to: 3 },
      ],
    },
    {
      id: 5,
      title: "Rangée 41",
      act: "acte-1",
      body: [
        "Hugo ne pèse presque rien. Il parle tout le long de l'allée, vite, comme les enfants qui ont peur : son chien s'appelle Biscotte, il est chez sa grand-mère à Laval, il mange les chaussettes.",
        "Rangée 41, tout au fond, Théo le pose sur un siège vide. Au milieu d'une phrase, Hugo s'arrête. Sa tête bascule. Il dort, comme les autres.",
        "Derrière Théo, une femme en chemise de pilote a tout vu. Elle a une coupure au front. Ses yeux vont de l'enfant endormi à la mallette qui bourdonne au bout du câble.",
      ],
      script: [
        { c: "Hugo", d: "en marchant, très vite", t: "Mon chien, il s'appelle Biscotte. Il est chez ma mamie à Laval. Il mange les chaussettes, mais que celles de gauche, c'est bizarre, hein ? Mamie dit que c'est parce que…" },
        { a: "Il s'endort au milieu du mot." },
        { c: "Théo", d: "dans un souffle", t: "Hugo ?" },
        { c: "Léa", d: "derrière lui", t: "Ne le secouez pas." },
        { c: "Léa", t: "Léa Morel, commandante de relève. Un morceau du moteur vient de traverser mon oreiller, alors je vais faire court. Qu'est-ce que vous lui avez fait ?" },
        { c: "Théo", t: "Je l'ai éloigné du hublot. C'est tout." },
        { c: "Léa", t: "Il s'est éteint comme une lampe. Et votre valise chante." },
        { a: "Elle désigne la mallette, la lumière bleue, le bourdonnement." },
        { c: "Léa", t: "C'est quoi ?" },
      ],
      drawing: {
        decor: "L'allée vue en enfilade, jusqu'à la rangée 41, contre l'office arrière, rideau entrouvert.",
        personnages: "Théo qui porte Hugo et traîne la mallette au bout du câble. Hugo qui s'endort au 41A. Léa debout dans l'allée : la quarantaine, cheveux châtains courts en bataille, chemise blanche à quatre galons, pantalon bleu marine, en chaussettes, une coupure au front.",
        lumiere: "Bleu de nuit, et au fond la lumière plus chaude de l'office.",
        plans: [
          "Travelling sur Théo et Hugo entre les dormeurs.",
          "Hugo qui s'endort, en trois images, toujours les mêmes : les yeux ouverts, les paupières qui tombent, la tête qui bascule. D'un coup.",
          "Contrechamp sur Léa, immobile.",
        ],
      },
      choices: [
        { label: "Lui dire la vérité sur Kairos", to: 8 },
        { label: "« Du matériel médical. »", to: 9 },
      ],
    },
    {
      id: 6,
      title: "L'éclat",
      act: "acte-1",
      body: [
        "Théo attrape l'éclat à deux mains et tire. Autant tirer sur un mur. Le métal est si froid que ses paumes collent dessus. Hugo se met à pleurer.",
        "Quelqu'un arrive en courant depuis l'avant. Une femme en chemise de pilote, une coupure au front. Elle juge la situation en une seconde.",
      ],
      script: [
        { c: "Léa", t: "Lâchez ça. Vous allez y laisser la peau des mains." },
        { c: "Théo", t: "Il avance. Il va le toucher." },
        { c: "Léa", t: "Alors on ne déplace pas le métal, on déplace le gamin. Prenez-le sous les genoux." },
        { c: "Hugo", d: "en pleurant", t: "Et maman ?" },
        { c: "Léa", d: "plus doux", t: "Ta maman dort. Elle va bien. Toi, tu viens avec nous." },
        { a: "Rangée 41, Hugo s'endort au milieu d'un sanglot." },
        { c: "Léa", d: "regardant l'enfant, puis Théo", t: "Léa Morel, commandante de relève. Il vient de s'endormir comme on éteint une lampe. Et votre valise bourdonne. Vous avez quelque chose à me dire ?" },
      ],
      drawing: {
        decor: "Rangée 24.",
        personnages: "Théo arc-bouté sur l'éclat, Hugo qui pleure, Léa qui arrive en chaussettes.",
        lumiere: "L'orange du trou sur les mains de Théo.",
        plans: [
          "Théo qui force de tout son poids.",
          "Ses paumes collées au métal givré.",
          "Léa qui arrive de face, dans l'allée.",
        ],
      },
      choices: [
        { label: "Lui dire la vérité sur Kairos", to: 8 },
        { label: "« Du matériel médical. »", to: 9 },
      ],
    },
    {
      id: 7,
      title: "La mallette",
      act: "acte-1",
      body: [
        "Théo défait le câble et laisse la mallette à Delorme. Il porte Hugo jusqu'à la rangée 41. L'enfant s'endort au milieu d'une phrase sur son chien.",
        "Quand Théo revient au 22A, le siège est vide. Delorme n'est plus là. La mallette non plus.",
      ],
      script: [
        { c: "Théo", d: "à mi-voix", t: "Delorme ?" },
        { a: "Rien. Le gobelet suspendu à côté du siège vide." },
        { c: "Théo", d: "off", t: "Il savait comment défaire le câble. Ou alors c'est moi qui l'ai mal fermé. J'étais crevé, à Roissy. Je sais plus." },
      ],
      drawing: {
        decor: "La rangée 41, puis le 22A.",
        personnages: "Hugo endormi, puis le 22A vide.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Hugo qui s'endort.",
          "Le 22A vide, ceinture défaite, un gobelet qui flotte à côté. Plan fixe.",
          "Gros plan sur Théo.",
        ],
      },
      choices: [
        { label: "Chercher Delorme toi-même", to: 10 },
        { label: "Monter chercher l'équipage", to: 11 },
      ],
    },

    // ───────────────────────── DEUXIÈME ACTE ─────────────────────────
    {
      id: 8,
      title: "Ce que c'est",
      act: "acte-2",
      body: [
        "Théo raconte. Aion Dynamics, le laboratoire de Montréal. Kairos, qui étire les dernières secondes avant la mort pour laisser le temps de réagir. Les trois volontaires qui ne se sont pas réveillés. La démonstration privée prévue à Montréal. L'avocat qu'on lui a promis pour qu'il revoie sa fille.",
        "Léa écoute sans l'interrompre. Puis elle se tourne vers l'enfant endormi.",
      ],
      script: [
        { c: "Théo", t: "Ça s'appelle Kairos. Quand on va mourir, le cerveau ralentit le temps. Une seconde, deux. Kairos étire ça. Pour qu'un pilote qui s'écrase ait le temps de s'éjecter." },
        { c: "Léa", t: "Et ça marche ?" },
        { c: "Théo", d: "un temps", t: "On l'a essayé sur trois volontaires. Aucun ne s'est réveillé." },
        { c: "Léa", t: "Et vous l'avez mis dans un avion de ligne." },
        { c: "Théo", t: "Je l'ai conçu. Ce n'est pas moi qui ai décidé de le faire voyager. On m'a payé pour le transporter." },
        { c: "Léa", t: "Payé combien ?" },
        { c: "Théo", t: "Un avocat. Pour revoir ma fille." },
        { a: "Un silence. Léa regarde Hugo." },
        { c: "Léa", t: "Il dort parce qu'il n'est plus en danger. C'est ça ?" },
        { c: "Théo", t: "Oui. Ceux qui sont réveillés vont mourir." },
        { c: "Léa", t: "Donc vous. Moi." },
        { c: "Théo", t: "Et un quatrième. L'écran dit quatre." },
        { c: "Léa", t: "Avec le petit, ça faisait trois. Qui est le quatrième ?" },
      ],
      drawing: {
        decor: "Rangée 41.",
        personnages: "Théo et Léa de chaque côté de l'allée, Hugo endormi entre eux.",
        lumiere: "Bleu de nuit, et la lumière chaude de l'office au fond.",
        plans: [
          "Plan large sur les trois.",
          "Plan serré sur Léa quand elle comprend.",
          "Sur « Et qui ? », on remonte l'allée vers l'avant jusqu'au 22A : la silhouette, ou le siège vide.",
        ],
      },
      choices: [
        { label: "Monter au cockpit voir ce qui a touché le moteur", to: 12 },
        { label: "Chercher le quatrième", to: 13 },
      ],
    },
    {
      id: 9,
      title: "Matériel médical",
      act: "acte-2",
      body: ["Léa ne le croit pas une seconde."],
      script: [
        { c: "Léa", t: "Médical." },
        { c: "Théo", t: "Médical." },
        { c: "Léa", t: "Une mallette scellée, attachée à votre cheville, qui se met à bourdonner à la seconde où mon moteur explose. Vous voyez où je veux en venir." },
        { c: "Théo", t: "Ce n'est pas ce que vous croyez." },
        { c: "Léa", t: "Je ne crois rien, monsieur. Je constate. Donnez-moi ça, et restez avec le gamin." },
      ],
      drawing: {
        decor: "Rangée 41.",
        personnages: "Léa face à Théo, la main tendue vers le câble.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Champ-contrechamp serré.",
          "La main de Léa qui attrape le câble.",
        ],
      },
      choices: [
        { label: "La laisser prendre la mallette", to: 14 },
        { label: "Refuser", to: 15 },
      ],
    },
    {
      id: 10,
      title: "L'office arrière",
      act: "acte-2",
      body: [
        "Théo trouve Delorme dans l'office arrière, rideau tiré. La mallette est ouverte sur le plan de travail. Delorme a les doigts sur le module de mémoire de Kairos, la petite cartouche noire qui enregistre tout.",
        "Sur l'écran : « RETRAIT DU MODULE : ARRÊT IMMÉDIAT. »",
        "Si le module sort, Kairos s'éteint, et le temps repart d'un coup. Hugo est à l'abri. Mais personne d'autre ne l'est.",
      ],
      script: [
        { c: "Delorme", d: "sans se retourner", t: "Du beau travail. Un module soudé, une alarme si on force. C'était votre idée ?" },
        { c: "Théo", t: "Lâchez ça." },
        { c: "Delorme", t: "Si je tire, il s'éteint. Vous savez ce qui arrive s'il s'éteint maintenant." },
        { c: "Théo", t: "Tous ceux qui sont réveillés meurent." },
        { c: "Delorme", t: "Vous voyez. On se comprend." },
      ],
      drawing: {
        decor: "L'office arrière : chariots, rangements en métal, plan de travail en inox.",
        personnages: "Delorme de dos, penché sur la mallette ouverte. Théo à l'entrée.",
        lumiere: "La lumière chaude de l'office, et le bleu de Kairos sur les mains de Delorme.",
        plans: [
          "Théo qui écarte le rideau.",
          "Les doigts de Delorme sur la cartouche noire.",
          "L'écran : « RETRAIT DU MODULE : ARRÊT IMMÉDIAT ».",
        ],
      },
      choices: [
        { label: "Te jeter sur lui", to: 16 },
        { label: "Lui parler", to: 17 },
      ],
    },
    {
      id: 11,
      title: "Léa",
      act: "acte-2",
      body: [
        "Au pied de l'escalier de l'équipage, une femme en chemise de pilote se tient au mur, une coupure au front. Léa Morel, commandante de relève. Un morceau de moteur a traversé sa couchette.",
        "Théo lui dit qu'un homme lui a pris une mallette. Elle attend la suite.",
      ],
      script: [
        { c: "Théo", t: "On m'a pris une mallette." },
        { c: "Léa", t: "Une mallette." },
        { c: "Théo", t: "Un homme en costume, au 22A. Il dit qu'il est médecin." },
        { c: "Léa", t: "Monsieur, j'ai un trou de la taille d'un poing dans mon fuselage et un moteur qui n'existe plus. Et vous me parlez de bagages." },
        { c: "Théo", t: "Ce n'est pas un bagage." },
      ],
      drawing: {
        decor: "L'avant de la cabine : la porte avant gauche, l'office avant, le petit escalier qui monte au repos de l'équipage.",
        personnages: "Léa, une main contre le mur, et Théo en face.",
        lumiere: "Une lumière blanche, plus crue qu'à l'arrière.",
        plans: [
          "Plan large quand ils se retrouvent.",
          "Champ-contrechamp serré.",
        ],
      },
      choices: [
        { label: "Tout lui dire sur Kairos", to: 18 },
        { label: "« C'est important, c'est tout. »", to: 19 },
      ],
    },
    {
      id: 12,
      title: "La caméra",
      act: "acte-2",
      body: [
        "Dans le cockpit, les deux pilotes dorment, le menton sur la poitrine. Léa affiche la caméra extérieure. Le moteur 1 n'a pas éclaté de l'intérieur. Il a été soufflé depuis le mât qui le tient à l'aile. Les tôles sont ouvertes vers l'extérieur, noircies.",
      ],
      script: [
        { c: "Léa", d: "penchée sur l'écran, très calme", t: "Regardez les tôles. Elles sont ouvertes vers l'extérieur. Un moteur qui casse, ça part en arrière, ça arrache. Là, ça a été poussé." },
        { c: "Théo", t: "Poussé par quoi ?" },
        { c: "Léa", t: "Une charge. Petite. Bien placée. Quelqu'un savait exactement où la mettre." },
        { c: "Théo", d: "off", t: "Kairos se déclenche tout seul sur un accident grave. Donc si quelqu'un voulait le voir marcher en vrai… Non. Deux cents personnes. Personne ferait ça. Si ?" },
        { a: "On frappe doucement à la porte du cockpit." },
        { c: "Delorme", d: "derrière la porte, aimable", t: "Madame la commandante ? Marc Delorme, je suis médecin. J'ai vu votre coupure tout à l'heure. Je peux aider ?" },
      ],
      drawing: {
        decor: "Le cockpit : deux sièges pilotes, deux strapontins derrière, les écrans.",
        personnages: "Les pilotes endormis, Léa penchée sur un écran, Théo derrière elle, Delorme dans l'encadrement de la porte.",
        lumiere: "Le vert et l'ambre des écrans, les voyants rouges « FIRE » figés.",
        plans: [
          "L'image de la caméra : le mât éventré, les tôles ouvertes vers l'extérieur.",
          "Léa qui comprend.",
          "Théo qui comprend autre chose.",
          "Delorme à la porte, souriant, poli.",
        ],
      },
      choices: [
        { label: "« Vous êtes d'Aion. »", to: 20 },
        { label: "Faire semblant de le croire", to: 21 },
      ],
    },
    {
      id: 13,
      title: "Le quatrième",
      act: "acte-2",
      body: [
        "Ils remontent l'allée. Au 22A, l'homme en costume n'est plus assis. Il est debout dans l'allée, un vieil homme endormi dans les bras, et il est en train de l'installer à sa place, contre le hublot, à côté du trou.",
        "Le vieil homme ouvre les yeux. Il ne peut pas bouger. Il regarde le trou dans la paroi et il comprend.",
        "Delorme se redresse, soulagé, comme quelqu'un qui vient de reprendre son souffle.",
      ],
      script: [
        { c: "Léa", d: "à voix basse", t: "Qu'est-ce qu'il fait ?" },
        { c: "Théo", t: "Il le met à sa place." },
        { a: "Le vieil homme ouvre les yeux. Il regarde le trou dans la paroi." },
        { c: "Delorme", d: "se retournant, sans gêne", t: "Ah. Il avait froid côté couloir. Je l'installe." },
        { c: "Léa", t: "Au bord d'un trou dans la carlingue ?" },
        { c: "Delorme", t: "Je suis médecin, madame. Je sais ce que je fais." },
      ],
      drawing: {
        decor: "Rangée 22, côté hublot.",
        personnages: "Delorme debout dans l'allée, un vieil homme endormi dans les bras : 76 ans, pull jacquard, lunettes sur le front. Puis le vieil homme au 22A, éveillé, incapable de bouger. Théo et Léa à quelques rangs.",
        lumiere: "Bleu, avec l'orange du trou sur le visage du vieil homme.",
        plans: [
          "Delorme qui l'installe avec beaucoup de soin.",
          "Gros plan sur les yeux du vieil homme qui s'ouvrent, puis qui glissent vers le trou.",
          "Delorme qui souffle, soulagé. Pas l'air méchant : juste quelqu'un qui va mieux.",
        ],
      },
      choices: [
        { label: "Intervenir", to: 20 },
        { label: "Observer sans te montrer", to: 22 },
      ],
    },
    {
      id: 14,
      title: "Le procès",
      act: "acte-2",
      body: [
        "Léa emporte la mallette au cockpit. Théo attend à la rangée 41, à côté d'Hugo. Quand elle revient, elle n'est pas seule. Un homme en costume l'accompagne.",
      ],
      script: [
        { c: "Delorme", d: "doux, raisonnable", t: "Monsieur Marsan. Personne ne vous accuse de rien. On essaie de comprendre." },
        { c: "Delorme", t: "Votre moteur a sauté depuis l'aile, la commandante me l'a montré. Et à la même seconde, votre valise s'est mise à… chanter. Vous reconnaîtrez que c'est une drôle de coïncidence." },
        { c: "Léa", t: "Asseyez-vous. On va vous attacher, le temps que ça se termine." },
        { c: "Théo", t: "Demandez-lui comment il connaît mon nom." },
        { a: "Léa se tourne vers Delorme." },
        { c: "Delorme", d: "sans hésiter, en souriant", t: "Il est écrit sur l'étiquette de votre mallette." },
      ],
      drawing: {
        decor: "Rangée 41.",
        personnages: "Léa avec la mallette, Delorme à côté d'elle, une ceinture de rechange à la main. Théo assis près d'Hugo endormi.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Léa et Delorme qui arrivent ensemble dans l'allée.",
          "La ceinture dans la main de Delorme.",
        ],
      },
      choices: [
        { label: "Tout leur dire", to: 23 },
        { label: "Te laisser attacher", to: 24 },
      ],
    },
    {
      id: 15,
      title: "La lutte",
      act: "acte-2",
      body: [
        "Théo refuse. Léa tire sur le câble, il tire de son côté. Ça dure trop longtemps. Puis quelqu'un attrape Théo par-derrière et le plaque contre un dossier.",
        "C'est un homme en costume. Pendant qu'il lui tord le bras, Théo voit dépasser de sa poche intérieure un badge qu'il connaît bien : le logo d'Aion Dynamics.",
      ],
      script: [
        { c: "Léa", t: "Lâchez ce câble !" },
        { c: "Théo", t: "Vous ne savez pas ce que vous tenez !" },
        { c: "Delorme", d: "en le plaquant contre un dossier", t: "Doucement. Doucement, monsieur. On respire." },
        { c: "Théo", d: "le visage écrasé contre le siège", t: "Vous êtes médecin, hein ?" },
        { c: "Delorme", t: "Oui." },
        { a: "Dans la poche intérieure de Delorme, à vingt centimètres des yeux de Théo : un badge plastifié. Le logo d'Aion." },
      ],
      drawing: {
        decor: "L'allée, à la rangée 40.",
        personnages: "Théo plaqué contre un dossier, Delorme derrière lui, Léa le câble dans les mains.",
        lumiere: "Bleu de nuit. Tout va vite.",
        plans: [
          "Le câble tendu entre Léa et Théo.",
          "Delorme qui surgit.",
          "Le badge Aion qui dépasse de sa poche intérieure.",
        ],
      },
      choices: [
        { label: "Accuser Delorme devant Léa", to: 23 },
        { label: "Te taire", to: 24 },
      ],
    },
    {
      id: 16,
      title: "Corps à corps",
      act: "acte-2",
      body: [
        "Théo se jette sur Delorme. L'homme est plus fort que lui et ne lâche pas le module. Ils roulent contre les chariots. La cartouche bouge dans son logement. Sur l'écran, l'alarme clignote.",
      ],
      script: [
        { c: "Delorme", d: "les dents serrées", t: "Vous allez le casser." },
        { c: "Théo", t: "Lâche-le !" },
        { c: "Delorme", t: "Si la cartouche sort, ce n'est pas moi qui meurs le premier. C'est vous. Vous êtes assis à côté du trou depuis le début." },
        { c: "Delorme", t: "Lâchez. Et on en reparle calmement." },
      ],
      drawing: {
        decor: "L'office arrière.",
        personnages: "Théo et Delorme qui se battent, la mallette entre eux.",
        lumiere: "La chaleur de l'office, le bleu de Kairos, et le rouge de l'alarme sur l'écran.",
        plans: [
          "Des plans courts : des mains, des chariots.",
          "La cartouche à moitié sortie.",
          "Gros plan sur Delorme : « Lâchez. »",
        ],
      },
      choices: [
        { label: "Lâcher prise", to: 25 },
        { label: "Ne pas lâcher", to: 40 },
      ],
    },
    {
      id: 17,
      title: "La proposition",
      act: "acte-2",
      body: ["Delorme referme doucement la mallette et se retourne."],
      script: [
        { c: "Delorme", t: "Vous savez ce que je faisais, avant ? Je réglais des problèmes. Celui-là est réglé. L'acheteur aura ses chiffres." },
        { c: "Théo", t: "C'est toi, le moteur." },
        { c: "Delorme", t: "Je n'ai pas dit ça." },
        { c: "Delorme", t: "Ce que je dis, c'est que je suis réveillé. Et vous connaissez votre protocole mieux que moi." },
        { c: "Théo", t: "Tu vas mourir." },
        { c: "Delorme", d: "un petit sourire", t: "Vous voyez, on avance." },
        { c: "Delorme", t: "Alors voilà. Je trouve quelqu'un pour prendre ma place au 22A. Vous me laissez faire. Et je vous donne ça." },
        { a: "Il tapote la cartouche noire du module." },
        { c: "Delorme", t: "Tout est dedans. Les données, les heures, mes accès. Avec ça, vous tenez Aion par la gorge. Votre avocat, votre fille. Tout." },
        { c: "Théo", t: "Et celui qui prend ta place ?" },
        { c: "Delorme", t: "Il dormait. Il ne saura jamais rien." },
      ],
      drawing: {
        decor: "L'office arrière.",
        personnages: "Delorme adossé au plan de travail, la mallette fermée à côté de lui. Théo en face.",
        lumiere: "La chaleur de l'office. Tout est très calme.",
        plans: [
          "Plan large, l'un en face de l'autre.",
          "Plan serré sur Delorme qui fait sa proposition comme en réunion.",
          "Théo, au moment de « votre fille ».",
        ],
      },
      choices: [
        { label: "Accepter", to: 31 },
        { label: "Refuser", to: 25 },
      ],
    },
    {
      id: 18,
      title: "À deux",
      act: "acte-2",
      body: [
        "Théo raconte tout : Aion, Kairos, les trois volontaires, la démonstration à Montréal, la mallette volée. Léa se tait longtemps.",
      ],
      script: [
        { c: "Léa", t: "Donc un type se promène dans mon avion avec une machine qui décide qui va mourir." },
        { c: "Théo", t: "Elle ne décide pas. Elle le sait." },
        { c: "Léa", t: "C'est pire." },
        { c: "Léa", t: "Et cette machine, qui l'a construite ?" },
        { c: "Théo", d: "un temps", t: "Moi. Avec deux autres." },
        { c: "Léa", t: "Et vous êtes monté dans un avion avec." },
        { c: "Théo", t: "Elle ne devait pas s'allumer." },
        { c: "Léa", t: "Ces choses-là ne doivent jamais s'allumer." },
      ],
      drawing: {
        decor: "Le bas de l'escalier de l'équipage.",
        personnages: "Léa assise sur une marche, Théo debout.",
        lumiere: "La lumière blanche de l'avant, des ombres dures.",
        plans: [
          "Plan fixe sur les deux pendant qu'il raconte.",
          "Sur « C'est pire », plan serré sur Léa.",
        ],
      },
      choices: [
        { label: "Partir à deux chercher Delorme", to: 20 },
        { label: "Laisser la mallette et mettre les passagers à l'abri", to: 22 },
      ],
    },
    {
      id: 19,
      title: "Seul",
      act: "acte-2",
      body: [
        "Léa n'a pas le temps pour les mystères. Elle remonte au cockpit pour voir l'état du moteur. Théo reste seul dans l'allée.",
      ],
      script: [
        { c: "Léa", d: "en remontant l'escalier", t: "Je vais voir mon moteur. Vous, vous ne touchez à rien et vous ne parlez à personne." },
        { c: "Théo", d: "seul, à voix basse", t: "Il doit rester une demi-heure. Moins." },
      ],
      drawing: {
        decor: "L'allée, vue de l'avant vers l'arrière.",
        personnages: "Théo seul.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Théo de dos, face à l'allée et à ses deux cents dormeurs.",
        ],
      },
      choices: [
        { label: "Chercher Delorme toi-même", to: 10 },
        { label: "Retourner auprès d'Hugo", to: 22 },
      ],
    },
    {
      id: 20,
      title: "Démasqué",
      act: "acte-2",
      body: ["Delorme ne nie pas. Il n'avoue pas non plus."],
      script: [
        { c: "Théo", t: "Vous êtes d'Aion. Le badge, le câble, mon nom. Vous avez posé la charge." },
        { c: "Delorme", t: "Je suis médecin." },
        { c: "Théo", t: "Vous êtes réveillé, Delorme." },
        { a: "Delorme ne répond pas. Il regarde ses mains, longtemps." },
        { c: "Théo", t: "Vous savez ce que ça veut dire. Vous avez lu le protocole." },
        { c: "Delorme", d: "très calme", t: "Alors il me faut quelqu'un d'autre au 22A." },
        { a: "Il part en courant vers le fond de l'avion. Vers la rangée 41, où dort Hugo." },
      ],
      drawing: {
        decor: "Le cockpit ou l'allée, selon d'où l'on arrive. Il faut les deux.",
        personnages: "Delorme, Théo, Léa.",
        lumiere: "Celle du lieu.",
        plans: [
          "Delorme qui regarde ses mains.",
          "Delorme qui part en courant vers l'arrière. Théo se retourne trop tard.",
        ],
      },
      choices: [
        { label: "Courir après lui", to: 26 },
        { label: "Éteindre Kairos tout de suite", to: 40 },
      ],
    },
    {
      id: 21,
      title: "Le médecin",
      act: "acte-2",
      body: [
        "Théo laisse entrer Delorme. Le médecin examine la coupure de Léa, parle calmement, rassure. Puis il désigne la mallette.",
      ],
      script: [
        { c: "Delorme", d: "en examinant la coupure de Léa", t: "Superficiel. Vous avez eu de la chance. Un centimètre plus bas, c'était l'œil." },
        { c: "Léa", t: "Merci, docteur." },
        { c: "Delorme", d: "se tournant vers la mallette", t: "Et ce boîtier, c'est lui qui fait ce bruit ? Il vaudrait peut-être mieux l'éteindre. Je m'y connais un peu en appareils médicaux. Vous permettez ?" },
        { c: "Théo", d: "off", t: "Il a pas demandé ce que c'était. … Ou il l'a demandé et j'ai pas entendu. J'entends plus rien correctement, là." },
      ],
      drawing: {
        decor: "Le cockpit.",
        personnages: "Delorme qui soigne Léa, assise sur un strapontin. Théo, la mallette à ses pieds.",
        lumiere: "Vert et ambre.",
        plans: [
          "Les mains de Delorme : de vrais gestes de médecin.",
          "Son regard qui glisse vers la mallette.",
        ],
      },
      choices: [
        { label: "Lui montrer la mallette", to: 25 },
        { label: "Refuser poliment", to: 20 },
      ],
    },
    {
      id: 22,
      title: "Les autres",
      act: "acte-2",
      body: [
        "Théo remonte l'allée et regarde chaque visage. Ils dorment tous. Sauf un.",
        "Au 22A, un vieil homme en pull jacquard a les yeux grands ouverts, assis contre le trou. Ce n'était pas sa place. Celui qui l'a installé là n'est plus dans la rangée.",
      ],
      script: [
        { c: "Théo", d: "en s'accroupissant près du vieil homme", t: "Monsieur ? Vous m'entendez ?" },
        { a: "Le vieil homme ne peut pas répondre. Ses yeux vont du trou à Théo, de Théo au trou." },
        { c: "Théo", d: "off", t: "Il était pas là, lui, tout à l'heure. Il était côté couloir. J'en suis sûr. Presque sûr." },
      ],
      drawing: {
        decor: "Rangée 22.",
        personnages: "Le vieil homme au 22A, éveillé, incapable de bouger. Théo penché sur lui.",
        lumiere: "L'orange du trou sur le visage du vieil homme.",
        plans: [
          "L'allée en enfilade : tous les yeux sont fermés.",
          "Gros plan sur les yeux ouverts du vieil homme.",
          "Théo qui comprend.",
        ],
      },
      choices: [
        { label: "Remettre le vieil homme à l'abri et trouver Léa", to: 27 },
        { label: "Trouver celui qui a fait ça", to: 20 },
      ],
    },
    {
      id: 23,
      title: "La vérité",
      act: "acte-2",
      body: ["Théo n'a plus le temps de ménager qui que ce soit."],
      script: [
        { c: "Théo", t: "Ça s'appelle Kairos. C'est moi qui l'ai conçu. Il ralentit le temps pour ceux qui vont mourir. Seulement pour eux." },
        { c: "Théo", t: "Regardez autour de vous. Qui est réveillé ? Vous. Moi. Lui." },
        { a: "Léa regarde Delorme." },
        { c: "Théo", t: "Il travaille pour Aion. S'il est réveillé, c'est qu'il va mourir. Et il le sait mieux que vous." },
        { c: "Delorme", d: "doux", t: "Madame, cet homme transporte une bombe et vous raconte de la science-fiction." },
        { c: "Léa", t: "Alors pourquoi vous ne dormez pas, docteur ?" },
        { a: "Delorme ne répond pas. Il arrache la mallette des mains de Léa et part en courant vers le fond de l'avion." },
      ],
      drawing: {
        decor: "Rangée 41, ou l'allée.",
        personnages: "Théo, Léa, Delorme.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Léa qui regarde Delorme.",
          "Delorme qui ne répond pas.",
          "Delorme qui arrache la mallette et s'enfuit.",
        ],
      },
      choices: [
        { label: "Le poursuivre", to: 26 },
        { label: "Rester avec Léa", to: 27 },
      ],
    },
    {
      id: 24,
      title: "Attaché",
      act: "acte-2",
      body: ["Léa attache Théo au 40C avec une ceinture de rechange, poignets compris. Delorme prend la mallette."],
      script: [
        { c: "Delorme", d: "en serrant la sangle", t: "Pas trop serré ? Bien." },
        { c: "Delorme", t: "Je mets cette valise en lieu sûr. Madame, vous gardez un œil sur lui." },
        { c: "Léa", t: "Allez-y." },
        { a: "Delorme s'éloigne vers l'avant. La lumière bleue balance au bout de son bras." },
        { c: "Théo", t: "Il va s'en servir. Vous ne comprenez pas, il va…" },
        { c: "Léa", t: "Taisez-vous." },
      ],
      drawing: {
        decor: "Rangée 40.",
        personnages: "Théo attaché au 40C, les poignets liés à l'accoudoir. Léa debout. Delorme qui s'éloigne avec la mallette.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Les poignets attachés.",
          "Delorme de dos qui s'éloigne, la lueur bleue de la mallette qui se balance.",
          "Léa, les bras croisés.",
        ],
      },
      choices: [
        { label: "Essayer de te libérer", to: 28 },
        { label: "Parler à Léa", to: 29 },
      ],
    },
    {
      id: 25,
      title: "Volé",
      act: "acte-2",
      body: [
        "Delorme s'en va avec la mallette, sans courir, comme si elle lui avait toujours appartenu. Théo l'entend ouvrir la trappe de la soute, à l'avant. Kairos est là-dessous maintenant, avec lui, et Théo ne peut plus rien contrôler.",
      ],
      script: [
        { c: "Théo", d: "off", t: "Il descend en soute. Pour l'éteindre ? Non. Il a besoin du temps qui reste, comme moi. Enfin, je crois. J'espère que je me trompe." },
        { c: "Théo", d: "off", t: "Il en reste combien ? Vingt minutes ? J'ai pas regardé l'écran. J'aurais dû regarder." },
      ],
      drawing: {
        decor: "L'allée, vers l'avant.",
        personnages: "Théo seul. Delorme au loin, avec la mallette.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Ce que voit Théo : la lueur bleue qui disparaît par la trappe du sol.",
        ],
      },
      choices: [
        { label: "Le poursuivre", to: 26 },
        { label: "Retrouver Léa et mettre les gens à l'abri", to: 27 },
      ],
    },

    // ───────────────────────── TROISIÈME ACTE ─────────────────────────
    {
      id: 26,
      title: "L'échange",
      act: "acte-3",
      body: [
        "Théo arrive au 22A. Delorme y est déjà. Il tient Hugo endormi dans ses bras et il est en train de l'asseoir contre le hublot, à côté du trou.",
        "Hugo ouvre les yeux. Il ne peut pas bouger. Il ne pleure même pas.",
        "Delorme se redresse. Il respire mieux, ça se voit.",
      ],
      script: [
        { c: "Hugo", d: "les yeux grands ouverts, d'une toute petite voix", t: "Monsieur… j'ai froid." },
        { c: "Théo", t: "Hugo. Hugo, regarde-moi." },
        { c: "Delorme", d: "en se redressant, la respiration plus lente", t: "C'est un enfant, Marsan. Il n'aurait pas tenu longtemps de toute façon. Ils ne tiennent jamais longtemps." },
        { c: "Théo", t: "Sors-le de là." },
        { c: "Delorme", t: "Si je le sors, c'est moi qui m'assois. Vous, moi ou lui. Il faut que ce soit quelqu'un." },
      ],
      drawing: {
        decor: "Rangée 22, côté hublot.",
        personnages: "Delorme qui installe Hugo au 22A. Hugo éveillé, incapable de bouger. Théo dans l'allée.",
        lumiere: "L'orange du trou, plus fort qu'avant : il ne reste plus beaucoup de temps.",
        plans: [
          "Delorme qui assoit Hugo avec la même douceur que pour le vieil homme.",
          "Gros plan sur les yeux d'Hugo qui s'ouvrent.",
          "Théo.",
          "Retour au 24A : l'éclat touche presque l'appui-tête vide.",
        ],
      },
      choices: [
        { label: "Prendre la place d'Hugo toi-même", to: 39 },
        { label: "Arracher Hugo et pousser Delorme à sa place", to: 32 },
        { label: "Éteindre Kairos tout de suite", to: 40 },
      ],
    },
    {
      id: 27,
      title: "La dernière minute",
      act: "acte-3",
      body: [
        "Léa Morel, la commandante de relève, est dans le cockpit, debout derrière les pilotes endormis. Elle a remis les gens qu'elle a pu loin du trou. Il reste une minute, peut-être deux.",
      ],
      script: [
        { c: "Léa", t: "À la reprise, ils vont se réveiller dans le bruit, la dépressurisation, les alarmes. Il faut quelqu'un debout derrière eux qui sache ce qui s'est passé." },
        { c: "Théo", t: "Tu es encore réveillée, Léa." },
        { c: "Léa", t: "Toi aussi." },
        { c: "Théo", t: "Moi, je sais pourquoi." },
        { c: "Léa", d: "un petit rire sans joie", t: "Vingt ans de métier. Je ne vais pas m'asseoir pendant que mon avion tombe." },
      ],
      drawing: {
        decor: "Le cockpit.",
        personnages: "Les pilotes endormis. Léa debout derrière eux, une main sur chaque dossier. Théo à la porte.",
        lumiere: "Vert et ambre.",
        plans: [
          "Léa, de dos.",
          "Champ-contrechamp serré.",
          "Sur « Toi aussi », leurs deux visages dans le même cadre, les yeux grands ouverts.",
        ],
      },
      choices: [
        { label: "« Assieds-toi. Tant que tu restes debout, tu vas mourir. »", to: 33 },
        { label: "Aller arrêter Delorme", to: 26 },
      ],
    },
    {
      id: 28,
      title: "Libre",
      act: "acte-3",
      body: ["La ceinture est mal serrée. Théo dégage un poignet, puis l'autre. Léa crie quelque chose, il ne l'écoute pas."],
      script: [
        { c: "Léa", t: "Restez assis !" },
        { c: "Théo", t: "Vous voulez savoir qui a posé la charge ? Allez voir qui est encore réveillé." },
      ],
      drawing: {
        decor: "Rangée 40.",
        personnages: "Théo qui se libère, Léa qui s'avance.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Gros plan sur le poignet qui glisse hors de la sangle.",
          "Théo qui se lève.",
        ],
      },
      choices: [
        { label: "Aller vers Hugo", to: 26 },
        { label: "Descendre en soute chercher Kairos", to: 34 },
      ],
    },
    {
      id: 29,
      title: "Convaincre",
      act: "acte-3",
      body: [],
      script: [
        { c: "Théo", t: "Regardez autour de vous. Qui est réveillé ? Moi. Vous. Lui. Tous les autres dorment, parce qu'ils vont s'en sortir." },
        { c: "Léa", t: "Et pourquoi je vous croirais, vous ?" },
        { c: "Théo", t: "Parce que lui aussi est réveillé. Un médecin qui va mourir sans une égratignure, vous trouvez ça normal ?" },
        { c: "Léa", d: "après un temps", t: "Expliquez-moi. Vite." },
      ],
      drawing: {
        decor: "Rangée 40.",
        personnages: "Théo attaché, Léa debout.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Leurs deux visages en plans serrés, l'un après l'autre.",
        ],
      },
      choices: [
        { label: "Lui parler du protocole de Kairos", to: 30 },
        { label: "Lui parler de ta fille", to: 41 },
      ],
    },
    {
      id: 30,
      title: "Détaché",
      act: "acte-3",
      body: [
        "Théo lui explique le protocole : les sujets conscients, l'autonomie de quarante et une minutes, ce qui arrive quand on met quelqu'un en danger. Léa l'écoute en regardant l'allée, les deux cents dormeurs.",
        "Puis elle défait la sangle de ses poignets, sans un mot, et remonte vers le cockpit. Théo la suit.",
      ],
      script: [
        { c: "Léa", d: "en défaisant la sangle", t: "Si vous m'avez menti, je vous rattache moi-même." },
        { c: "Théo", t: "Si je vous ai menti, on sera morts tous les deux avant." },
      ],
      drawing: {
        decor: "Rangée 40, puis l'allée vers l'avant.",
        personnages: "Théo attaché, Léa qui le détache, puis tous les deux qui remontent l'allée.",
        lumiere: "Bleu de nuit.",
        plans: [
          "Léa qui regarde les dormeurs pendant qu'il parle.",
          "Gros plan sur la sangle qu'elle défait.",
          "Les deux de dos dans l'allée, vers l'avant.",
        ],
      },
      choices: [],
      goto: 27,
    },
    {
      id: 31,
      title: "Le pacte",
      act: "acte-3",
      body: [
        "Delorme tend le module à Théo. Il est encore tiède. Puis il remonte l'allée, choisit un vieil homme endormi en pull jacquard, le soulève et l'installe au 22A, contre le trou.",
        "Le vieil homme ouvre les yeux. Il ne peut pas bouger. Il regarde Théo.",
        "Delorme bâille.",
      ],
      script: [
        { c: "Delorme", d: "en déposant le vieil homme", t: "Doucement… voilà." },
        { a: "Le vieil homme ouvre les yeux. Il regarde Théo. Il ne peut rien dire." },
        { c: "Delorme", d: "en bâillant, soulagé", t: "Vous voyez ? Ça ne fait pas mal. Je sens déjà le sommeil." },
        { c: "Delorme", t: "Gardez bien la cartouche, Marsan. Elle vaut plus cher que lui." },
      ],
      drawing: {
        decor: "Rangée 22.",
        personnages: "Delorme qui installe le vieil homme. Théo, le module dans la main.",
        lumiere: "L'orange du trou.",
        plans: [
          "Le module noir dans la paume de Théo.",
          "Le vieil homme qui ouvre les yeux et regarde Théo, sans pouvoir rien dire.",
          "Delorme qui bâille.",
        ],
      },
      choices: [
        { label: "Remettre le vieil homme à sa place", to: 32 },
        { label: "Détourner les yeux", to: 42 },
      ],
    },
    {
      id: 32,
      title: "Sa place",
      act: "acte-3",
      body: [
        "Théo arrache Hugo du siège, ou le vieil homme, et pousse Delorme contre le hublot. Delorme se débat, puis il s'arrête. Il est réveillé. Il le restera.",
        "Théo porte l'endormi loin du trou. Il reste quelques secondes.",
      ],
      script: [
        { c: "Delorme", d: "en se débattant, puis en s'immobilisant", t: "Vous faites une erreur." },
        { c: "Théo", t: "Tu l'as dit toi-même. Il faut que ce soit quelqu'un." },
        { c: "Delorme", d: "les yeux fixés sur le trou", t: "Ils en ont fabriqué trois, Marsan. Trois. Vous croyez que ça change quelque chose ?" },
      ],
      drawing: {
        decor: "Rangée 22.",
        personnages: "Delorme au 22A, éveillé. Théo qui emporte l'enfant, ou le vieil homme endormi.",
        lumiere: "L'orange du trou sur Delorme.",
        plans: [
          "Delorme qui arrête de se débattre.",
          "Gros plan sur lui pour sa dernière réplique.",
          "Théo de dos qui s'éloigne dans l'allée.",
        ],
      },
      choices: [
        { label: "Courir au cockpit", to: 33 },
        { label: "T'attacher tout de suite à l'arrière", to: 35 },
      ],
    },
    {
      id: 33,
      title: "Le sommeil",
      act: "acte-3",
      body: [
        "Dans le cockpit, Léa, la commandante de relève, finit par s'asseoir sur le strapontin et boucle sa ceinture. Au bout de quelques secondes, ses paupières tombent. Elle dort.",
        "Théo s'attache à côté d'elle. Le sommeil monte, lourd et chaud, et il comprend qu'il est sauvé. Il se laisse aller.",
        "Quelque part dans l'avion, Delorme reste éveillé jusqu'au bout.",
        "Le bruit revient d'un coup. Sur les écrans des sièges, le numéro du vol réapparaît : IC 482. L'avion se pose à Shannon, en Irlande, cinquante minutes plus tard. Un mort : Marc Delorme.",
      ],
      script: [
        { c: "Léa", d: "en bouclant sa ceinture", t: "Si tu t'es trompé, je te le ferai payer." },
        { c: "Théo", t: "Si je me suis trompé, tu ne pourras pas." },
        { a: "Elle sourit presque. Ses paupières tombent." },
        { c: "Théo", d: "off", t: "Elle dort. Ça veut dire qu'elle s'en sort. Normalement. Si j'ai bien compris ma propre machine." },
        { a: "La fatigue monte, lourde, chaude." },
        { c: "Théo", d: "off, presque un murmure", t: "Jade." },
      ],
      drawing: {
        decor: "Le cockpit, puis l'avion posé à Shannon.",
        personnages: "Léa et Théo sur les strapontins. Delorme seul au 22A.",
        lumiere: "Vert et ambre, puis le noir, puis les gyrophares sur le tarmac.",
        plans: [
          "Gros plan sur la boucle de Léa, puis ses paupières.",
          "Gros plan sur Théo qui se laisse aller.",
          "Delorme, seul éveillé dans une rangée de dormeurs. Plan fixe.",
          "Noir. Le son revient, énorme.",
          "Plan large : l'avion sur le tarmac, la nuit, les pompiers, les toboggans.",
        ],
      },
      choices: [],
      goto: 36,
    },
    {
      id: 34,
      title: "La soute",
      act: "acte-3",
      body: ["Théo descend en soute. Delorme est assis par terre entre les valises, la mallette ouverte sur les genoux, le doigt sur le module."],
      script: [
        { c: "Delorme", d: "assis entre les valises, épuisé", t: "Je cherche quelqu'un pour prendre ma place. Il n'y a que des valises, ici." },
        { c: "Delorme", t: "Il me reste combien ?" },
        { c: "Théo", t: "Pas assez." },
        { c: "Delorme", d: "un rire bref", t: "C'est ce que je pensais." },
      ],
      drawing: {
        decor: "La soute : des valises qui flottent à quelques centimètres du sol, des caisses, des filets.",
        personnages: "Delorme assis par terre, la mallette ouverte. Théo en haut de l'échelle.",
        lumiere: "Aucune autre lumière que le bleu de Kairos.",
        plans: [
          "Plan d'ensemble de la soute, éclairée seulement par Kairos.",
          "Delorme, épuisé pour la première fois.",
        ],
      },
      choices: [
        { label: "Le laisser là et remonter mettre les gens à l'abri", to: 27 },
        { label: "Arracher le module", to: 40 },
      ],
    },
    {
      id: 35,
      title: "Seul à l'arrière",
      act: "acte-3",
      body: [
        "Théo s'attache au 41C, à côté d'Hugo endormi. Le sommeil vient tout de suite. Il pense à Léa, debout dans le cockpit, et il n'a pas le temps de penser à autre chose.",
        "Le bruit revient d'un coup. Sur les écrans des sièges, le numéro du vol réapparaît : IC 482. L'avion se pose à Shannon cinquante minutes plus tard. Deux morts : Marc Delorme et la commandante de relève, qui était debout dans le cockpit au moment de la dépressurisation.",
      ],
      script: [
        { c: "Théo", d: "off", t: "Léa est debout là-haut. Je lui ai pas dit de s'asseoir. Pourquoi je lui ai pas dit ?" },
        { c: "Théo", d: "off", t: "Pardon. Je… Pardon." },
      ],
      drawing: {
        decor: "Rangée 41, puis le tarmac de Shannon.",
        personnages: "Théo attaché à côté d'Hugo.",
        lumiere: "Bleu, puis le noir, puis les gyrophares.",
        plans: [
          "Gros plan sur la boucle de ceinture.",
          "Noir. Le son revient.",
          "Plan large sur le tarmac.",
        ],
      },
      choices: [],
      goto: 36,
    },

    // ───────────────────────── ÉPILOGUE ─────────────────────────
    {
      id: 36,
      title: "L'offre",
      act: "epilogue",
      body: [
        "Dans la confusion de l'évacuation, Théo a retiré le module de mémoire et l'a glissé dans sa poche.",
        "Dix jours plus tard, il est entendu par les enquêteurs. Il n'a encore rien dit. Le soir même, quelqu'un l'attend devant son hôtel : Irène Vasseur, directrice des programmes d'Aion Dynamics.",
      ],
      script: [
        { c: "Vasseur", t: "Monsieur Marsan. Vous n'avez répondu à aucun de nos messages." },
        { c: "Théo", t: "Je n'ai rien à vous dire." },
        { c: "Vasseur", t: "Moi, si. Marc Delorme était un employé instable. Il a agi seul. C'est ce que dira le rapport." },
        { c: "Vasseur", t: "Si vous nous rendez ce que vous avez dans la poche, l'avocat est payé. Vous voyez votre fille à Noël. Je vous le promets." },
        { c: "Théo", t: "Et sinon ?" },
        { c: "Vasseur", t: "Sinon, vous donnez ce module à la police et vous tombez avec nous. C'est votre appareil, Théo. Votre code. Votre signature sur chaque protocole." },
        { c: "Vasseur", d: "sans élever la voix", t: "Ils n'auront aucun mal à trouver un coupable. Ils aiment bien ceux qui en ont l'air." },
      ],
      drawing: {
        decor: "Le trottoir devant un hôtel d'aéroport, la nuit, sous la pluie.",
        personnages: "Irène Vasseur : la cinquantaine, un long manteau, un parapluie, parfaitement calme. Théo, les mains dans les poches, l'une serrée sur le module.",
        lumiere: "L'orange des lampadaires et l'enseigne de l'hôtel.",
        plans: [
          "Plan large : Vasseur qui attend sous son parapluie.",
          "Gros plan sur la main de Théo dans sa poche.",
          "Champ-contrechamp pendant qu'elle fait son offre.",
        ],
      },
      choices: [
        { label: "Remettre le module aux enquêteurs", to: 37 },
        { label: "Le rendre à Aion", to: 38 },
      ],
    },

    // ───────────────────────── LES FINS ─────────────────────────
    {
      id: 37,
      title: "La preuve",
      act: "fins",
      body: [
        "Théo dépose le module sur le bureau de l'enquêteur. Il raconte tout : Kairos, les trois volontaires, la démonstration, Delorme. Il est mis en examen le lendemain, avec la direction d'Aion.",
        "Jade vient le voir avec sa mère, dans un parloir. Il lui raconte. Elle l'écoute jusqu'au bout.",
        "Aion est démantelé. Ses brevets sont rachetés aux enchères par une société dont personne n'a jamais entendu parler. Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
      ],
      script: [
        { c: "Jade", d: "derrière la vitre du parloir", t: "Pourquoi t'as dit la vérité, si ça t'envoie ici ?" },
        { c: "Théo", t: "Parce que sinon, quelqu'un d'autre se serait assis à ma place." },
        { c: "Jade", d: "un temps", t: "Comme dans l'avion ?" },
        { c: "Théo", t: "Comme dans l'avion." },
      ],
      drawing: {
        decor: "Un bureau d'enquêteur, puis un parloir, puis une salle d'attente.",
        personnages: "Théo, l'enquêteur, Jade et sa mère. Jade a 10 ans, des cheveux longs, un appareil dentaire.",
        lumiere: "Un jour gris, des néons. Seule la publicité est vraiment colorée.",
        plans: [
          "Le module posé sur le bureau.",
          "Jade derrière la vitre du parloir, qui écoute.",
          "La publicité Kairos sur l'écran de la salle d'attente : des couleurs chaudes, une famille qui dort, un avion au soleil couchant.",
        ],
      },
      choices: [],
      ending: {
        summary: "Aion tombe, Théo aussi. Kairos survit.",
        morale: "La vérité ne sauve presque jamais celui qui la dit. Elle sauve ceux qui viendront après lui.",
      },
    },
    {
      id: 38,
      title: "Le marché",
      act: "fins",
      body: [
        "Théo tend le module à Irène Vasseur. Elle le range dans son sac sans le regarder.",
        "Le rapport conclut que Marc Delorme, agent de sécurité instable, a agi seul. À Noël, Théo voit Jade. Il lui offre une veste de hockey trop grande.",
        "Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. » Théo est assis dans la salle d'attente. Il ne lève pas les yeux.",
      ],
      script: [
        { c: "Jade", t: "Elle est trop grande." },
        { c: "Théo", t: "Tu vas grandir." },
        { c: "Jade", t: "T'as l'air triste, papa." },
        { c: "Théo", t: "Non. Je suis content d'être là." },
      ],
      drawing: {
        decor: "Le trottoir de l'hôtel, puis un salon à Montréal à Noël, puis une salle d'attente.",
        personnages: "Théo, Vasseur, Jade.",
        lumiere: "Une pluie orangée, puis les lumières de Noël, puis les néons.",
        plans: [
          "Gros plan sur la main de Vasseur qui range le module sans même le regarder.",
          "Jade qui enfile la veste trop grande.",
          "Théo dans la salle d'attente, tête baissée, la publicité au-dessus de lui.",
        ],
      },
      choices: [],
      ending: {
        summary: "Théo retrouve sa fille. Aion vend Kairos.",
        morale: "Un silence acheté ne disparaît jamais. Il attend, quelque part, sa prochaine victime.",
      },
    },
    {
      id: 39,
      title: "Le message",
      act: "fins",
      body: [
        "Théo soulève Hugo, le pose dans l'allée, et s'assoit lui-même au 22A, contre le trou. Hugo s'endort. Théo reste éveillé, et il sait ce que ça veut dire.",
        "Il sort son téléphone et enregistre un message pour Jade. Quarante secondes. Delorme le regarde faire sans rien dire, puis il s'en va s'attacher quelque part.",
        "Des semaines plus tard, à Montréal, Jade écoute le message assise sur son lit. Le rapport désigne Théo Marsan comme le convoyeur d'un appareil expérimental impliqué dans l'accident. Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
      ],
      script: [
        { c: "Théo", d: "message vocal, la voix qui tremble puis qui se pose", t: "Jade, c'est papa. Je voulais te dire que je venais. Vraiment. J'ai une veste pour toi, elle est trop grande, tu vas râler. … Je suis désolé pour tous les samedis. Je t'aime. Voilà. Salut." },
      ],
      drawing: {
        decor: "Rangée 22, puis la chambre de Jade à Montréal.",
        personnages: "Théo assis au 22A, contre le trou. Hugo endormi dans l'allée. Delorme qui s'éloigne. Puis Jade, seule.",
        lumiere: "L'orange du trou sur le visage de Théo, puis une lumière de fin d'après-midi.",
        plans: [
          "Théo, le téléphone devant lui, l'éclat et le trou derrière sa tête.",
          "On ne voit pas l'impact : on coupe au noir.",
          "Jade sur son lit, le téléphone de sa mère à l'oreille.",
        ],
      },
      choices: [],
      ending: {
        summary: "Hugo vit. Théo meurt, et on l'accuse.",
        morale: "On peut donner sa vie pour un enfant et mourir coupable aux yeux de tous. Les héros n'ont pas de témoins. Les menteurs en ont toujours un.",
      },
    },
    {
      id: 40,
      title: "Arrêt immédiat",
      act: "fins",
      body: [
        "Kairos s'éteint. Le bourdonnement s'arrête net.",
        "Le temps repart d'un coup, sur tout ce qui n'a pas été fait. Le bruit, le froid, les cris. Dans le noir, on n'entend plus que le vent dans le trou de la paroi.",
        "Écran noir. Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
      ],
      script: [
        { c: "Théo", t: "Non…" },
        { a: "Le bourdonnement s'arrête net." },
      ],
      drawing: {
        decor: "L'office, l'allée ou la soute, selon d'où l'on arrive.",
        personnages: "Ceux qui sont là à ce moment-là.",
        lumiere: "Le bleu de Kairos qui s'éteint, puis le noir.",
        plans: [
          "Gros plan sur l'anneau bleu de Kairos qui s'éteint.",
          "Une seule image du temps qui repart : l'arc d'eau du verre qui retombe d'un coup.",
          "Noir, puis la publicité.",
        ],
      },
      choices: [],
      ending: {
        summary: "Kairos a été coupé trop tôt.",
        morale: "Refuser de choisir, c'est encore choisir. Souvent le pire.",
      },
    },
    {
      id: 41,
      title: "Ligoté",
      act: "fins",
      body: [
        "Léa ne le croit pas. Elle retourne au cockpit. Théo reste attaché au 40C.",
        "Il ne s'endort pas. Il met un long moment à comprendre pourquoi.",
        "Le rapport retient la version du seul survivant qui était éveillé avec lui : Marc Delorme, médecin, témoin capital. Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
      ],
      script: [
        { c: "Théo", d: "off", t: "Je dors pas. Pourquoi je dors pas ? … Ah. D'accord. D'accord." },
        { c: "Delorme", d: "au loin, à Léa, très doux", t: "Vous avez bien fait, commandante. On ne pouvait pas prendre de risque." },
      ],
      drawing: {
        decor: "Rangée 40.",
        personnages: "Théo attaché, seul éveillé au milieu des dormeurs.",
        lumiere: "Un bleu de nuit de plus en plus sombre.",
        plans: [
          "Plan large : Théo, les yeux ouverts, dans une rangée où tout le monde dort.",
          "Gros plan sur ses poignets attachés.",
          "La publicité.",
        ],
      },
      choices: [],
      ending: {
        summary: "Delorme survit et accuse Théo.",
        morale: "Dans la panique, on n'écoute pas celui qui dit vrai. On écoute celui qui a l'air calme.",
      },
    },
    {
      id: 42,
      title: "Complice",
      act: "fins",
      body: [
        "Théo détourne les yeux. Delorme s'endort dans un siège de la rangée 30, la ceinture bouclée.",
        "L'avion se pose à Shannon. Un mort : un passager de 76 ans, au 22A.",
        "Théo garde le module dans un tiroir pendant des mois sans jamais l'apporter à personne. Quelques mois plus tard, à la télévision, dans une salle d'attente, une publicité : un avion au coucher du soleil, une famille qui dort paisiblement. « Kairos. Chaque seconde compte. Bientôt à bord de tous nos appareils. »",
      ],
      script: [
        { a: "Le vieil homme le regarde jusqu'au bout." },
        { c: "Théo", d: "off", t: "Il dormait. Il saura jamais rien. C'est ce qu'il a dit, Delorme. C'est bien ce qu'il a dit, hein ?" },
      ],
      drawing: {
        decor: "Rangée 22, puis l'appartement de Théo.",
        personnages: "Le vieil homme éveillé au 22A, Delorme endormi plus loin, Théo qui détourne la tête.",
        lumiere: "L'orange du trou, puis la lumière froide d'un appartement vide.",
        plans: [
          "Le regard du vieil homme qui suit Théo.",
          "Le tiroir qui se referme sur le module.",
          "La publicité.",
        ],
      },
      choices: [],
      ending: {
        summary: "Tout le monde vit, sauf un vieil homme.",
        morale: "Pas besoin de tuer quelqu'un pour avoir sa mort sur la conscience. Il suffit de regarder ailleurs au bon moment.",
      },
    },
  ],
};

export default vol0000;

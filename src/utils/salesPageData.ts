/**
 * ============================================================================
 * CONFIGURATION CENTRALE & DONNÉES DE LA PAGE DE VENTE « Ton talent, ta liberté »
 * Auteure : Ebollo Clarince Delboise Marie
 * ============================================================================
 *
 * RAPPEL IMPORTANT POUR LA DATE LIMITE ET LES PRIX :
 * - Le script de date limite ci-dessous (LAUNCH_DEADLINE_ISO) ne change QUE
 *   l'affichage de la page (bandeau, prix affiché, mentions de lancement).
 * - Le prix réel du paiement se règle sur Chariow ; je dois le modifier
 *   moi-même sur mon compte Chariow le 11 janvier 2027.
 */

export const CHECKOUT_URL = "https://ibmlupvq.mychariow.com/prd_py1djv7z/checkout";

export const AUTHOR_NAME = "Ebollo Clarince Delboise Marie";
export const AUTHOR_PHOTO_URL = "/assets/aistudio/t_l_chargement__2__3ee715a8.jpg";

// Placeholders très visibles à personnaliser facilement (sans rien inventer)
export const WHATSAPP_PLACEHOLDER = "[LIEN_WHATSAPP]";
export const DATE_LABEL = "10 janvier 2027 à 23h59";
export const BONUS_PLACEHOLDER = "[BONUS]";
export const GARANTIE_PLACEHOLDER = "Satisfait ou remboursé";
export const AUTHOR_BIO_PARAGRAPHS: string[] = [
  "Je suis Ebollo Clarince Delboise Marie, auteure et créatrice du guide pratique « Ton talent, ta liberté ». Femme de terrain engagée pour l'autonomie financière féminine, j'ai écouté et accompagné pendant des années des femmes brillantes — étudiantes, mamans, salariées, couturières, pâtissières ou jeunes diplômées — qui portaient de véritables dons sans oser fixer un juste prix ni savoir par où commencer.",
  "J'ai compris très tôt que le talent seul ne suffit pas s'il n'est pas relié à une offre claire, des preuves concrètes et des outils adaptés à notre réalité en Afrique francophone : WhatsApp Business, Mobile Money, et aujourd'hui l'intelligence artificielle accessible depuis un simple téléphone.",
  "C'est pour combler ce vide qu'est né ce cahier pratique remplissable de 50 pages en 8 maillons : une méthode humaine, structurée et bienveillante, pensée pour qu'aucune femme n'ait plus à garder ses dons sous silence."
];
export const BIO_PLACEHOLDER = AUTHOR_BIO_PARAGRAPHS.join('\n\n');
export const PHOTO_PLACEHOLDER = AUTHOR_PHOTO_URL;

export interface TestimonialItem {
  id: number;
  firstName: string;
  city: string;
  country: string;
  activity: string;
  livedBefore: string;
  discovered: string;
  quote: string;
  concreteChange: string;
  whatsappCaptureUrl?: string;
  whatsappCaption?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    firstName: "Sandrine M.",
    city: "Douala (Bonamoussadi)",
    country: "Cameroun",
    activity: "Pâtisserie maison & commandes sur WhatsApp",
    livedBefore: "Offrait presque ses gâteaux aux proches par peur de fixer un vrai tarif.",
    discovered: "Matrice de compétences (/20) & Calculateur de prix en 6 étapes",
    quote: "Avant ce guide, je passais mes week-ends en cuisine pour la famille et les amies sans oser demander un prix juste. Avec le calculateur de prix en 6 étapes et la grille à 3 niveaux, j'ai enfin compris comment calculer mes charges en FCFA sans culpabiliser. Tout est clair, pratique et adapté à notre réalité ici.",
    concreteChange: "A structuré 3 formules claires et encaissé ses premiers acomptes par Orange Money."
  },
  {
    id: 2,
    firstName: "Aïssatou D.",
    city: "Dakar (Parcelles Assainies)",
    country: "Sénégal",
    activity: "Jeune diplômée · Rédaction de CV et lettres en 48 h",
    livedBefore: "Craignait de manquer de légitimité sans bureau ni grand réseau.",
    discovered: "Dossier de preuves en 14 jours & les 12 prompts IA prêts à copier",
    quote: "Je venais de finir mes études et je pensais qu'il fallait un local ou beaucoup d'argent pour démarrer. Le Dossier de preuves en 14 jours et les 12 prompts IA m'ont débloquée en un week-end. J'ai pu formuler mon offre sur une seule page directement depuis mon téléphone et répondre aux attentes réelles des gens autour de moi.",
    concreteChange: "A lancé son offre depuis son téléphone et accompagné ses 4 premiers clients."
  },
  {
    id: 3,
    firstName: "Nadège K.",
    city: "Abidjan (Yopougon)",
    country: "Côte d'Ivoire",
    activity: "Maman de 2 enfants · Couture & retouches soignées",
    livedBefore: "Manquait de temps et n'osait pas refuser le crédit aux connaissances.",
    discovered: "Règle des 48 heures, 6 scripts WhatsApp & Annexe D (12 objections)",
    quote: "Entre les enfants et la maison, je repoussais toujours à plus tard. La Règle des 48 heures m'a permis d'avancer 25 minutes le soir sans pression. Ce que j'ai le plus apprécié, ce sont les 6 scripts WhatsApp et l'Annexe D pour répondre avec tact quand une cliente demande crédit ou réduction. Je gère désormais mes paiements avec sérieux.",
    concreteChange: "Utilise les acomptes Wave, le modèle de reçu (Annexe B) et la règle des 3 comptes."
  },
  {
    id: 4,
    firstName: "Clarisse N.",
    city: "Yaoundé (Bastos)",
    country: "Cameroun",
    activity: "Salariée en reconversion · Organisation & suivi administratif",
    livedBefore: "Hésitait entre 4 idées différentes sans réussir à passer à l'action.",
    discovered: "Détecteur de talents, enquête terrain & Plan 90 jours",
    quote: "J'avais plein d'idées mais mon salaire disparaissait dès le début du mois et je tournais en rond. Le Détecteur de talents dès les premiers chapitres, puis l'enquête des 10 conversations m'ont aidée à choisir une seule compétence prioritaire notée sur 20. Chaque dimanche, je fais mon point et j'avance concrètement.",
    concreteChange: "A clarifié son offre n°1 et commencé à accompagner de petites commerçantes locales."
  }
];

/* ==========================================================================
   BLOC DATE LIMITE & PRIX (FACILE À MODIFIER)
   - Avant cette date : affiche le bandeau d'urgence, le prix barré 9 000 FCFA
     et le prix de lancement 2 000 FCFA.
   - Après cette date : masque le bandeau et toute mention de lancement, et
     affiche uniquement le prix normal 9 000 FCFA (sans barré, sans "promo").
   - RAPPEL : Ce script ne change que l'affichage de la page. Le prix réel du
     paiement se règle sur Chariow ; je dois le modifier moi-même le 11 janvier 2027.
   ========================================================================== */
export const PRICING = {
  regularPrice: 9000, // Prix normal en FCFA
  launchPrice: 2000,  // Prix de lancement en FCFA
  currency: "FCFA",
  monthlyExampleGain: 50000, // Illustration calcul d'inaction (pas une promesse)
  // Date limite exacte : 10 janvier 2027 à 23h59m59s (heure du Cameroun, UTC+1)
  launchDeadlineISO: "2027-01-10T23:59:59+01:00",
};

export const PRODUCT_METRICS = {
  chapters: 17,
  tools: 10,
  pages: 50,
  annexes: 8,
  links: 8,
  days: 90,
  parts: 5,
  diagnosticMaxScore: 24,
  targetMilestoneClients: 5,
  targetMilestoneWeek: 8,
};

export interface ToolItem {
  id: number;
  number: string;
  name: string;
  deliverable: string;
  concreteBenefit: string;
  tag: string;
  action48h: string;
  curiosityHook?: string;
}

export const TOOLS: ToolItem[] = [
  {
    id: 1,
    number: "01",
    name: "Détecteur de talents",
    deliverable: "Ta liste de 10 talents et ton top 3 prioritaire",
    concreteBenefit: "Fais enfin l'inventaire clair de tes dons naturels et isole les 3 talents les plus forts que tu utilisais déjà sans leur donner de valeur.",
    tag: "Clarté immédiate",
    action48h: "Liste tes 10 talents et sélectionne ton top 3 dès le premier soir."
  },
  {
    id: 2,
    number: "02",
    name: "Boussole de passion",
    deliverable: "Ta passion principale, claire et choisie",
    concreteBenefit: "Arrête de te disperser entre mille envies : identifie ce qui te donne de l'énergie durablement même quand la fatigue arrive.",
    tag: "Alignement intérieur",
    action48h: "Valide l'activité qui t'allume sans t'épuiser."
  },
  {
    id: 3,
    number: "03",
    name: "Carte de mission de vie",
    deliverable: "Ta mission formulée en une phrase claire",
    concreteBenefit: "Relie qui tu es à l'impact concret que tu veux laisser autour de toi, pour savoir exactement à qui tu es envoyée.",
    tag: "Sens & Direction",
    action48h: "Rédige ta phrase de mission sur ta carte imprimable."
  },
  {
    id: 4,
    number: "04",
    name: "Matrice de compétences",
    deliverable: "Ta compétence n°1 à monétiser, notée sur 20",
    concreteBenefit: "La matrice qui te dit en 5 minutes quelle compétence vaut vraiment de l'argent sur ton marché local, avant même de dépenser 1 franc.",
    tag: "Score /20 anti-doute",
    action48h: "Départage tes idées et retiens celle qui obtient la meilleure note.",
    curiosityHook: "Découvre la formule de notation /20 qui élimine instantanément les fausses bonnes idées."
  },
  {
    id: 5,
    number: "05",
    name: "Dossier de preuves",
    deliverable: "Tes 3 preuves concrètes, ton histoire et ta bio en 3 versions",
    concreteBenefit: "Ne demande plus qu'on te croie sur parole : construis 3 preuves tangibles en 14 jours et présente-toi avec crédibilité (version WhatsApp, bouche-à-oreille et page).",
    tag: "Crédibilité rapide",
    action48h: "Rassemble tes premières preuves et écris ta bio en 3 formats."
  },
  {
    id: 6,
    number: "06",
    name: "Modèle d'offre en 1 page",
    deliverable: "Ton offre vendable en une phrase et sur une seule page",
    concreteBenefit: "Transforme ton savoir-faire flou en une proposition simple, désirable et compréhensible en 10 secondes par ta cliente idéale.",
    tag: "Offre irrésistible",
    action48h: "Remplis ton modèle à trous en moins de 30 minutes."
  },
  {
    id: 7,
    number: "07",
    name: "Calculateur de prix",
    deliverable: "Ton prix minimum calculé en 6 étapes + ta grille à 3 niveaux",
    concreteBenefit: "Fini de brader ton travail ou de trembler quand on te demande « C'est combien ? ». Fixe tes tarifs en FCFA avec sérénité grâce à 3 options adaptées.",
    tag: "Rentabilité FCFA",
    action48h: "Calcule ton seuil minimum pour ne plus jamais travailler à perte.",
    curiosityHook: "La méthode en 6 étapes + grille à 3 niveaux pour que les clientes choisissent ton offre intermédiaire ou premium."
  },
  {
    id: 8,
    number: "08",
    name: "Scripts de prospection",
    deliverable: "6 messages prêts à envoyer, adaptés à ta voix",
    concreteBenefit: "Sache mot pour mot comment lancer la conversation sur WhatsApp ou dans ton réseau sans jamais supplier ni paraître agressive.",
    tag: "Copier-coller WhatsApp",
    action48h: "Adapte ton premier script à ta voix et envoie-le à 3 contacts chauds."
  },
  {
    id: 9,
    number: "09",
    name: "Bibliothèque de prompts IA",
    deliverable: "12 prompts prêts à copier pour chaque étape",
    concreteBenefit: "Utilise un assistant IA gratuit sur ton téléphone pour clarifier ton offre, rédiger tes statuts WhatsApp et préparer tes réponses en 3 minutes chrono.",
    tag: "Accélérateur IA",
    action48h: "Copie le prompt n°1 dans ton assistant IA et admire le résultat.",
    curiosityHook: "Tu découvriras la formule exacte du bon prompt pour que l'IA parle avec ta voix, jamais comme un robot."
  },
  {
    id: 10,
    number: "10",
    name: "Plan de lancement 90 jours",
    deliverable: "Calendrier complet, tableau de suivi et revue du dimanche",
    concreteBenefit: "Une feuille de route claire semaine après semaine pour tenir le cap jusqu'à ton autonomie financière et garder le rythme sur 12 semaines.",
    tag: "Passage à l'action",
    action48h: "Bloque ton créneau de revue du dimanche et lance la semaine 1."
  }
];

export const EIGHT_LINKS = [
  { step: 1, name: "Talent", desc: "Ce que tu sais déjà faire naturellement (cuisine, couture, coiffure, comptabilité, rédaction de CV en 48 h…).", icon: "sparkles" },
  { step: 2, name: "Passion", desc: "L'énergie qui te fait aimer ce que tu fais et t'empêche d'abandonner au premier obstacle.", icon: "flame" },
  { step: 3, name: "Mission", desc: "La transformation concrète que tu apportes aux autres et le sens profond de ton activité.", icon: "compass" },
  { step: 4, name: "Preuve", desc: "Des résultats visibles obtenus en 14 jours + ton histoire pour rassurer immédiatement tes futures clientes.", icon: "shield-check" },
  { step: 5, name: "Offre", desc: "Une promesse claire en une phrase et sur une page qui répond à un besoin urgent du marché.", icon: "file-text" },
  { step: 6, name: "Prix", desc: "Un tarif calculé en FCFA (grille à 3 niveaux) qui paie justement ta valeur sans te brader.", icon: "tag" },
  { step: 7, name: "Cliente", desc: "Tes 5 premières clientes payantes trouvées avec la liste de 30 et les 6 scripts WhatsApp.", icon: "users" },
  { step: 8, name: "Liberté", desc: "Les paiements Mobile Money réguliers, la règle des 3 comptes et la fierté d'être autonome.", icon: "wallet" }
];

export const PROGRAM_PARTS = [
  {
    part: "Partie 1",
    title: "Se découvrir",
    chapters: "Chapitres 1 à 5",
    production: "Tes croyances limitantes démontées, ton revenu de liberté chiffré, ton top 3 talents, ta passion choisie, ta mission de vie, ton ikigai et ta compétence n°1 notée sur 20.",
    summary: "Tu poses les bases intérieures et chiffrées : combien te faut-il chaque mois pour être libre, et quelle compétence précise porte ton potentiel financier."
  },
  {
    part: "Partie 2",
    title: "Prouver",
    chapters: "Chapitres 6 à 9",
    production: "Tes 3 preuves concrètes bâties en 14 jours, ton histoire + ta bio en 3 versions, ton test U-F-C-P + portrait de cliente idéale, et les résultats de ton enquête de 10 conversations.",
    summary: "Tu sors du flou pour écouter la vraie demande du quartier et de ton réseau, sans deviner dans le vide."
  },
  {
    part: "Partie 3",
    title: "Accélérer avec l'IA et le digital",
    chapters: "Chapitres 10 à 13",
    production: "Ton profil IA + maîtrise de la formule du bon prompt, ta présence digitale installée en 7 jours (WhatsApp Business & mini page de vente), ton offre vendable en 1 page et ta grille de prix en 6 étapes.",
    summary: "Un téléphone, WhatsApp Business et ton assistant IA te donnent la force de frappe d'une véritable entreprise, même depuis chez toi."
  },
  {
    part: "Partie 4",
    title: "Passer à l'action",
    chapters: "Chapitres 14 et 15",
    production: "Ta liste de 30 contacts, tes 6 scripts de prospection envoyés pour décrocher tes cinq premières clientes, ton tunnel de vente en 5 étapes et ta semaine type de contenu.",
    summary: "Finie la théorie : tu engages de vraies conversations bienveillantes et tu encaisses tes premiers acomptes par Orange Money ou MTN MoMo."
  },
  {
    part: "Partie 5",
    title: "Durer et rayonner",
    chapters: "Chapitres 16 et 17",
    production: "Ton plan de lancement sur 90 jours, la mise en place de la règle des 3 comptes, ton échelle de croissance et ta feuille de route à 12 mois.",
    summary: "Tu transformes tes premières ventes en activité durable et saine, qui respecte ton foyer et sécurise ton avenir."
  }
];

export const ANNEXES = [
  { code: "A", title: "Annexe A : Tableau de suivi sur 12 semaines", desc: "Pour piloter tes actions semaine après semaine sans jamais perdre le fil." },
  { code: "B", title: "Annexe B : Modèle de reçu", desc: "Un modèle professionnel prêt à envoyer après chaque paiement Mobile Money." },
  { code: "C", title: "Annexe C : 30 idées de contenus", desc: "Un mois entier d'idées simples pour tes statuts WhatsApp et publications." },
  { code: "D", title: "Annexe D : 12 objections et réponses", desc: "Quoi répondre mot pour mot face à « c'est trop cher », « je réfléchis » ou « fais-moi crédit »." },
  { code: "E", title: "Annexe E : Dix talents transformés en offres", desc: "Des exemples concrets (couture, cuisine, coiffure, comptabilité, rédaction de CV en 48 h…) pour t'inspirer." },
  { code: "F", title: "Annexe F : Bibliothèque de prompts IA", desc: "Les 12 prompts prêts à copier-coller pour décupler ta vitesse d'exécution." },
  { code: "G", title: "Annexe G : Carte de mission à imprimer", desc: "Ta déclaration de mission à garder sous les yeux chaque matin." },
  { code: "H", title: "Annexe H : Check-list de lancement", desc: "La liste de contrôle complète avant de lancer ton offre au public." }
];

export const VALUE_STACK_ITEMS = [
  { item: "Le Guide pratique PDF remplissable « Ton talent, ta liberté » (50 pages, 17 chapitres en 5 parties)", value: 15000 },
  { item: "Outils 1, 2 & 3 : Détecteur de talents, Boussole de passion & Carte de mission de vie", value: 6000 },
  { item: "Outils 4 & 5 : Matrice de compétences (/20) & Dossier de preuves (histoire + bio en 3 versions)", value: 6500 },
  { item: "Outils 6 & 7 : Modèle d'offre en 1 page & Calculateur de prix en 6 étapes (+ grille à 3 niveaux)", value: 8500 },
  { item: "Outil 8 : Les 6 Scripts de prospection WhatsApp prêts à envoyer, adaptés à ta voix", value: 7500 },
  { item: "Outil 9 & Annexe F : Bibliothèque complète des 12 prompts IA prêts à copier-coller", value: 7000 },
  { item: "Outil 10 & Annexe A : Plan de lancement 90 jours & Tableau de suivi sur 12 semaines", value: 6000 },
  { item: "Annexe C & D : Les 30 idées de contenus + les 12 objections et réponses mot pour mot", value: 6500 },
  { item: "Annexes B, E, G & H : Modèle de reçu, 10 talents transformés en offres, carte de mission & check-list de lancement", value: 5500 }
];

export const OBJECTIONS_BEFORE_BUYING = [
  {
    question: "« Je crains d'acheter un PDF plein de belles phrases générales qui ne m'aide pas concrètement... »",
    answer: "Chaque chapitre se termine par la Règle des 48 heures : une action précise à poser tout de suite. Le PDF de 50 pages est remplissable (de vrais champs pour écrire directement sur ton téléphone ou après impression) et il inclut 10 outils complets pour passer du flou à une offre vendable."
  },
  {
    question: "« Je ne sais pas utiliser l'intelligence artificielle, est-ce que je vais être larguée ? »",
    answer: "Si tu sais envoyer un message sur WhatsApp, tu sais utiliser les 12 prompts fournis dans le guide. Tout est expliqué pas à pas dans la Partie 3 avec la formule exacte du bon prompt à copier-coller."
  },
  {
    question: "« Est-ce que ce guide est réservé à une croyance particulière ? »",
    answer: "Pas du tout. Les invitations « Dimension foi » sont totalement facultatives : que tu croies en Dieu, en l'univers, ou que tu cherches encore, ce guide est pour toi et respecte pleinement ton chemin personnel."
  },
  {
    question: "« Et si je n'ai encore aucune cliente et zéro visibilité sur les réseaux ? »",
    answer: "La Partie 4 est faite pour démarrer sans audience : tu vas bâtir ta liste de 30 contacts proches et utiliser les 6 scripts WhatsApp doux pour décrocher tes premières commandes sans avoir besoin de payer de publicité."
  }
];

export const FAQ_ITEMS = [
  {
    q: "Je n'ai pas de diplôme. Ce guide est-il quand même fait pour moi ?",
    a: "Oui, à 100 %. Tes futures clientes ne paient pas pour un diplôme encadré au mur : elles paient pour qu'on règle leur problème (un repas bien cuisiné, un CV rédigé en 48 h, une tenue bien coupée, des tresses rapides, une comptabilité claire). Le guide t'apprend à prouver ton savoir-faire en 14 jours sans aucun papier officiel."
  },
  {
    q: "Je n'ai pas d'argent pour commencer une activité. Comment faire ?",
    a: "Ce système est conçu pour démarrer avec zéro capital de départ. Tu utilises ce que tu as déjà : ton savoir-faire, ton téléphone, WhatsApp Business et un assistant IA gratuit. Et avec la méthode d'acompte enseignée, tes premières clientes financent tes fournitures."
  },
  {
    q: "Je n'ai pas le temps entre le travail, la maison et les enfants...",
    a: "C'est pour cela qu'existe la Règle des 48 heures : une seule petite action claire par chapitre, faisable en 20 à 30 minutes. Pas besoin d'y passer tes nuits, tu avances étape par étape avec une simple revue rapide chaque dimanche."
  },
  {
    q: "D'autres femmes font déjà exactement la même chose que moi dans mon quartier...",
    a: "C'est une excellente nouvelle : cela prouve que les gens sortent déjà leur argent pour ce service ! Dans la Partie 2 (test U-F-C-P et enquête de 10 conversations) puis dans la Partie 3, tu apprends à te différencier nettement pour qu'on te choisisse TOI."
  },
  {
    q: "Comment vais-je recevoir le guide et est-ce utilisable sur mon téléphone ?",
    a: "Dès ton paiement validé par Mobile Money (Orange Money, MTN MoMo, Wave…) ou carte bancaire, tu accèdes immédiatement au téléchargement. C'est un guide pratique PDF remplissable de 50 pages (avec de vrais champs interactifs) : tu peux écrire directement dedans sur ton téléphone/ordinateur ou l'imprimer."
  },
  {
    q: "Je ne suis pas à l'aise avec la technologie ni avec l'IA...",
    a: "Rassure-toi : si tu sais envoyer un message sur WhatsApp, tu sais commencer dès aujourd'hui. La Partie 3 te guide calmement pour installer WhatsApp Business en 7 jours et te donne 12 prompts IA tout prêts qu'il suffit de copier-coller."
  },
  {
    q: "Et si je ne sais même pas encore quel est mon talent ?",
    a: "C'est tout l'objet du début du guide : dès le diagnostic de départ sur 24 puis dans le Chapitre 2 avec l'Outil 1 (le Détecteur de talents), tu es guidée pas à pas pour faire émerger ta liste de 10 talents et ton top 3."
  },
  {
    q: "Et si j'applique la méthode et que ça ne marche pas pour moi ?",
    a: "Tu es protégée par l'engagement personnel de l'auteure Ebollo Clarince Delboise Marie : garantie 100 % satisfait ou remboursé. Le risque est entièrement pour moi, pas pour toi."
  }
];

export const HERO_HEADLINE_VARIANTS = [
  {
    id: 1,
    title: "Tu as du talent. Ton compte en banque ne le sait pas encore.",
    subtitle: "Découvre ton talent, ta passion et ta mission, prouve-les, puis transforme-les en revenus avec l'IA et le digital, en 90 jours. Même sans diplôme, sans capital et sans audience.",
    angle: "Principal — Choc, identité & contraste immédiat (recommandé)"
  },
  {
    id: 2,
    title: "Arrête de garder en toi ce qui pourrait déjà payer tes factures.",
    subtitle: "La méthode en 8 maillons et 10 outils pour découvrir ta mission, la prouver en 14 jours et décrocher tes premières clientes via WhatsApp et l'IA en 90 jours.",
    angle: "Urgence intérieure & frustration financière"
  },
  {
    id: 3,
    title: "De « On me dit que je suis douée » à « Paiement Mobile Money reçu ».",
    subtitle: "Le guide PDF remplissable de 50 pages (17 chapitres + 10 outils + 12 prompts IA) pour transformer ton savoir-faire en activité rentable sans capital ni audience.",
    angle: "Transformation concrète & ancrage quotidien FCFA"
  },
  {
    id: 4,
    title: "Un téléphone, WhatsApp et un assistant IA suffisent pour lancer ton activité.",
    subtitle: "Pas besoin de boutique ni de diplôme : suis les 17 chapitres pas à pas, remplis les 10 outils et vise tes 5 premières clientes payantes en 90 jours.",
    angle: "Simplicité technologique & accessibilité zéro capital"
  },
  {
    id: 5,
    title: "Combien de mois vas-tu encore perdre avant de monétiser ce que tu sais déjà faire ?",
    subtitle: "50 000 FCFA par mois qui t'échappent font 600 000 FCFA par an. Découvre le chemin complet Talent → Liberté en 8 maillons dès aujourd'hui.",
    angle: "Aversion à la perte & passage à l'action"
  }
];

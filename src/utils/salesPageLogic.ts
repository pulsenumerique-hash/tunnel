/**
 * Fonctions logiques pures pour la page de vente :
 * - Gestion de la date limite réelle (10 janvier 2027 à 23h59 UTC+1)
 * - Calculs financiers (économies, aversion à la perte, empilement de valeur)
 * - Détecteur de placeholders à compléter
 * - Générateur complet du code HTML/CSS/JS autonome prêt à publier ou coller dans Systeme.io
 */

import {
  PRICING,
  PRODUCT_METRICS,
  VALUE_STACK_ITEMS,
  CHECKOUT_URL,
  WHATSAPP_PLACEHOLDER,
  DATE_LABEL,
  BONUS_PLACEHOLDER,
  GARANTIE_PLACEHOLDER,
  AUTHOR_NAME,
  AUTHOR_PHOTO_URL,
  AUTHOR_BIO_PARAGRAPHS,
  TESTIMONIALS,
  TOOLS,
  EIGHT_LINKS,
  PROGRAM_PARTS,
  ANNEXES,
  OBJECTIONS_BEFORE_BUYING,
  FAQ_ITEMS,
} from './salesPageData';

export interface SavingsResult {
  savingsAmount: number;
  discountPercentage: number;
  formattedSavings: string;
}

export interface CountdownParts {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Compare la date actuelle à la date limite fixe 2027-01-10T23:59:59+01:00 (heure du Cameroun, UTC+1).
 * Retourne true tant que le tarif de lancement à 2 000 FCFA est actif.
 */
export function isLaunchPromoActive(now: Date = new Date()): boolean {
  const deadlineMs = new Date(PRICING.launchDeadlineISO).getTime();
  return now.getTime() <= deadlineMs;
}

/**
 * Retourne le prix à afficher sur la page (2 000 FCFA avant la date limite, 9 000 FCFA après).
 * RAPPEL : Ce calcul ne change que l'affichage de la page ; le prix réel sur Chariow doit être ajusté manuellement le 11 janvier 2027.
 */
export function getActivePrice(now: Date = new Date()): number {
  return isLaunchPromoActive(now) ? PRICING.launchPrice : PRICING.regularPrice;
}

/**
 * Calcule le temps restant jusqu'à la date fixe 2027-01-10T23:59:59+01:00.
 * Ne se réinitialise jamais (compte à rebours honnête sur date fixe).
 */
export function getCountdownParts(now: Date = new Date()): CountdownParts {
  const diff = new Date(PRICING.launchDeadlineISO).getTime() - now.getTime();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds };
}

export function calculateSavings(
  regular: number = PRICING.regularPrice,
  current: number = PRICING.launchPrice
): SavingsResult {
  const savingsAmount = Math.max(0, regular - current);
  const discountPercentage = regular > 0 ? Math.round((savingsAmount / regular) * 100) : 0;
  return {
    savingsAmount,
    discountPercentage,
    formattedSavings: `${savingsAmount.toLocaleString('fr-FR')} FCFA`,
  };
}

export function calculateLossOverTime(
  monthlyGain: number = PRICING.monthlyExampleGain,
  months: number
): number {
  return monthlyGain * months;
}

export function calculateTotalValue(items: Array<{ value: number }>): number {
  return items.reduce((acc, curr) => acc + curr.value, 0);
}

export interface PlaceholderCheck {
  token: string;
  label: string;
  section: string;
  required: boolean;
  help: string;
}

export const PLACEHOLDERS_LIST: PlaceholderCheck[] = [
  {
    token: "[LIEN_WHATSAPP]",
    label: "Lien WhatsApp direct de l'auteure / support",
    section: "Bouton flottant WhatsApp « Une question ? »",
    required: true,
    help: "Remplace par ton lien officiel, ex. : https://wa.me/2376XXXXXXXX?text=Bonjour%20Clarince,%20j%27ai%20une%20question%20sur%20Ton%20talent,%20ta%20libert%C3%A9"
  },
  {
    token: "[BONUS]",
    label: "Bonus éventuel du lancement",
    section: "Section 16 (Offre)",
    required: false,
    help: "Si tu offres un bonus réel (ex. audio d'accueil, atelier...), écris-le ici. S'il n'y a pas de bonus, supprime le bloc bonus sans rien inventer."
  },
  {
    token: "Chariow (11 janvier 2027)",
    label: "Vérification du tarif sur Chariow le 11 janvier 2027",
    section: "Compte vendeur Chariow",
    required: true,
    help: "RAPPEL : Le script JS modifie uniquement l'affichage sur la page après le 10 janvier 2027 à 23h59 (UTC+1). Pense à passer manuellement ton produit à 9 000 FCFA sur Chariow le 11 janvier 2027."
  }
];

export function detectPlaceholdersInText(text: string): string[] {
  const matches = text.match(/\[[^\[\]]+\]/g) || [];
  return Array.from(new Set(matches));
}

/**
 * Génère le code HTML/CSS/JS complet et autonome (prêt à publier ou coller dans Systeme.io)
 * avec toutes les 21 sections obligatoires et le script dynamique de date limite.
 */
export function generateStandaloneHtml(): string {
  const totalValue = calculateTotalValue(VALUE_STACK_ITEMS);
  const savings = calculateSavings(PRICING.regularPrice, PRICING.launchPrice);

  const painList = [
    {
      quote: "« On me répète souvent que je suis très douée pour la cuisine, la couture ou le conseil... mais à la fin du mois, mon compte reste à zéro. »",
      sub: "Les compliments font plaisir cinq minutes, mais ils ne paient ni le loyer, ni les frais d'école, ni les urgences."
    },
    {
      quote: "« Je sens au fond de moi que je porte quelque chose de grand, mais je ne vis même pas la moitié de mon potentiel. »",
      sub: "Cette frustration silencieuse de regarder tes dons dormir pendant que les mois filent."
    },
    {
      quote: "« Je dois encore baisser les yeux pour demander 5 000 ou 10 000 FCFA pour mes besoins personnels ou mon propre crédit. »",
      sub: "Dépendre entièrement du bon vouloir d'un tiers étouffe ta dignité et ta liberté de femme."
    },
    {
      quote: "« Je regarde passer les opportunités autour de moi pendant que des femmes moins douées osent vendre tous les jours sur WhatsApp. »",
      sub: "Tu te demandes ce qu'elles ont déclenché que tu n'arrives pas encore à structurer."
    },
    {
      quote: "« Mon petit salaire ou ma bourse s'évapore dès le 5 du mois entre le transport, la maison et les imprévus. »",
      sub: "Courir du matin au soir pour finir le mois dans la peur du lendemain épuise ton moral."
    },
    {
      quote: "« Quand une amie ou une connaissance me demande un service, je n'ose pas fixer un prix de peur qu'on me juge cupide. »",
      sub: "Résultat : tu offres ton temps et ton énergie gratuitement, puis tu te retrouves bloquée financièrement."
    },
    {
      quote: "« J'ai peur de l'échec, peur du regard moqueur de la famille et je ne sais pas par quel maillon commencer concrètement. »",
      sub: "Tu veux agir mais l'absence de méthode claire te garde figée sur place."
    },
    {
      quote: "« Je vois tout le monde parler d'intelligence artificielle et de digital, mais je pense que c'est trop compliqué pour moi. »",
      sub: "Alors que tu as déjà un téléphone et WhatsApp dans tes mains à cet instant précis."
    }
  ];

  const painHtml = painList
    .map(
      (p, i) => `
        <div class="bg-white rounded-2xl p-5 border border-neutral-200 shadow-sm">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-1 rounded">Constat #${i + 1} · « C'est exactement moi »</span>
          <p class="serif-font text-base sm:text-lg font-bold text-[#3B0A16] italic mt-3 mb-2">${p.quote}</p>
          <p class="text-xs sm:text-sm text-neutral-600 border-t border-neutral-100 pt-2">↳ ${p.sub}</p>
        </div>`
    )
    .join('\n');

  const eightLinksHtml = EIGHT_LINKS.map(
    (l) => `
      <div class="bg-[#FAF7F2] rounded-2xl p-4 border border-amber-200/80 text-center">
        <span class="inline-block text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full mb-2">Maillon 0${l.step}</span>
        <h4 class="serif-font font-bold text-[#4A0E17] text-base mb-1">${l.name}</h4>
        <p class="text-xs text-neutral-600 leading-snug">${l.desc}</p>
      </div>`
  ).join('\n');

  const toolsHtml = TOOLS.map(
    (t) => `
      <div class="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="w-9 h-9 rounded-xl bg-amber-100 text-[#D97706] font-black text-sm flex items-center justify-center">${t.number}</span>
            <span class="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">${t.tag}</span>
          </div>
          <h3 class="serif-font text-lg font-bold text-[#4A0E17] mb-2">${t.name}</h3>
          <p class="text-xs sm:text-sm text-neutral-600 mb-3">${t.concreteBenefit}</p>
          ${t.curiosityHook ? `<p class="text-xs font-semibold text-[#5B1527] bg-amber-50/70 p-2.5 rounded-lg border border-amber-200/70 mb-3">🔍 ${t.curiosityHook}</p>` : ''}
        </div>
        <div class="bg-[#FAF7F2] rounded-xl p-3 border border-amber-200/60 text-xs">
          <strong class="block text-[10px] uppercase text-neutral-500">Livrable obtenu :</strong>
          <span class="font-semibold text-neutral-800">${t.deliverable}</span>
        </div>
      </div>`
  ).join('\n');

  const programHtml = PROGRAM_PARTS.map(
    (p) => `
      <div class="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="px-3 py-1 rounded-lg bg-[#5B1527] text-amber-200 font-bold text-xs uppercase">${p.part}</span>
          <span class="text-xs font-bold text-neutral-500">${p.chapters}</span>
        </div>
        <h3 class="serif-font text-xl font-bold text-[#4A0E17] mb-2">${p.title}</h3>
        <p class="text-sm text-neutral-600 mb-3">${p.summary}</p>
        <div class="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-950">
          <strong>Ce que tu auras produit :</strong> ${p.production}
        </div>
      </div>`
  ).join('\n');

  const annexesHtml = ANNEXES.map(
    (a) => `
      <div class="bg-white p-4 rounded-xl border border-amber-200/70">
        <h4 class="font-bold text-[#5B1527] text-xs sm:text-sm mb-1">${a.title}</h4>
        <p class="text-xs text-neutral-600">${a.desc}</p>
      </div>`
  ).join('\n');

  const testimonialsHtml = TESTIMONIALS.map(
    (t) => `
      <article class="bg-white rounded-3xl p-6 sm:p-7 border border-amber-200 shadow-md flex flex-col justify-between text-left">
        <div>
          <div class="flex flex-wrap items-start justify-between gap-2 pb-4 mb-4 border-b border-amber-100">
            <div>
              <h3 class="serif-font text-xl font-black text-[#4A0E17]">${t.firstName}</h3>
              <p class="text-xs font-semibold text-neutral-600 mt-0.5">📍 ${t.city}, ${t.country}</p>
              <p class="text-[11px] font-bold text-[#5B1527] mt-1">${t.activity}</p>
            </div>
            <span class="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">✓ Lectrice du guide</span>
          </div>
          <p class="inline-block text-[11px] font-bold text-amber-950 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg mb-4">✨ Déclic : ${t.discovered}</p>
          <blockquote class="text-sm text-neutral-700 leading-relaxed mb-5 italic">« ${t.quote} »</blockquote>
          ${t.whatsappCaptureUrl ? `<div class="mb-4 rounded-2xl overflow-hidden border border-emerald-200"><img src="${t.whatsappCaptureUrl}" alt="${t.whatsappCaption || t.firstName}" loading="lazy" decoding="async" class="w-full h-auto object-cover" /></div>` : ''}
        </div>
        <div class="bg-[#FAF7F2] rounded-2xl p-4 border border-amber-200/80 space-y-1">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#D97706] block">Changement concret rapporté</span>
          <p class="text-xs sm:text-sm font-bold text-[#4A0E17]">✓ ${t.concreteChange}</p>
          <p class="text-[11px] text-neutral-500">Point de départ : ${t.livedBefore}</p>
        </div>
      </article>`
  ).join('\n');

  const objectionsHtml = OBJECTIONS_BEFORE_BUYING.map(
    (o) => `
      <div class="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-100">
        <p class="font-bold text-[#5B1527] text-xs sm:text-sm mb-1">${o.question}</p>
        <p class="text-xs text-neutral-700 leading-relaxed"><strong>Réponse :</strong> ${o.answer}</p>
      </div>`
  ).join('\n');

  const valueStackHtml = VALUE_STACK_ITEMS.map(
    (v) => `
      <div class="p-4 flex items-center justify-between gap-4 border-b border-neutral-100">
        <span class="text-xs sm:text-sm font-semibold text-neutral-800">✓ ${v.item}</span>
        <span class="font-mono text-xs sm:text-sm font-bold text-neutral-500 shrink-0">${v.value.toLocaleString('fr-FR')} FCFA</span>
      </div>`
  ).join('\n');

  const faqHtml = FAQ_ITEMS.map(
    (f, idx) => `
      <div class="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
        <button type="button" onclick="toggleFaq(${idx})" class="faq-trigger w-full min-h-[52px] p-5 text-left flex items-center justify-between gap-4 font-bold text-[#4A0E17] text-sm sm:text-base cursor-pointer">
          <span>0${idx + 1}. ${f.q}</span>
          <span id="faq-icon-${idx}" class="text-[#D97706] font-bold">+</span>
        </button>
        <div id="faq-body-${idx}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-5 text-xs sm:text-sm text-neutral-600 border-t border-neutral-100 pt-4 bg-[#FAF7F2]/50">
          <p class="mb-3">${f.a}</p>
          <a href="${CHECKOUT_URL}" target="_self" class="min-h-[48px] inline-flex items-center gap-1 font-bold text-[#D97706] hover:underline">
            ➔ Passer à l'action maintenant (<span class="js-dynamic-price">2 000 FCFA</span>)
          </a>
        </div>
      </div>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ton talent, ta liberté | Par ${AUTHOR_NAME}</title>
  <meta name="description" content="Découvre ton talent, ta passion et ta mission, prouve-les, puis transforme-les en revenus avec l'IA et le digital, en 90 jours. Guide pratique PDF remplissable (50 pages) + 10 outils.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    html, body { overflow-x: hidden; }
    body { font-family: 'Poppins', system-ui, sans-serif; background-color: #FAF7F2; color: #241E1E; }
    h1, h2, h3, h4, .serif-font { font-family: 'Playfair Display', Georgia, serif; }
    .btn-pulse { position: relative; overflow: hidden; animation: pulse-glow 2.6s infinite ease-in-out; }
    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 10px 25px -5px rgba(217, 119, 6, 0.4); transform: scale(1); }
      50% { box-shadow: 0 20px 35px -5px rgba(217, 119, 6, 0.6); transform: scale(1.02); }
    }
    @keyframes float-soft {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-9px) scale(1.02); }
    }
    @keyframes shimmer-sheen {
      0% { transform: translateX(-120%) skewX(-18deg); }
      100% { transform: translateX(220%) skewX(-18deg); }
    }
    .btn-pulse::after {
      content: "";
      position: absolute;
      inset: 0;
      width: 45%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.24), transparent);
      transform: translateX(-120%) skewX(-18deg);
      pointer-events: none;
    }
    .btn-pulse:hover::after { animation: shimmer-sheen 0.85s ease forwards; }
    .float-soft { animation: float-soft 6s infinite ease-in-out; }
    .feminine-card { transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease, border-color 0.32s ease; }
    @media (hover: hover) {
      .feminine-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -15px rgba(91, 21, 39, 0.16); }
    }
    @media (prefers-reduced-motion: reduce) {
      .btn-pulse, .float-soft, .btn-pulse:hover::after { animation: none !important; }
      .feminine-card, .reveal { transition: none !important; }
    }
    .lazy-section { content-visibility: auto; contain-intrinsic-size: 1px 550px; }
    .reveal { opacity: 0; transform: translateY(18px) scale(0.99); transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
    .reveal.visible { opacity: 1; transform: translateY(0) scale(1); }
    .promo-expired .promo-only { display: none !important; }
    .promo-expired .regular-only { display: block !important; }
    .regular-only { display: none; }
  </style>
</head>
<body class="antialiased pb-24 md:pb-0">

  <!-- =========================================================================
       1. BANDEAU D'URGENCE VRAIE (masqué automatiquement après le 10 janv 2027)
       ========================================================================= -->
  <div id="launch-banner" class="promo-only bg-[#5B1527] text-white py-2.5 px-4 text-center text-xs md:text-sm font-semibold sticky top-0 z-40 shadow-md">
    <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-2">
      <span class="inline-block w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
      <span>⚡ Prix de lancement <strong>2 000 FCFA</strong> au lieu de <span class="line-through opacity-75">9 000 FCFA</span>, jusqu'au <span class="bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded border border-amber-400/40 font-bold">${DATE_LABEL}</span></span>
      <span id="fixed-countdown" class="text-[11px] bg-black/30 text-amber-300 px-2.5 py-0.5 rounded font-mono font-bold"></span>
    </div>
  </div>

  <!-- =========================================================================
       2. HERO SECTION
       ========================================================================= -->
  <header class="pt-10 pb-14 px-4 md:px-8 max-w-5xl mx-auto text-center">
    <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5B1527]/10 text-[#5B1527] text-xs font-bold uppercase tracking-wider mb-6">
      ✨ Spécial femmes d'Afrique francophone · Cameroun, Côte d'Ivoire, Sénégal, RDC…
    </div>

    <h1 class="serif-font text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#4A0E17] leading-tight mb-6">
      Tu as du talent.<br>
      <span class="text-[#D97706] italic">Ton compte en banque</span> ne le sait pas encore.
    </h1>

    <p class="text-base sm:text-xl text-neutral-700 max-w-2xl mx-auto mb-8 leading-relaxed">
      Découvre ton talent, ta passion et ta mission, prouve-les, puis transforme-les en revenus avec l'IA et le digital, en 90 jours. <strong class="text-neutral-900">Même sans diplôme, sans capital et sans audience.</strong>
    </p>

    <!-- Bloc Prix dynamique (Avant / Après 10 janvier 2027) -->
    <div class="promo-only inline-flex items-center gap-4 bg-white border-2 border-amber-300 px-6 py-3.5 rounded-2xl shadow-sm mb-8">
      <div class="text-left">
        <span class="text-xs uppercase text-neutral-500 font-bold tracking-wider block">Tarif de lancement jusqu'au 10 janvier 2027</span>
        <div class="flex items-baseline gap-2">
          <span class="text-3xl font-extrabold text-[#4A0E17]">2 000 FCFA</span>
          <span class="text-lg line-through text-neutral-400">9 000 FCFA</span>
        </div>
      </div>
      <span class="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">-78% (${savings.formattedSavings} économisés)</span>
    </div>
    <div class="regular-only inline-flex items-center gap-4 bg-white border-2 border-amber-300 px-6 py-3.5 rounded-2xl shadow-sm mb-8">
      <div class="text-left">
        <span class="text-xs uppercase text-neutral-500 font-bold tracking-wider block">Tarif officiel du guide complet</span>
        <span class="text-3xl font-extrabold text-[#4A0E17]">9 000 FCFA</span>
      </div>
    </div>

    <div class="mb-10">
      <a href="${CHECKOUT_URL}" target="_self" class="btn-pulse min-h-[52px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] text-white font-extrabold text-base sm:text-xl shadow-xl uppercase">
        <span>OUI, JE VEUX MON GUIDE (<span class="js-dynamic-price">2 000 FCFA</span>)</span>
      </a>
      <p class="text-xs text-neutral-500 mt-3">🔒 Paiement sécurisé Mobile Money (Orange Money, MTN MoMo, Wave) & Carte · PDF remplissable immédiat</p>
    </div>

    <!-- Mockup CSS du guide 50 pages + 10 outils -->
    <div class="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
      <div class="sm:col-span-5 bg-gradient-to-br from-[#4A0E17] via-[#5B1527] to-[#2B060E] rounded-xl p-5 text-white text-left shadow-xl border-l-4 border-amber-400">
        <div class="flex justify-between text-[10px] text-amber-300 font-bold border-b border-amber-400/30 pb-2 mb-4">
          <span>PDF REMPLISSABLE</span>
          <span>50 PAGES</span>
        </div>
        <h2 class="serif-font text-2xl font-black text-amber-100 leading-tight mb-2">TON TALENT,<br>TA LIBERTÉ</h2>
        <p class="text-[11px] text-neutral-300 italic mb-5">De la découverte de soi aux premières clientes en 90 jours avec l'IA</p>
        <div class="border-t border-amber-400/30 pt-3 flex justify-between items-center text-[10px] text-amber-200">
          <span>${AUTHOR_NAME}</span>
          <span class="font-bold text-amber-300">+ 10 outils</span>
        </div>
      </div>
      <div class="sm:col-span-7 text-left space-y-2 text-xs sm:text-sm text-neutral-700">
        <p class="font-bold text-[#D97706] uppercase text-xs">Format pratique tout-en-un :</p>
        <p>✓ <strong>50 pages PDF remplissables</strong> : vrais champs pour écrire directement ou imprimer.</p>
        <p>✓ <strong>17 chapitres en 5 parties</strong> + diagnostic sur 24 au départ et à la fin.</p>
        <p>✓ <strong>10 outils prêts à l'emploi</strong> dont 6 scripts WhatsApp & 12 prompts IA.</p>
        <p>✓ <strong>8 annexes pratiques</strong> adaptées au contexte local (FCFA, Mobile Money).</p>
      </div>
    </div>
  </header>

  <!-- 3. PREUVE RAPIDE -->
  <section class="border-y border-amber-200 bg-amber-50/70 py-6 px-4">
    <div class="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
      <div class="p-3 bg-white rounded-2xl border border-amber-200/70"><strong class="block text-2xl font-black text-[#5B1527]">17 Chapitres</strong><span class="text-xs text-neutral-600">En 5 parties</span></div>
      <div class="p-3 bg-white rounded-2xl border border-amber-200/70"><strong class="block text-2xl font-black text-[#D97706]">10 Outils</strong><span class="text-xs text-neutral-600">Dont 12 prompts IA</span></div>
      <div class="p-3 bg-white rounded-2xl border border-amber-200/70"><strong class="block text-2xl font-black text-[#5B1527]">50 Pages</strong><span class="text-xs text-neutral-600">PDF remplissable</span></div>
      <div class="p-3 bg-white rounded-2xl border border-amber-200/70"><strong class="block text-2xl font-black text-[#D97706]">90 Jours</strong><span class="text-xs text-neutral-600">Chaîne en 8 maillons</span></div>
    </div>
  </section>

  <!-- 4. MIROIR DE LA DOULEUR -->
  <section class="lazy-section reveal py-16 px-4 max-w-5xl mx-auto">
    <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-4">Dis-moi franchement… Combien de fois t'es-tu reconnue ?</h2>
    <p class="text-center text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto mb-10">Si tu te dis « c'est exactement moi », ce n'est pas un hasard : il te manque simplement le chemin entre ce que tu es et ce que tu gagnes.</p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${painHtml}</div>
  </section>

  <!-- 5. AGITATION (AVERSION À LA PERTE) -->
  <section class="lazy-section reveal py-16 px-4 bg-[#4A0E17] text-white text-center">
    <div class="max-w-4xl mx-auto">
      <h2 class="serif-font text-2xl sm:text-4xl font-black text-amber-100 mb-6">Chaque mois qui passe sans agir te coûte déjà de l'argent.</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-left">
        <div class="bg-white/10 p-6 rounded-2xl"><span class="text-xs text-amber-300 font-bold">1 mois d'attente</span><strong class="block text-3xl font-black mt-1">50 000 FCFA</strong><p class="text-xs text-neutral-300 mt-2">Un complément réaliste qui t'échappe.</p></div>
        <div class="bg-white/10 p-6 rounded-2xl border border-amber-400/50"><span class="text-xs text-amber-300 font-bold">1 an d'attente</span><strong class="block text-3xl font-black text-amber-300 mt-1">600 000 FCFA</strong><p class="text-xs text-neutral-300 mt-2">Plus d'un demi-million non encaissé.</p></div>
        <div class="bg-white/10 p-6 rounded-2xl"><span class="text-xs text-amber-300 font-bold">5 ans d'attente</span><strong class="block text-3xl font-black text-rose-300 mt-1">3 000 000 FCFA</strong><p class="text-xs text-neutral-300 mt-2">3 millions perdus en hésitations.</p></div>
      </div>
      <p class="text-xs text-neutral-300 italic mb-8">* Repère de calcul basé sur un complément de 50 000 FCFA/mois pour mesurer ce que coûte l'attente dans le temps.</p>
      <a href="${CHECKOUT_URL}" target="_self" class="btn-pulse min-h-[52px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold uppercase">J'arrête de perdre ces mois (<span class="js-dynamic-price">2 000 FCFA</span>)</a>
    </div>
  </section>

  <!-- 6 & 7. RÉVÉLATION (8 MAILLONS) + LA SOLUTION -->
  <section class="lazy-section reveal py-16 px-4 max-w-5xl mx-auto">
    <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-4">Ton problème n'est pas le manque de talent. C'est le manque de chemin entre ce que tu es et ce que tu gagnes.</h2>
    <p class="text-center text-sm sm:text-base text-neutral-600 max-w-3xl mx-auto mb-10">Découvre <strong>« La chaîne Talent → Liberté en 8 maillons »</strong>. Un téléphone, WhatsApp et un assistant IA suffisent pour commencer dès les 48 prochaines heures.</p>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">${eightLinksHtml}</div>
    <div class="text-center">
      <a href="${CHECKOUT_URL}" target="_self" class="min-h-[52px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold uppercase">Je veux les 8 maillons maintenant (<span class="js-dynamic-price">2 000 FCFA</span>)</a>
    </div>
  </section>

  <!-- 8. LES 10 OUTILS -->
  <section class="lazy-section reveal py-16 px-4 bg-white border-y border-amber-200">
    <div class="max-w-6xl mx-auto">
      <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-10">Ce que tu vas construire : tes 10 outils concrets</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${toolsHtml}</div>
    </div>
  </section>

  <!-- 9 & 10. PROGRAMME (17 CHAPITRES, 8 ANNEXES) + PLAN 90 JOURS -->
  <section class="lazy-section reveal py-16 px-4 max-w-5xl mx-auto">
    <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-8">17 Chapitres en 5 Parties + 8 Annexes</h2>
    <div class="bg-amber-50 p-5 rounded-2xl border border-amber-200 mb-6 text-xs sm:text-sm"><strong>Avant de commencer :</strong> Diagnostic de départ noté sur 24 (que tu refais à la toute fin dans <em>« Ton engagement et ton score final »</em> pour mesurer ton chemin).</div>
    <div class="space-y-4 mb-10">${programHtml}</div>
    <h3 class="serif-font text-2xl font-bold text-[#4A0E17] mb-4">Les 8 Annexes incluses (A à H)</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">${annexesHtml}</div>

    <div class="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-amber-300 text-center">
      <h3 class="serif-font text-2xl font-black text-[#4A0E17] mb-4">Plan 90 Jours en 3 temps : Fondations · Ventes · Régularité</h3>
      <p class="text-sm text-neutral-700 max-w-2xl mx-auto mb-6">Jalon du plan : <strong>5 clientes payantes cumulées à la semaine 8</strong> pour rythmer ta progression étape par étape pendant tes 90 jours d'action.</p>
      <a href="${CHECKOUT_URL}" target="_self" class="min-h-[52px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold uppercase">Je démarre mon plan 90 jours (<span class="js-dynamic-price">2 000 FCFA</span>)</a>
    </div>
  </section>

  <!-- 11 & 12. POUR QUI / PAS POUR QUI + PROJECTION 90 JOURS -->
  <section class="lazy-section reveal py-16 px-4 bg-[#4A0E17] text-white">
    <div class="max-w-5xl mx-auto">
      <h2 class="serif-font text-2xl sm:text-4xl font-black text-amber-100 text-center mb-6">Ce guide est pour la femme prête à passer à l'action</h2>
      <p class="text-center text-sm text-amber-200 mb-8">Que tu croies en Dieu, en l'univers, ou que tu cherches encore, ce guide est pour toi.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 text-sm">
        <div class="bg-white/10 p-6 rounded-2xl border border-emerald-400/40">
          <h3 class="serif-font text-xl font-bold text-emerald-300 mb-3">✓ Pour toi si :</h3>
          <p>Étudiante, salariée insatisfaite, maman, jeune diplômée, femme au foyer ou petite entrepreneure prête à agir 48 h par chapitre.</p>
        </div>
        <div class="bg-white/10 p-6 rounded-2xl border border-rose-400/40">
          <h3 class="serif-font text-xl font-bold text-rose-300 mb-3">✕ Pas pour toi si :</h3>
          <p>Tu attends un miracle sans ouvrir le guide ni contacter la moindre cliente.</p>
        </div>
      </div>
      <div class="bg-black/30 p-6 rounded-2xl text-center">
        <h3 class="serif-font text-2xl font-bold text-amber-200 mb-2">Imagine-toi dans 90 jours…</h3>
        <p class="text-sm text-neutral-200">La notification Mobile Money d'une cliente satisfaite, la liberté de dire non, et la fierté devant ta famille.</p>
      </div>
    </div>
  </section>

  <!-- 13 & 14. TÉMOIGNAGES DES CLIENTES + AUTEURE -->
  <section class="lazy-section reveal py-16 px-4 max-w-5xl mx-auto">
    <div class="text-center max-w-3xl mx-auto mb-10">
      <span class="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider mb-3 border border-emerald-300">Expériences & Résultats Concrets</span>
      <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] mb-3">Elles ont décidé de passer à l'action. Voici leurs témoignages.</h2>
      <p class="text-sm sm:text-base text-neutral-600">Découvre ce que ces femmes ont vécu, les outils qui ont déclenché le déclic chez elles et les changements concrets qu'elles constatent aujourd'hui.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">${testimonialsHtml}</div>

    <!-- Appel à l'action naturel après les témoignages -->
    <div class="bg-gradient-to-br from-[#4A0E17] via-[#5B1527] to-[#3B0A16] rounded-3xl p-7 sm:p-10 text-center text-white shadow-xl border border-amber-400/30 mb-12">
      <p class="serif-font text-xl sm:text-3xl font-black text-amber-100 max-w-2xl mx-auto leading-snug mb-6">
        Tu peux toi aussi commencer à transformer tes talents en un projet concret. Découvre le guide et passe à l'action.
      </p>
      <a href="${CHECKOUT_URL}" target="_self" class="btn-pulse min-h-[52px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-base sm:text-lg uppercase shadow-xl">
        JE VEUX MON GUIDE
      </a>
      <p class="text-xs text-amber-200/90 mt-3">🔒 Accès immédiat au PDF remplissable (50 pages) · Paiement Mobile Money & Carte</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">${objectionsHtml}</div>

    <div class="feminine-card bg-white rounded-3xl p-6 sm:p-8 border border-rose-200/80 shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div class="md:col-span-4 text-center">
        <!-- Pour Systeme.io sur un autre domaine, remplace src ci-dessous par l'URL hébergée de ta photo si besoin -->
        <img src="${AUTHOR_PHOTO_URL}" alt="${AUTHOR_NAME}" loading="lazy" decoding="async" class="w-44 h-56 mx-auto rounded-2xl object-cover object-top border-4 border-white ring-4 ring-rose-100 shadow-lg" />
        <h3 class="serif-font text-lg font-bold text-[#4A0E17] mt-3">${AUTHOR_NAME}</h3>
      </div>
      <div class="md:col-span-8 text-sm text-neutral-700 space-y-3">
        <span class="inline-block text-xs font-bold uppercase text-[#5B1527] bg-rose-50 px-3 py-1 rounded-full border border-rose-200">♥ Biographie & mot de l'auteure</span>
        ${AUTHOR_BIO_PARAGRAPHS.map((p) => `<p>${p}</p>`).join('\n        ')}
        <p class="italic text-[#4A0E17] bg-rose-50/60 border-l-4 border-rose-400 pl-3 py-2 rounded-r-xl">« Que tu croies en Dieu, en l'univers, ou que tu cherches encore, ce guide a été écrit pour te tendre la main avec bienveillance et exigence. »</p>
      </div>
    </div>
  </section>

  <!-- 15, 16 & 17. EMPILEMENT DE VALEUR, OFFRE & GARANTIE -->
  <section class="lazy-section reveal py-16 px-4 bg-amber-50/50 border-y border-amber-200">
    <div class="max-w-4xl mx-auto">
      <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-8">Ce que tu reçois aujourd'hui</h2>
      <div class="bg-white rounded-3xl border border-neutral-200 shadow-lg overflow-hidden mb-10">
        ${valueStackHtml}
        <div class="p-6 bg-[#FAF7F2] flex flex-wrap justify-between items-center gap-4">
          <div>
            <span class="text-xs text-neutral-500 block">Valeur totale cumulée : <strong class="line-through">${totalValue.toLocaleString('fr-FR')} FCFA</strong></span>
            <span class="promo-only text-xs text-rose-600 font-bold">Prix normal : <span class="line-through">9 000 FCFA</span></span>
          </div>
          <div class="text-right">
            <span class="text-3xl font-black text-[#4A0E17] js-dynamic-price">2 000 FCFA</span>
            <span class="promo-only block text-xs text-emerald-700 font-bold">7 000 FCFA d'économie jusqu'au 10 janvier 2027</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-8 border-4 border-amber-400 shadow-xl text-center mb-10">
        <h3 class="serif-font text-3xl font-black text-[#4A0E17] mb-3">Pack Complet « Ton talent, ta liberté »</h3>
        <p class="text-sm text-neutral-600 mb-4">Bonus inclus : <span class="font-mono bg-amber-100 px-2 py-0.5 rounded font-bold">${BONUS_PLACEHOLDER}</span></p>
        <div class="promo-only mb-4">
          <span class="line-through text-neutral-400 text-lg">9 000 FCFA</span>
          <div class="text-5xl font-black text-[#4A0E17]">2 000 FCFA</div>
          <p class="text-xs text-rose-700 font-bold mt-1">Après le 10 janvier 2027, le guide repasse à 9 000 FCFA.</p>
        </div>
        <div class="regular-only mb-4">
          <div class="text-5xl font-black text-[#4A0E17]">9 000 FCFA</div>
        </div>
        <a href="${CHECKOUT_URL}" target="_self" class="btn-pulse min-h-[56px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-black text-lg uppercase">JE COMMENCE MAINTENANT</a>
        <p class="text-xs text-neutral-500 mt-3">Paiement sécurisé Mobile Money / carte · Accès immédiat au PDF remplissable</p>
      </div>

      <div class="bg-white rounded-3xl p-6 border-2 border-emerald-400 text-center">
        <h3 class="serif-font text-2xl font-bold text-[#4A0E17] mb-2">Garantie : ${GARANTIE_PLACEHOLDER}</h3>
        <p class="text-sm text-neutral-700">Engagement personnel de ${AUTHOR_NAME} : le risque est pour moi, pas pour toi.</p>
      </div>
    </div>
  </section>

  <!-- 18 & 19. FAQ (8 QUESTIONS) + DEUX CHEMINS -->
  <section class="lazy-section reveal py-16 px-4 max-w-4xl mx-auto">
    <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-8">Questions fréquentes</h2>
    <div class="space-y-3 mb-14">${faqHtml}</div>

    <h2 class="serif-font text-2xl sm:text-4xl font-black text-[#4A0E17] text-center mb-6">Dans 90 jours tu seras de toute façon 90 jours plus loin.</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-rose-50 p-6 rounded-2xl border border-rose-300"><h3 class="serif-font font-bold text-rose-950 text-xl mb-2">Chemin 1 : Tu repousses à demain</h3><p class="text-sm text-neutral-700">Dans 90 jours, tu as les mêmes doutes, les mêmes regrets et les mêmes fins de mois.</p></div>
      <div class="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-400"><h3 class="serif-font font-bold text-emerald-950 text-xl mb-2">Chemin 2 : Tu agis maintenant</h3><p class="text-sm text-neutral-700 mb-4">Tu construis tes 8 maillons avec les 10 outils et tu vises tes premières clientes payantes.</p><a href="${CHECKOUT_URL}" target="_self" class="w-full min-h-[48px] inline-flex items-center justify-center rounded-xl bg-emerald-700 text-white font-bold uppercase text-sm">Je choisis le Chemin 2 (<span class="js-dynamic-price">2 000 FCFA</span>)</a></div>
    </div>
  </section>

  <!-- 20 & 21. APPEL FINAL & P.-S. -->
  <section class="lazy-section reveal py-16 px-4 max-w-3xl mx-auto text-center">
    <h2 class="serif-font text-3xl sm:text-4xl font-black text-[#4A0E17] mb-4">Dernier appel avant passage à l'action</h2>
    <p class="promo-only text-sm font-bold text-rose-700 mb-6">Tarif de lancement à 2 000 FCFA valable jusqu'au ${DATE_LABEL}.</p>
    <a href="${CHECKOUT_URL}" target="_self" class="btn-pulse min-h-[56px] inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-black text-lg uppercase mb-10">J'ACHÈTE MON GUIDE (<span class="js-dynamic-price">2 000 FCFA</span>)</a>

    <div class="bg-white rounded-3xl p-6 border border-neutral-200 text-left text-sm space-y-3">
      <p><strong>P.-S. —</strong> Ce guide PDF remplissable (50 pages, 17 chapitres, 10 outils, 8 annexes) t'apporte la méthode complète Talent → Liberté en 8 maillons avec l'IA.</p>
      <p><strong>Garantie :</strong> ${GARANTIE_PLACEHOLDER}. Le risque est pour moi, pas pour toi.</p>
      <p class="promo-only"><strong>Urgence vraie :</strong> Après le ${DATE_LABEL}, le guide repasse définitivement à 9 000 FCFA.</p>
      <a href="${CHECKOUT_URL}" target="_self" class="min-h-[48px] inline-flex items-center font-bold text-[#D97706] hover:underline">➔ Télécharger « Ton talent, ta liberté » maintenant (<span class="js-dynamic-price">2 000 FCFA</span>)</a>
    </div>
  </section>

  <!-- BOUTON FLOTTANT WHATSAPP -->
  <a href="${WHATSAPP_PLACEHOLDER}" target="_blank" rel="noopener noreferrer" class="fixed bottom-20 md:bottom-6 right-4 z-40 min-h-[48px] inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full font-bold text-sm shadow-xl">
    💬 Une question ?
  </a>

  <!-- BOUTON STICKY MOBILE -->
  <div class="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-amber-200 p-3 md:hidden flex items-center justify-between gap-3">
    <div>
      <span class="promo-only text-[10px] line-through text-neutral-400 block">9 000 FCFA</span>
      <span class="text-lg font-black text-[#4A0E17] js-dynamic-price">2 000 FCFA</span>
    </div>
    <a href="${CHECKOUT_URL}" target="_self" class="flex-1 min-h-[50px] inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-sm uppercase">J'achète</a>
  </div>

  <!-- =========================================================================
       BLOC SCRIPT DATE LIMITE, COMPTE À REBOURS FIXE & ACCORDÉON FAQ
       =========================================================================
       COMMENT MODIFIER FACILEMENT LA DATE ET LES PRIX :
       1. Modifie LAUNCH_DEADLINE_ISO ci-dessous (format ISO avec fuseau Cameroun +01:00).
       2. Modifie LAUNCH_PRICE et REGULAR_PRICE si besoin.

       RAPPEL TRÈS IMPORTANT POUR MOI :
       Ce script ne change QUE l'affichage de la page (bandeau, prix, textes promo).
       Le prix réel du paiement se règle sur Chariow ; je dois le modifier moi-même
       sur mon tableau de bord Chariow le 11 janvier 2027.
       ========================================================================= -->
  <script>
    (function () {
      var LAUNCH_DEADLINE_ISO = "2027-01-10T23:59:59+01:00";
      var LAUNCH_PRICE_TEXT = "2 000 FCFA";
      var REGULAR_PRICE_TEXT = "9 000 FCFA";

      var deadlineMs = new Date(LAUNCH_DEADLINE_ISO).getTime();
      var priceEls = document.querySelectorAll('.js-dynamic-price');
      var countdownEl = document.getElementById('fixed-countdown');

      function applyPricingState() {
        var nowMs = Date.now();
        var isExpired = nowMs > deadlineMs;

        if (isExpired) {
          document.body.classList.add('promo-expired');
          priceEls.forEach(function (el) { el.textContent = REGULAR_PRICE_TEXT; });
        } else {
          document.body.classList.remove('promo-expired');
          priceEls.forEach(function (el) { el.textContent = LAUNCH_PRICE_TEXT; });
          if (countdownEl) {
            var diff = Math.max(0, deadlineMs - nowMs);
            var s = Math.floor(diff / 1000);
            var d = Math.floor(s / 86400);
            var h = Math.floor((s % 86400) / 3600);
            var m = Math.floor((s % 3600) / 60);
            var sec = s % 60;
            countdownEl.textContent = d + "j " + String(h).padStart(2, "0") + "h " + String(m).padStart(2, "0") + "m " + String(sec).padStart(2, "0") + "s";
          }
        }
      }

      applyPricingState();
      setInterval(applyPricingState, 1000);

      // Accordéon FAQ
      window.toggleFaq = function (idx) {
        var body = document.getElementById('faq-body-' + idx);
        var icon = document.getElementById('faq-icon-' + idx);
        if (!body) return;
        var isHidden = body.classList.contains('hidden');
        body.classList.toggle('hidden');
        if (icon) icon.textContent = isHidden ? '−' : '+';
      };

      // Micro-animation d'apparition au scroll
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
      } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
      }
    })();
  </script>
</body>
</html>`;
}

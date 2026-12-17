import React from 'react';
import { VALUE_STACK_ITEMS, PRICING, BONUS_PLACEHOLDER, GARANTIE_PLACEHOLDER } from '../utils/salesPageData';
import { calculateTotalValue, calculateSavings } from '../utils/salesPageLogic';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton, PlaceholderBadge } from './CommonUI';
import { Check, ShieldCheck, Gift, Zap, Layers, Smartphone, Lock } from 'lucide-react';

export const OfferAndGuarantee: React.FC = () => {
  const { promoActive, formattedActivePrice, formattedRegularPrice, deadlineLabel } = useLaunchPricing();
  const totalValue = calculateTotalValue(VALUE_STACK_ITEMS);
  const savings = calculateSavings(PRICING.regularPrice, PRICING.launchPrice);

  return (
    <>
      {/* 15. EMPILEMENT DE VALEUR + ANCRAGE DE PRIX */}
      <section id="section-15-empilement" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5B1527]/10 text-[#5B1527] text-xs font-black uppercase tracking-wider mb-4 border border-[#5B1527]/20">
            <Layers className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Récapitulatif de Valeur</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Ce que tu reçois concrètement<br />
            <span className="text-[#D97706] italic">dans ton pack complet :</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600">
            Si tu devais payer un accompagnement ou assembler chaque outil séparément, voici la valeur réelle et cohérente de chacun de ces éléments :
          </p>
        </div>

        {/* Tableau d'empilement de valeur */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-xl overflow-hidden mb-12">
          <div className="bg-gradient-to-r from-[#4A0E17] to-[#5B1527] text-white p-4 sm:p-5 flex justify-between items-center text-xs sm:text-sm font-bold">
            <span className="uppercase tracking-wider">Ce que tu reçois</span>
            <span className="uppercase tracking-wider">Valeur estimée</span>
          </div>

          <div className="divide-y divide-neutral-100">
            {VALUE_STACK_ITEMS.map((item, index) => (
              <div key={index} className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-amber-50/40 transition-colors">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-neutral-800">
                    {item.item}
                  </span>
                </div>
                <span className="font-mono text-xs sm:text-sm font-bold text-neutral-500 shrink-0">
                  {item.value.toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            ))}
          </div>

          {/* Totaux & Ancrage */}
          <div className="bg-[#FAF7F2] p-6 border-t-2 border-amber-300 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm text-neutral-600">
              <span className="font-medium">Valeur totale cumulée de l'ensemble :</span>
              <span className="font-mono text-base font-bold line-through text-neutral-400">
                {totalValue.toLocaleString('fr-FR')} FCFA
              </span>
            </div>

            {promoActive && (
              <div className="flex items-center justify-between text-xs sm:text-sm text-neutral-600">
                <span className="font-medium">Prix normal après le lancement :</span>
                <span className="font-mono text-base font-bold line-through text-rose-500">
                  {formattedRegularPrice}
                </span>
              </div>
            )}

            <div className="pt-3 border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706] block">
                  {promoActive ? 'Prix de lancement aujourd’hui :' : 'Tarif officiel du guide complet :'}
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#4A0E17]">
                  {formattedActivePrice}
                </span>
              </div>

              {promoActive && (
                <div className="text-left sm:text-right">
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300">
                    Soit {savings.formattedSavings} d'économie ({savings.discountPercentage}%)
                  </span>
                  <span className="text-[11px] text-neutral-500 block mt-1">
                    Valable jusqu'au <PlaceholderBadge token={deadlineLabel} label="Date limite" />
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comparaison coût de l'inaction et formation classique */}
        <div className="bg-amber-50/70 rounded-2xl p-6 border border-amber-200 text-xs sm:text-sm text-neutral-700 leading-relaxed mb-12">
          <p className="mb-2">
            <strong>Compare honnêtement avant de décider :</strong>
          </p>
          <ul className="space-y-1.5 list-disc pl-5">
            <li>Une formation classique en salle coûte facilement entre <strong>50 000 FCFA et 150 000 FCFA</strong>, sans garantie de suivi ni outils prêts à remplir.</li>
            <li>Le coût de l'inaction est de <strong>50 000 FCFA par mois</strong> qui continuent de t'échapper si tu remets encore ton projet à plus tard.</li>
            <li>Ce guide complet de <strong>50 pages PDF remplissable</strong> avec ses <strong>17 chapitres, 10 outils (dont 12 prompts IA) et 8 annexes</strong> te coûte aujourd'hui seulement <strong>{formattedActivePrice}</strong>.</li>
          </ul>
        </div>
      </section>

      {/* 16. L'OFFRE COMPLÈTE */}
      <section id="section-16-offre" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF7F2] via-amber-50 to-[#FAF7F2] relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border-4 border-amber-400 shadow-2xl relative overflow-hidden">
            {promoActive && (
              <div className="absolute top-6 -right-12 bg-[#D97706] text-white text-[10px] sm:text-xs font-black uppercase tracking-wider py-1.5 px-12 rotate-45 shadow-md">
                -78% LANCEMENT
              </div>
            )}

            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
                Offre Complète Tout-en-Un
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#4A0E17] leading-tight mb-3">
                Ton talent, ta liberté
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                Le guide PDF remplissable (50 pages, 17 chapitres) + les 10 outils + les 8 annexes pratiques
              </p>
            </div>

            {/* Checklist of what's inside */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 bg-[#FAF7F2] p-5 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Guide PDF remplissable (50 pages, vrais champs)</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>17 chapitres en 5 parties + diagnostic /24</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Outils 1 à 5 : Talents, Passion, Mission, Matrice /20, Preuves</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Outils 6 à 10 : Offre 1 page, Prix 6 étapes, Scripts, IA, 90 j</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>12 Prompts IA + 6 Scripts WhatsApp prêts</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>8 Annexes A à H (suivi 12 sem., reçu, 30 idées, 12 objections…)</span>
              </div>
            </div>

            {/* Bonus Placeholder [BONUS] */}
            <div className="mb-8 p-4 rounded-2xl bg-amber-100/60 border border-amber-300 text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 mb-1">
                <Gift className="w-4 h-4 text-amber-700" />
                <span>BONUS INCLUS :</span>
              </div>
              <div className="text-xs text-neutral-700">
                <PlaceholderBadge token={BONUS_PLACEHOLDER} label="Bonus éventuel (laisser vide ou retirer s'il n'y en a pas)" />
              </div>
            </div>

            {/* Price Box */}
            <div className="text-center mb-8 bg-gradient-to-r from-amber-50 via-white to-amber-50 p-6 rounded-2xl border border-amber-200">
              {promoActive ? (
                <>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-1">
                    PRIX NORMAL : <span className="line-through">{formattedRegularPrice}</span>
                  </span>
                  <div className="text-4xl sm:text-6xl font-black text-[#4A0E17] tracking-tight mb-2">
                    {formattedActivePrice}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-rose-700">
                    Après le 10 janvier 2027, le guide repasse à 9 000 FCFA.
                  </p>
                </>
              ) : (
                <>
                  <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                    TARIF OFFICIEL
                  </span>
                  <div className="text-4xl sm:text-6xl font-black text-[#4A0E17] tracking-tight mb-2">
                    {formattedRegularPrice}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-emerald-700">
                    Paiement unique · Accès à vie immédiat
                  </p>
                </>
              )}
            </div>

            {/* Big CTA Button */}
            <div className="mb-6">
              <BuyButton
                label="JE COMMENCE MAINTENANT"
                subtext="Paiement sécurisé · Mobile Money / carte · Accès immédiat au PDF remplissable"
                badge={promoActive ? `Tarif spécial ${formattedActivePrice}` : 'Accès immédiat'}
              />
            </div>

            {/* Security Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center pt-4 border-t border-neutral-100 text-xs text-neutral-500">
              <div className="flex items-center justify-center gap-1.5">
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>Paiement 100 % sécurisé</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#D97706]" />
                <span>Mobile Money & Carte bancaire</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Accès immédiat au PDF</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. LA GARANTIE */}
      <section id="section-17-garantie" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-400/80 shadow-lg text-center sm:text-left flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 shadow-inner">
            <ShieldCheck className="w-12 h-12" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Engagement Personnel de l'Auteure
            </span>

            <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#4A0E17]">
              « Le risque est pour moi, pas pour toi. »
            </h3>

            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              Je m'engage personnellement pour que tu avances avec confiance grâce à ce guide pratique de 50 pages et ses 10 outils.
            </p>

            <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-medium flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <PlaceholderBadge token={GARANTIE_PLACEHOLDER} label="Garantie officielle" />
              <span>— Si ce guide pratique ne correspond pas à tes attentes, tu es couverte par notre garantie satisfait ou remboursé.</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

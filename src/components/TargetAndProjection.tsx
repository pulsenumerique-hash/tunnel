import React from 'react';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton } from './CommonUI';
import { Check, X, Bell, Sparkles, Heart } from 'lucide-react';

export const TargetAndProjection: React.FC = () => {
  const { formattedActivePrice } = useLaunchPricing();

  return (
    <>
      {/* 11. POUR QUI / PAS POUR QUI */}
      <section id="section-11-cible" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5B1527]/10 text-[#5B1527] text-xs font-black uppercase tracking-wider mb-4 border border-[#5B1527]/20">
            <span>Est-ce pour toi ?</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Ce guide est pour la femme qui est prête<br />
            <span className="text-[#D97706] italic">à passer à l'action.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 mb-4">
            Que tu croies en Dieu, en l'univers, ou que tu cherches encore, ce guide est pour toi : il propose des invitations « Dimension foi » facultatives pour nourrir ton élan intérieur, tout en te donnant une méthode 100 % concrète.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {/* OUI C'EST POUR TOI */}
          <div className="bg-emerald-50/60 rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black">
                <Check className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-black text-emerald-950">
                  C'EST FAIT POUR TOI SI :
                </h3>
                <span className="text-xs text-emerald-800 font-bold">Tu veux avancer avec méthode</span>
              </div>
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-neutral-800 font-medium">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span><strong>Étudiante ou jeune diplômée</strong> qui refuse d'attendre qu'on lui donne une chance et veut créer ses propres revenus dès maintenant.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span><strong>Salariée insatisfaite</strong> dont la paie ne couvre plus le mois et qui cherche un projet digne, faisable le soir ou le week-end.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span><strong>Maman ou femme au foyer</strong> qui souhaite contribuer avec fierté tout en restant disponible pour sa famille.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                <span><strong>Petite entrepreneure ou artisane</strong> (couture, cuisine, coiffure, comptabilité, rédaction de CV…) prête à structurer son offre et ses prix avec l'IA.</span>
              </li>
            </ul>
          </div>

          {/* NON CE N'EST PAS POUR TOI */}
          <div className="bg-rose-50/60 rounded-3xl p-6 sm:p-8 border-2 border-rose-300 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center font-black">
                <X className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-black text-rose-950">
                  CE N'EST PAS POUR TOI SI :
                </h3>
                <span className="text-xs text-rose-800 font-bold">Ne commande pas dans ce cas</span>
              </div>
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-neutral-800 font-medium">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                <span>Tu cherches une formule magique pour gagner de l'argent sans lire les 17 chapitres ni remplir tes outils.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                <span>Tu refuses catégoriquement d'envoyer un seul message bienveillant à ta liste de 30 contacts.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                <span>Tu penses que l'intelligence artificielle est impossible à utiliser malgré nos 12 prompts prêts à copier.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                <span>Tu n'es pas prête à poser une petite action toutes les 48 heures pour ton propre avenir.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 12. IDENTITÉ ET PROJECTION */}
      <section id="section-12-projection" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4A0E17] via-[#5B1527] to-[#380E17] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-amber-300 border border-white/20 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Ferme les yeux un instant…</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-amber-100 leading-tight mb-6">
            Imagine-toi dans exactement 90 jours…
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tu as rempli ton guide de 50 pages, suivi les 8 maillons et appliqué les actions des 48 heures. Regarde ce qui change dans ta journée :
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left mb-12">
            {/* Visual notification card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-amber-400/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold block">
                    Premier paiement Mobile Money
                  </span>
                  <span className="text-xs text-neutral-300">La notification qui change tout</span>
                </div>
              </div>
              <p className="font-mono text-sm sm:text-base font-bold text-white bg-black/30 p-3 rounded-xl border border-white/10 mb-3">
                « Orange Money / MTN MoMo : Vous avez reçu votre premier paiement pour votre offre. »
              </p>
              <p className="text-xs text-neutral-300">
                Ce moment précis où ton téléphone vibre, non pas pour une mauvaise nouvelle, mais parce que quelqu'un vient de payer avec gratitude pour ton talent.
              </p>
            </div>

            {/* Freedom card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#D97706] text-white flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-amber-300 font-bold block">
                    La liberté de dire non & la fierté
                  </span>
                  <span className="text-xs text-neutral-300">Devant ta famille</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed mb-3">
                Tu as la liberté de dire non aux offres mal payées et aux humiliations silencieuses. Tu participes aux dépenses avec le sourire, et tu vois la fierté briller dans les yeux de ta famille.
              </p>
              <p className="text-xs text-amber-200 font-semibold italic">
                Tu n'es plus « celle qui a des idées ». Tu es devenue la femme qui passe à l'action et qui encaisse dignement.
              </p>
            </div>
          </div>

          <BuyButton
            label={`JE PASSE À L'ACTION AUJOURD'HUI (${formattedActivePrice})`}
            subtext="Ton guide PDF remplissable (50 pages) + 10 outils livrés immédiatement"
          />
        </div>
      </section>
    </>
  );
};

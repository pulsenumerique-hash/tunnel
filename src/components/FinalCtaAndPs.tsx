import React from 'react';
import { GARANTIE_PLACEHOLDER, CHECKOUT_URL } from '../utils/salesPageData';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton, PlaceholderBadge } from './CommonUI';
import { Clock, CheckCircle2 } from 'lucide-react';

export const FinalCtaAndPs: React.FC = () => {
  const { promoActive, formattedActivePrice, formattedRegularPrice, deadlineLabel } = useLaunchPricing();

  return (
    <>
      {/* 20. APPEL FINAL */}
      <section id="section-20-appel-final" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF7F2] to-amber-100/60 border-t border-amber-200 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B1527] text-white text-xs font-black uppercase tracking-wider mb-6">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{promoActive ? 'Dernière Chance au Tarif de Lancement' : 'Passe à l’Action Maintenant'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#4A0E17] leading-tight mb-6">
            Ton talent mérite d'être reconnu.<br />
            <span className="text-[#D97706] italic">Et justement rémunéré.</span>
          </h2>

          <p className="text-base sm:text-xl text-neutral-700 max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
            {promoActive ? (
              <>
                Pour seulement <strong>{formattedActivePrice}</strong> (au lieu de {formattedRegularPrice}), reçois dès ce soir le système complet pour découvrir ton talent, ta mission et décrocher tes premières clientes en 90 jours.
              </>
            ) : (
              <>
                Reçois dès ce soir le système complet pour découvrir ton talent, ta mission et décrocher tes premières clientes en 90 jours pour <strong>{formattedRegularPrice}</strong>.
              </>
            )}
          </p>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-xl max-w-2xl mx-auto mb-10 text-left">
            <h3 className="font-serif-display text-lg font-bold text-[#4A0E17] mb-4 text-center">
              Récapitulatif immédiat de ce que tu télécharges :
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Le Guide PDF remplissable (50 pages, vrais champs interactifs).</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>17 chapitres en 5 parties + diagnostic /24 au début et à la fin.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Les 10 outils complets (dont les 6 scripts WhatsApp & les 12 prompts IA).</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Les 8 annexes pratiques (A à H) + Plan de lancement 90 jours.</span>
              </li>
            </ul>

            {promoActive && (
              <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#5B1527]">
                <span>Tarif de lancement 2 000 FCFA valable jusqu'au :</span>
                <PlaceholderBadge token={deadlineLabel} label="Date limite réelle" />
              </div>
            )}
          </div>

          <BuyButton
            label={`JE COMMENCE MAINTENANT (${formattedActivePrice})`}
            subtext="Paiement sécurisé · Mobile Money / carte · Accès immédiat au PDF remplissable"
            badge="Livraison instantanée"
          />
        </div>
      </section>

      {/* 21. POST-SCRIPTUM (P.-S.) */}
      <section id="section-21-ps" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto border-t border-amber-200">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <p className="font-serif-display font-bold text-base sm:text-lg text-[#4A0E17]">
            P.-S. — Tu as fait défiler la page jusqu'en bas ? Voici l'essentiel en 3 points :
          </p>

          <p>
            <strong>1. Le bénéfice principal :</strong> « Ton talent, ta liberté » (50 pages PDF remplissable, 17 chapitres, 10 outils, 8 annexes) te donne « La chaîne Talent → Liberté en 8 maillons » pour transformer ce que tu sais faire en revenus avec l'IA et le digital, en 90 jours.
          </p>

          <p>
            <strong>2. La garantie :</strong> Tu avances sereinement grâce à notre garantie <PlaceholderBadge token={GARANTIE_PLACEHOLDER} label="Garantie officielle" />. Le risque est pour moi, pas pour toi.
          </p>

          {promoActive ? (
            <p>
              <strong>3. L'urgence vraie :</strong> Le tarif de lancement de <strong>2 000 FCFA</strong> prend fin le <PlaceholderBadge token={deadlineLabel} label="Date limite" />. Après le 10 janvier 2027, le guide repasse à son prix normal de <strong>9 000 FCFA</strong>.
            </p>
          ) : (
            <p>
              <strong>3. Passe à l'action aujourd'hui :</strong> Chaque mois qui passe sans agir te coûte déjà du temps et de l'argent. Commence maintenant pour <strong>9 000 FCFA</strong>.
            </p>
          )}

          <div className="pt-4 text-center">
            <a
              href={CHECKOUT_URL}
              target="_self"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-extrabold text-[#D97706] hover:text-[#B45309] hover:bg-amber-100/50 hover:underline transition-all"
            >
              <span>➔ Clique ici pour télécharger ton guide maintenant ({formattedActivePrice})</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-neutral-500 space-y-2">
          <p>© {new Date().getFullYear()} « Ton talent, ta liberté » — Tous droits réservés.</p>
          <p>Auteure : Ebollo Clarince Delboise Marie</p>
          <p className="text-[11px] text-neutral-400">
            Les repères chiffrés (comme le jalon de 5 clientes à la semaine 8 ou l'exemple de 50 000 FCFA/mois) sont des objectifs pratiques pour guider ta progression étape par étape.
          </p>
        </footer>
      </section>
    </>
  );
};

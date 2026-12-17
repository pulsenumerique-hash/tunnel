import React from 'react';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton } from './CommonUI';
import { HeartCrack, AlertTriangle, ArrowRight } from 'lucide-react';

export const PainAndLoss: React.FC = () => {
  const { formattedActivePrice } = useLaunchPricing();

  const painPhrases = [
    {
      quote: "« Tout le monde me répète que je suis super douée pour la cuisine, la couture ou le conseil... mais à la fin du mois, mon compte reste désespérément à sec. »",
      reflection: "Les compliments réchauffent le cœur cinq minutes, mais ils ne paient ni le loyer ni les factures d'électricité."
    },
    {
      quote: "« Je sens profondément que je ne vis pas tout ce que je porte en moi, comme si mes vrais dons restaient enfermés sans jamais servir. »",
      reflection: "Cette frustration silencieuse te ronge : savoir que tu es faite pour plus grand et rester spectatrice de ta propre vie."
    },
    {
      quote: "« Je dois encore baisser la tête et demander 5 000 ou 10 000 FCFA pour mes besoins personnels, mes mèches ou mon propre crédit téléphonique. »",
      reflection: "Cette dépendance quotidienne te pèse lourdement sur la gorge et étouffe ta fierté de femme."
    },
    {
      quote: "« Je vois passer les opportunités autour de moi pendant que d'autres femmes moins douées osent vendre sur WhatsApp et encaissent chaque semaine. »",
      reflection: "Tu te demandes avec amertume : qu'est-ce qu'elles ont compris que je n'arrive pas à débloquer ?"
    },
    {
      quote: "« Mon salaire actuel ou ma petite bourse disparaît dès le 5 du mois dans le transport, le loyer et les charges de la maison. »",
      reflection: "Travailler dur du matin au soir pour n'avoir aucun reste d'argent te vide moralement."
    },
    {
      quote: "« Quand une amie ou une tante me demande un service, je n'ose jamais fixer un vrai prix de peur de paraître ingrate ou cupide. »",
      reflection: "Résultat : tu passes des journées entières à travailler gratuitement pendant que les autres profitent de ton talent."
    },
    {
      quote: "« J'ai plein d'idées brillantes dans la tête, mais je ne sais pas laquelle choisir ni comment prouver que je suis capable avant de vendre. »",
      reflection: "La surcharge mentale te paralyse, les mois défilent et rien de concret ne se matérialise."
    },
    {
      quote: "« On m'a dit qu'il fallait un gros capital, un sponsor ou une boutique pour démarrer. Et j'ai l'impression que l'IA et le digital sont réservés aux informaticiennes. »",
      reflection: "Ces deux mythes t'ont déjà fait perdre des mois précieux alors qu'un téléphone et WhatsApp suffisent pour commencer."
    },
    {
      quote: "« Les mois passent vite. Je sens au fond de mes tripes que je vaux 10 fois mieux que la vie étriquée que je mène aujourd'hui. »",
      reflection: "Ce sentiment d'injustice intérieure est le signal exact qu'il est temps de construire ta liberté maillon après maillon."
    }
  ];

  return (
    <>
      {/* 4. MIROIR DE LA DOULEUR (PAS) */}
      <section id="section-4-douleur" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-bold uppercase tracking-wider mb-3">
            <HeartCrack className="w-3.5 h-3.5 text-rose-600" />
            <span>Miroir de la vérité</span>
          </span>
          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Dis-moi franchement… Combien de fois t'es-tu reconnue là-dedans ?
          </h2>
          <p className="text-base sm:text-lg text-neutral-600">
            Lis ces phrases lentement. Si au moins 3 d'entre elles résonnent dans ta poitrine, tu n'es ni en retard, ni incapable. Il te manque simplement le chemin exact entre ce que tu es et ce que tu gagnes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-12">
          {painPhrases.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80 shadow-xs hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md">
                    Constat n°{index + 1}
                  </span>
                  <span className="text-xs font-bold text-neutral-400">« C'est exactement moi »</span>
                </div>
                <p className="font-serif-display text-base sm:text-lg font-bold text-[#3B0A16] italic leading-snug mb-3">
                  {item.quote}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 border-t border-neutral-100 pt-3 flex items-start gap-2">
                <span className="text-amber-600 font-bold">↳</span>
                <span>{item.reflection}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-600 p-6 rounded-r-2xl shadow-xs text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#4A0E17] mb-1">
              Tu as reconnu ta propre voix ?
            </h3>
            <p className="text-sm text-neutral-700">
              Ce n'est pas une fatalité. Regarde combien cette attente te coûte déjà, puis découvre la chaîne exacte en 8 maillons.
            </p>
          </div>
          <a
            href="#section-6-revelation"
            className="shrink-0 min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#5B1527] text-white text-xs sm:text-sm font-bold hover:bg-[#3B0A16] transition-colors"
          >
            <span>Voir la révélation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 5. AGITATION (AVERSION À LA PERTE) */}
      <section id="section-5-agitation" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#4A0E17] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/30 text-xs font-bold uppercase tracking-wider mb-6">
            <AlertTriangle className="w-4 h-4 text-amber-300" />
            <span>Le coût invisible de l'inaction</span>
          </div>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-amber-100 leading-tight mb-6">
            Chaque mois qui passe sans agir<br className="hidden sm:inline" />
            <span className="text-[#F59E0B]"> te coûte déjà de l'argent.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            On croit souvent que repousser au mois prochain est gratuit. C'est faux. Faisons ensemble un calcul simple et honnête :
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 text-left">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 block mb-2">
                En 1 seul mois
              </span>
              <span className="text-3xl sm:text-4xl font-black text-white block mb-1">
                50 000 FCFA
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed">
                De plus par mois : un petit complément réaliste qui t'échappe chaque 30 jours (la popote, le crédit, les factures).
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-amber-400/40 relative shadow-xl">
              <span className="absolute -top-3 right-4 bg-[#D97706] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                12 mois perdus
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 block mb-2">
                En 1 an d'attente
              </span>
              <span className="text-3xl sm:text-4xl font-black text-amber-300 block mb-1">
                600 000 FCFA
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Plus d'un demi-million de FCFA qui auraient pu payer une formation, alléger tes dettes ou sécuriser ta famille.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 block mb-2">
                En 5 ans d'hésitation
              </span>
              <span className="text-3xl sm:text-4xl font-black text-rose-300 block mb-1">
                3 000 000 FCFA
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Trois millions de FCFA envolés en doutes et en « je verrai plus tard », pendant que le coût de la vie monte.
              </p>
            </div>
          </div>

          <div className="bg-black/30 rounded-2xl p-4 border border-white/10 max-w-2xl mx-auto mb-10 text-xs text-neutral-300 italic">
            * <strong>Repère de calcul :</strong> Exemple mathématique basé sur un complément de 50 000 FCFA/mois pour mesurer concrètement ce que représente l'attente dans le temps.
          </div>

          <div className="pt-2">
            <BuyButton
              label={`J'ARRÊTE DE PERDRE CES MOIS (${formattedActivePrice})`}
              subtext="Passe à l'action aujourd'hui avec un plan structuré en 90 jours"
              badge="Accès immédiat au guide complet"
            />
          </div>
        </div>
      </section>
    </>
  );
};

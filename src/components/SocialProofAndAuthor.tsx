import React from 'react';
import {
  AUTHOR_NAME,
  AUTHOR_BIO_PARAGRAPHS,
  PHOTO_PLACEHOLDER,
  GARANTIE_PLACEHOLDER,
  TESTIMONIALS,
  OBJECTIONS_BEFORE_BUYING
} from '../utils/salesPageData';
import { BuyButton, PlaceholderBadge } from './CommonUI';
import { LazyImage } from './LazyImage';
import { MessageSquareQuote, ShieldCheck, Heart, CheckCircle2, MapPin, Sparkles } from 'lucide-react';

export const SocialProofAndAuthor: React.FC = () => {
  return (
    <>
      {/* =====================================================================
          13. PREUVE SOCIALE & TÉMOIGNAGES DES CLIENTES
         ===================================================================== */}
      <section id="section-13-preuve-sociale" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider mb-4 border border-emerald-300">
            <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-700" />
            <span>Expériences & Résultats Concrets</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Elles ont décidé de passer à l'action.<br />
            <span className="text-[#D97706] italic">Voici leurs témoignages.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Découvre ce que ces femmes ont vécu avant d'ouvrir le guide, les outils qui ont déclenché le déclic chez elles et les changements concrets qu'elles observent aujourd'hui.
          </p>
        </div>

        {/* Grille de témoignages responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="feminine-card bg-white rounded-3xl p-5 sm:p-8 border border-amber-200/90 shadow-md hover:border-rose-300 flex flex-col justify-between text-left"
            >
              <div>
                {/* En-tête cliente */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-amber-100">
                  <div>
                    <h3 className="font-serif-display text-xl font-black text-[#4A0E17]">
                      {item.firstName}
                    </h3>
                    <p className="text-xs font-semibold text-neutral-600 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span>{item.city}, {item.country}</span>
                    </p>
                    <p className="text-[11px] font-bold text-[#5B1527] mt-1">
                      {item.activity}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Lectrice du guide</span>
                  </span>
                </div>

                {/* Ce qu'elle a découvert / appliqué */}
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-950 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">
                    <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    <span>Déclic : {item.discovered}</span>
                  </span>
                </div>

                {/* Témoignage complet */}
                <blockquote className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed mb-5 italic">
                  « {item.quote} »
                </blockquote>

                {/* Capture WhatsApp authentique si disponible */}
                {item.whatsappCaptureUrl && (
                  <div className="mb-5 rounded-2xl overflow-hidden border border-emerald-200 bg-emerald-50/40">
                    <LazyImage
                      src={item.whatsappCaptureUrl}
                      alt={item.whatsappCaption || `Capture WhatsApp de ${item.firstName}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Changement concret constaté */}
              <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-amber-200/80 space-y-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#D97706] block">
                  Changement concret rapporté
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#4A0E17] leading-snug">
                  ✓ {item.concreteChange}
                </p>
                <p className="text-[11px] text-neutral-500">
                  Point de départ : {item.livedBefore}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Appel à l'action naturel orienté conversion après les témoignages */}
        <div className="bg-gradient-to-br from-[#4A0E17] via-[#5B1527] to-[#3B0A16] rounded-3xl p-7 sm:p-10 text-center text-white shadow-xl border border-amber-400/30 mb-12">
          <p className="font-serif-display text-xl sm:text-3xl font-black text-amber-100 max-w-2xl mx-auto leading-snug mb-6">
            Tu peux toi aussi commencer à transformer tes talents en un projet concret. Découvre le guide et passe à l'action.
          </p>
          <BuyButton
            label="JE VEUX MON GUIDE"
            subtext="Accès immédiat au PDF remplissable (50 pages, 17 chapitres & 10 outils) · Paiement Mobile Money & Carte"
            badge="Passe à l'action dès aujourd'hui"
          />
        </div>

        {/* Autorité & Garantie en appui de confiance */}
        <div className="bg-emerald-50/70 rounded-2xl p-5 sm:p-6 border border-emerald-300 mb-10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="text-xs sm:text-sm text-neutral-800">
            <strong className="text-emerald-950 block mb-1">
              Garantie d'auteure : <PlaceholderBadge token={GARANTIE_PLACEHOLDER} label="Garantie à compléter" />
            </strong>
            <span>
              {AUTHOR_NAME} s'engage personnellement sur la clarté et l'utilité concrète des 50 pages remplissables et des 10 outils pratiques.
            </span>
          </div>
        </div>

        {/* Ce que d'autres femmes disent avant d'acheter (Questions fréquentes) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm">
          <h3 className="font-serif-display text-xl sm:text-2xl font-black text-[#4A0E17] mb-6 text-center">
            « Ce que d'autres femmes disent avant d'acheter »
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {OBJECTIONS_BEFORE_BUYING.map((item, idx) => (
              <div key={idx} className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-100">
                <p className="font-bold text-[#5B1527] text-xs sm:text-sm mb-1.5">
                  {item.question}
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  <strong>Réponse claire :</strong> {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. L'AUTEURE : Ebollo Clarince Delboise Marie */}
      <section id="section-14-auteure" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-rose-50/40 to-white border-y border-amber-200 overflow-hidden">
        <div className="absolute -top-16 -left-16 w-72 h-72 bg-[radial-gradient(circle,rgba(253,164,175,0.26)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-[radial-gradient(circle,rgba(252,211,77,0.24)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="feminine-card bg-white rounded-3xl p-6 sm:p-10 border border-rose-200/80 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Portrait de l'auteure */}
              <div className="md:col-span-5 flex flex-col items-center text-center">
                <div className="relative w-44 sm:w-56 aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-[#5B1527] via-[#4A0E17] to-[#2B060E] border-4 border-white ring-4 ring-rose-100 shadow-2xl flex flex-col items-center justify-center text-white transition-transform duration-500 hover:scale-[1.02]">
                  {PHOTO_PLACEHOLDER.startsWith('http') || PHOTO_PLACEHOLDER.startsWith('/') ? (
                    <LazyImage
                      src={PHOTO_PLACEHOLDER}
                      alt="Ebollo Clarince Delboise Marie"
                      aspectRatio="3 / 4"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="text-center space-y-2 p-4">
                      <div className="w-16 h-16 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center mx-auto font-serif-display text-2xl font-black border border-amber-400/40">
                        EC
                      </div>
                      <PlaceholderBadge token={PHOTO_PLACEHOLDER} label="URL photo réelle de l'auteure" />
                    </div>
                  )}
                </div>
                <div className="mt-4 text-center">
                  <h3 className="font-serif-display text-xl font-black text-[#4A0E17]">
                    {AUTHOR_NAME}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#5B1527] font-bold bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80 mt-1.5">
                    <Sparkles className="w-3 h-3 text-[#D97706]" />
                    <span>Auteure de « Ton talent, ta liberté »</span>
                  </span>
                </div>
              </div>

              {/* Biographie authentique de l'auteure */}
              <div className="md:col-span-7 text-left space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 text-[#5B1527] border border-rose-200 text-xs font-bold uppercase tracking-wider">
                  <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-500 animate-heartbeat-soft" />
                  <span>Biographie & Mot de l'auteure</span>
                </span>

                <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#4A0E17] leading-snug">
                  « Chère sœur, j'ai conçu ce guide pour qu'aucune femme n'ait plus à enterrer ce qu'elle sait faire. »
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                  {AUTHOR_BIO_PARAGRAPHS.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="italic text-[#4A0E17] bg-rose-50/60 border-l-4 border-rose-400 pl-3.5 py-2.5 rounded-r-xl">
                    « Que tu croies en Dieu, en l'univers, ou que tu cherches encore, ce guide a été écrit pour te tendre la main avec bienveillance et exigence. »
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-2 border-t border-rose-100">
                  <span className="font-handwriting text-2xl sm:text-3xl text-[#5B1527] font-bold block">
                    {AUTHOR_NAME}
                  </span>
                  <span className="text-[11px] font-semibold text-neutral-500">
                    Créatrice de la méthode en 8 maillons
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

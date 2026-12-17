import React from 'react';
import { TOOLS, PROGRAM_PARTS, ANNEXES } from '../utils/salesPageData';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton } from './CommonUI';
import { Wrench, CheckCircle, Calendar, Sparkles, BookCheck, Clock, Target, Award } from 'lucide-react';

export const ToolsAndProgram: React.FC = () => {
  const { formattedActivePrice } = useLaunchPricing();

  return (
    <>
      {/* 8. CE QUE TU VAS CONSTRUIRE (LES 10 OUTILS) */}
      <section id="section-8-outils" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5B1527]/10 text-[#5B1527] border border-[#5B1527]/20 text-xs font-black uppercase tracking-wider mb-4">
            <Wrench className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Boîte à Outils Complète</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Ce que tu vas construire :<br />
            <span className="text-[#D97706] italic">10 outils concrets</span> directement remplissables.
          </h2>

          <p className="text-base sm:text-lg text-neutral-600">
            Ce guide pratique de 50 pages possède de vrais champs à remplir sur téléphone ou sur papier. À la fin de ton parcours, tu repars avec ces 10 outils remplis et prêts à encaisser :
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-3xl p-6 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-amber-100 text-[#D97706] font-black text-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                    {tool.number}
                  </span>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {tool.tag}
                  </span>
                </div>

                <h3 className="font-serif-display text-xl font-black text-[#4A0E17] mb-3 leading-snug">
                  {tool.name}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  {tool.concreteBenefit}
                </p>

                {tool.curiosityHook && (
                  <div className="bg-amber-50/90 border border-amber-300/70 rounded-xl p-3 mb-4 text-xs text-[#5B1527] font-semibold">
                    🔎 <em>À découvrir dedans :</em> {tool.curiosityHook}
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-100 pt-4 space-y-2">
                <div className="bg-[#FAF7F2] rounded-xl p-3 border border-amber-200/60 text-xs">
                  <span className="text-[10px] font-extrabold uppercase text-neutral-400 block mb-0.5">
                    Livrable obtenu :
                  </span>
                  <span className="font-semibold text-neutral-800 block">
                    {tool.deliverable}
                  </span>
                </div>
                <div className="text-[11px] text-amber-700 font-semibold flex items-center gap-1.5 pt-1">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Action 48 h : {tool.action48h}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. LE PROGRAMME COMPLET (17 CHAPITRES EN 5 PARTIES + DIAGNOSTIC + 8 ANNEXES) */}
      <section id="section-9-programme" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/30 border-y border-amber-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B1527] text-white text-xs font-bold uppercase tracking-wider mb-4">
              <BookCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Sommaire Pédagogique Complet</span>
            </span>

            <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
              17 Chapitres structurés en 5 parties.<br />
              <span className="text-[#D97706] italic">Un parcours clair, mesurable et concret.</span>
            </h2>

            <p className="text-base sm:text-lg text-neutral-600">
              Voici exactement ce que tu vas traverser et produire à chaque étape, du diagnostic de départ jusqu'à ton score final :
            </p>
          </div>

          {/* Avant de commencer : Diagnostic /24 */}
          <div className="bg-amber-50 rounded-2xl p-5 sm:p-6 border border-amber-300 mb-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#5B1527] text-amber-300 flex items-center justify-center shrink-0 font-black text-xs">
              /24
            </div>
            <div>
              <h3 className="font-serif-display text-lg font-black text-[#4A0E17]">
                Ouverture · « Avant de commencer » : ton diagnostic de départ sur 24
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 mt-1">
                Tu mesures immédiatement d'où tu pars sur tes 8 maillons. À la fin du guide, tu refais ce test exact dans la section <strong>« Ton engagement et ton score final »</strong> pour constater objectivement le chemin parcouru.
              </p>
            </div>
          </div>

          {/* 5 Parts (17 chapitres) */}
          <div className="space-y-5 mb-8">
            {PROGRAM_PARTS.map((part, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-amber-200/80 shadow-xs hover:border-amber-400 hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-[#5B1527] text-amber-200 font-extrabold text-xs uppercase tracking-wider">
                      {part.part}
                    </span>
                    <span className="text-xs font-bold text-neutral-500">
                      {part.chapters}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/70 inline-flex items-center gap-1 w-fit">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Règle des 48 h incluse
                  </span>
                </div>

                <h3 className="font-serif-display text-xl sm:text-2xl font-black text-[#4A0E17] mb-2">
                  {part.title}
                </h3>

                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  {part.summary}
                </p>

                <div className="bg-amber-50/80 rounded-xl p-3 border border-amber-200 text-xs sm:text-sm text-amber-950 font-medium flex flex-col sm:flex-row items-start gap-1.5">
                  <span className="font-black text-[#D97706] shrink-0">Ce que tu auras produit :</span>
                  <span>{part.production}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Clôture : Ton engagement et ton score final */}
          <div className="bg-emerald-50/80 rounded-2xl p-5 sm:p-6 border border-emerald-300 mb-14 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-display text-lg font-black text-emerald-950">
                Clôture · « Ton engagement et ton score final »
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 mt-1">
                Tu refais ton diagnostic sur 24 pour voir tes progrès maillon par maillon, et tu signes ton contrat d'action personnel avec toi-même pour tes 90 jours.
              </p>
            </div>
          </div>

          {/* 8 Annexes (A à H) */}
          <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-neutral-200 mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[#D97706]" />
              <h3 className="font-serif-display text-xl sm:text-2xl font-black text-[#4A0E17]">
                + Les 8 Annexes Pratiques Incluses (Annexes A à H)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ANNEXES.map((annex, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border border-amber-200/60 shadow-xs">
                  <h4 className="font-bold text-[#5B1527] text-xs sm:text-sm mb-1">
                    {annex.title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-snug">
                    {annex.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <BuyButton
            label={`JE VEUX LE PROGRAMME DES 17 CHAPITRES (${formattedActivePrice})`}
            subtext="Téléchargement direct du PDF remplissable 50 pages + 10 outils + 8 annexes"
          />
        </div>
      </section>

      {/* 10. PLAN 90 JOURS EN 3 TEMPS */}
      <section id="section-10-plan-90" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-300">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Plan d'Action Structuré</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-4">
            Ton Plan 90 Jours en 3 temps :<br />
            <span className="text-[#D97706] italic">Fondations · Ventes · Régularité</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600">
            Avec un jalon concret : <strong>5 clientes payantes cumulées à la semaine 8</strong> pour rythmer ta progression étape par étape pendant tes 90 jours d'action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Phase 1 : Fondations */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-t-4 border-[#5B1527] border-x border-b border-neutral-200 shadow-sm relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#5B1527]">Semaines 1 à 4</span>
              <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded-full">Temps 1</span>
            </div>
            <h3 className="font-serif-display text-xl font-black text-[#4A0E17] mb-3">
              Fondations
            </h3>
            <ul className="text-xs sm:text-sm text-neutral-600 space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Diagnostic /24, choix du talent n°1, passion et mission de vie.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>3 preuves en 14 jours + enquête de 10 conversations terrain.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Présence WhatsApp Business en 7 jours, offre en 1 page et prix en 6 étapes.</span>
              </li>
            </ul>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-amber-200 text-xs text-neutral-800 font-semibold">
              🏁 Repère : Ton offre et tes tarifs sont solides et prêts.
            </div>
          </div>

          {/* Phase 2 : Ventes */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-t-4 border-[#D97706] border-x border-b border-neutral-200 shadow-md relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#D97706]">Semaines 5 à 8</span>
              <span className="text-xs bg-amber-500 text-white font-bold px-2.5 py-0.5 rounded-full">Temps 2</span>
            </div>
            <h3 className="font-serif-display text-xl font-black text-[#4A0E17] mb-3">
              Ventes
            </h3>
            <ul className="text-xs sm:text-sm text-neutral-600 space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Liste de 30 contacts + envoi des 6 scripts adaptés à ta voix.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Application de ton tunnel en 5 étapes et de la semaine type de contenu.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Suivi rigoureux avec ta revue du dimanche et les 12 prompts IA.</span>
              </li>
            </ul>
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-300 text-xs text-amber-950 font-bold flex items-start gap-1.5">
              <Target className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <span>Objectif du plan : 5 clientes payantes cumulées à la semaine 8.</span>
            </div>
          </div>

          {/* Phase 3 : Régularité */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-t-4 border-emerald-600 border-x border-b border-neutral-200 shadow-sm relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-700">Semaines 9 à 12</span>
              <span className="text-xs bg-emerald-100 text-emerald-900 font-bold px-2.5 py-0.5 rounded-full">Temps 3</span>
            </div>
            <h3 className="font-serif-display text-xl font-black text-[#4A0E17] mb-3">
              Régularité
            </h3>
            <ul className="text-xs sm:text-sm text-neutral-600 space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Mise en place de la règle des 3 comptes pour gérer ton argent.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Échelle de croissance pour transformer tes clientes en ambassadrices.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Feuille de route à 12 mois + ton score final sur 24 validé.</span>
              </li>
            </ul>
            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-950 font-bold">
              🚀 Repère : Une activité structurée, durable et alignée sur ta vie.
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

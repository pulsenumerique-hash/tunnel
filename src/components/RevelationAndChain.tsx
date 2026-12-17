import React from 'react';
import { EIGHT_LINKS } from '../utils/salesPageData';
import { useLaunchPricing } from '../utils/useLaunchPricing';
import { BuyButton } from './CommonUI';
import {
  Lightbulb,
  Compass,
  CheckCircle2,
  XCircle,
  Sparkles,
  Flame,
  ShieldCheck,
  FileText,
  Tag,
  Users,
  Wallet,
  Bot,
  Clock,
  Award
} from 'lucide-react';

export const RevelationAndChain: React.FC = () => {
  const { formattedActivePrice } = useLaunchPricing();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'flame': return <Flame className="w-5 h-5 text-orange-600" />;
      case 'compass': return <Compass className="w-5 h-5 text-[#5B1527]" />;
      case 'shield-check': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'file-text': return <FileText className="w-5 h-5 text-indigo-600" />;
      case 'tag': return <Tag className="w-5 h-5 text-amber-700" />;
      case 'users': return <Users className="w-5 h-5 text-blue-600" />;
      case 'wallet': return <Wallet className="w-5 h-5 text-emerald-700" />;
      default: return <Sparkles className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <>
      {/* 6. RÉVÉLATION */}
      <section id="section-6-revelation" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-4 border border-amber-300">
            <Lightbulb className="w-4 h-4 text-amber-600" />
            <span>La Révélation</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-6">
            Ton problème n'est pas le manque de talent.<br />
            <span className="text-[#D97706] italic">C'est le manque de chemin</span> entre ce que tu es et ce que tu gagnes.
          </h2>

          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            Tu as déjà des dons, une histoire et une sensibilité uniques. Ce qui bloque tes finances, ce n'est pas ta valeur humaine : c'est l'absence d'un pont clair qui relie qui tu es profondément au paiement concret d'une cliente.
          </p>
        </div>

        {/* Le piège classique vs La Chaîne en 8 maillons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-rose-50/70 rounded-2xl p-6 border border-rose-200">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-sm mb-3">
              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span>Pourquoi tant de femmes talentueuses restent bloquées :</span>
            </div>
            <p className="font-serif-display text-lg font-bold text-rose-950 mb-2">
              Talent ➔ ??? ➔ Espérer vendre tout de suite
            </p>
            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              Elles essaient de vendre un service flou sans avoir clarifié leur mission, sans preuves visibles, sans offre en une page ni prix calculé. Au moindre « c'est trop cher », elles abandonnent.
            </p>
          </div>

          <div className="bg-emerald-50/70 rounded-2xl p-6 border border-emerald-200">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Le mécanisme éprouvé qui débloque tout :</span>
            </div>
            <p className="font-serif-display text-lg font-bold text-emerald-950 mb-2">
              La chaîne Talent → Liberté en 8 maillons
            </p>
            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              Chaque maillon s'accroche solidement au précédent : tu te découvres, tu bâtis tes preuves, tu formules ton offre et ton prix avec l'IA, puis tu encaisses sereinement.
            </p>
          </div>
        </div>

        {/* Schéma visuel de la chaîne en 8 maillons */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-xl mb-12">
          <div className="text-center mb-8">
            <span className="text-xs font-black uppercase tracking-widest text-[#D97706] block mb-1">
              Mécanisme Exclusif du Guide
            </span>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#4A0E17]">
              La chaîne Talent → Liberté en 8 maillons
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2">
              Talent → Passion → Mission → Preuve → Offre → Prix → Cliente → Liberté
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {EIGHT_LINKS.map((link) => (
              <div
                key={link.step}
                className="bg-[#FAF7F2] rounded-2xl p-4 border border-neutral-200 hover:border-amber-500 hover:shadow-lg transition-all duration-200 flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center mb-3 border border-amber-200 group-hover:scale-110 transition-transform">
                  {getIcon(link.icon)}
                </div>
                <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider mb-1">
                  Maillon 0{link.step}
                </span>
                <h4 className="font-serif-display text-base font-bold text-[#4A0E17] mb-2 leading-tight">
                  {link.name}
                </h4>
                <p className="text-[11px] text-neutral-600 leading-snug">
                  {link.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-amber-50 rounded-2xl p-4 sm:p-5 border border-amber-200 text-center">
            <p className="text-xs sm:text-sm text-amber-950 font-semibold">
              🎯 <strong>Retiens ceci :</strong> Quand tes 8 maillons sont alignés, tu ne supplies plus jamais personne d'acheter. Ce sont tes preuves et ton offre claire qui attirent tes clientes.
            </p>
          </div>
        </div>
      </section>

      {/* 7. LA SOLUTION + ANGLE IA & DIGITAL */}
      <section id="section-7-solution" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF7F2] to-amber-50/60 border-b border-amber-200">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B1527] text-white text-xs font-bold uppercase tracking-wider mb-4">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>La Solution Directe</span>
          </span>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-black text-[#4A0E17] leading-tight mb-6">
            « Ton talent, ta liberté » est le chemin le plus court pour passer de tes dons à tes premiers encaissements.
          </h2>

          <p className="text-base sm:text-lg text-neutral-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Grâce à <strong>La chaîne Talent → Liberté en 8 maillons</strong>, ce guide PDF remplissable de 50 pages unit enfin la clarté personnelle (talent, passion, mission), l'action concrète de terrain et la vitesse du numérique.
          </p>

          <div className="inline-flex items-center gap-2.5 bg-white px-5 py-3 rounded-2xl border-2 border-amber-300 shadow-sm mb-10 text-xs sm:text-sm font-bold text-[#4A0E17]">
            <Bot className="w-5 h-5 text-[#D97706] shrink-0" />
            <span>Un téléphone, WhatsApp et un assistant IA suffisent pour commencer.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left mb-10">
            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs">
              <Clock className="w-6 h-6 text-[#D97706] mb-2" />
              <h3 className="font-serif-display font-bold text-[#4A0E17] text-base mb-1">Règle des 48 h</h3>
              <p className="text-xs text-neutral-600">
                Une action concrète à la fin de chacun des 17 chapitres pour avancer réellement dès ce week-end.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs">
              <Bot className="w-6 h-6 text-[#D97706] mb-2" />
              <h3 className="font-serif-display font-bold text-[#4A0E17] text-base mb-1">12 Prompts IA inclus</h3>
              <p className="text-xs text-neutral-600">
                La formule du bon prompt pour transformer l'IA en assistante gratuite qui rédige à ta place.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs">
              <Award className="w-6 h-6 text-[#D97706] mb-2" />
              <h3 className="font-serif-display font-bold text-[#4A0E17] text-base mb-1">Score /24 mesuré</h3>
              <p className="text-xs text-neutral-600">
                Un diagnostic de départ sur 24 que tu refais à la fin pour mesurer concrètement tout ton progrès.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs">
              <Sparkles className="w-6 h-6 text-[#D97706] mb-2" />
              <h3 className="font-serif-display font-bold text-[#4A0E17] text-base mb-1">Exemples réels</h3>
              <p className="text-xs text-neutral-600">
                Couture, cuisine, coiffure, comptabilité, rédaction de CV en 48 h… avec FCFA, Orange Money & MTN MoMo.
              </p>
            </div>
          </div>

          <BuyButton
            label={`JE VEUX MA CHAÎNE EN 8 MAILLONS (${formattedActivePrice})`}
            subtext="Accès immédiat au PDF remplissable 50 pages + 10 outils"
          />
        </div>
      </section>
    </>
  );
};

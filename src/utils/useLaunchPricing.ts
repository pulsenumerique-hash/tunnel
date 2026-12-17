import { useState, useEffect } from 'react';
import { PRICING, DATE_LABEL } from './salesPageData';
import { isLaunchPromoActive, getActivePrice, getCountdownParts, CountdownParts } from './salesPageLogic';

export interface LaunchPricingState {
  promoActive: boolean;
  activePrice: number;
  formattedActivePrice: string;
  formattedRegularPrice: string;
  deadlineLabel: string;
  countdown: CountdownParts;
}

/**
 * Hook réactif qui compare la date du visiteur à 2027-01-10T23:59:59+01:00 (heure du Cameroun, UTC+1).
 *
 * RAPPEL : ce script ne change que l'affichage de la page.
 * Le prix réel du paiement se règle sur Chariow ; il doit être modifié manuellement le 11 janvier 2027.
 */
export function useLaunchPricing(): LaunchPricingState {
  const getSimulatedNow = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('afterDeadline') === '1') {
        return new Date('2027-01-11T00:05:00+01:00');
      }
    }
    return new Date();
  };

  const [now, setNow] = useState<Date>(getSimulatedNow);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(getSimulatedNow());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const promoActive = isLaunchPromoActive(now);
  const activePrice = getActivePrice(now);
  const countdown = getCountdownParts(now);

  return {
    promoActive,
    activePrice,
    formattedActivePrice: `${activePrice.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} FCFA`,
    formattedRegularPrice: `${PRICING.regularPrice.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} FCFA`,
    deadlineLabel: DATE_LABEL,
    countdown,
  };
}

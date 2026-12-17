import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSavings,
  calculateLossOverTime,
  calculateTotalValue,
  detectPlaceholdersInText,
  PLACEHOLDERS_LIST,
  generateStandaloneHtml,
  isLaunchPromoActive,
  getActivePrice,
  getCountdownParts,
} from './salesPageLogic';
import {
  PRICING,
  PRODUCT_METRICS,
  VALUE_STACK_ITEMS,
  CHECKOUT_URL,
  TOOLS,
  EIGHT_LINKS,
  PROGRAM_PARTS,
  ANNEXES,
  FAQ_ITEMS,
  TESTIMONIALS,
} from './salesPageData';

test('launch promo is active on 2026-12-16 and expires after 2027-01-10T23:59:59+01:00', () => {
  const before = new Date('2026-12-16T10:00:00+01:00');
  const exactEdge = new Date('2027-01-10T23:59:59+01:00');
  const after = new Date('2027-01-11T00:00:00+01:00');

  assert.equal(isLaunchPromoActive(before), true);
  assert.equal(getActivePrice(before), 2000);

  assert.equal(isLaunchPromoActive(exactEdge), true);
  assert.equal(getActivePrice(exactEdge), 2000);

  assert.equal(isLaunchPromoActive(after), false);
  assert.equal(getActivePrice(after), 9000);
});

test('fixed countdown calculates non-resetting remaining time and marks expired after deadline', () => {
  const oneHourBefore = new Date('2027-01-10T22:59:59+01:00');
  const parts = getCountdownParts(oneHourBefore);
  assert.equal(parts.expired, false);
  assert.equal(parts.days, 0);
  assert.equal(parts.hours, 1);

  const after = new Date('2027-01-11T00:00:01+01:00');
  const expiredParts = getCountdownParts(after);
  assert.equal(expiredParts.expired, true);
  assert.equal(expiredParts.days, 0);
  assert.equal(expiredParts.hours, 0);
  assert.equal(expiredParts.minutes, 0);
  assert.equal(expiredParts.seconds, 0);
});

test('updated guide metrics match 17 chapters, 10 tools, 50 pages, 8 annexes, 8 links, and populated testimonials', () => {
  assert.equal(PRODUCT_METRICS.chapters, 17);
  assert.equal(PRODUCT_METRICS.tools, 10);
  assert.equal(PRODUCT_METRICS.pages, 50);
  assert.equal(PRODUCT_METRICS.annexes, 8);
  assert.equal(PRODUCT_METRICS.links, 8);

  assert.equal(TOOLS.length, 10);
  assert.equal(EIGHT_LINKS.length, 8);
  assert.equal(PROGRAM_PARTS.length, 5);
  assert.equal(ANNEXES.length, 8);
  assert.equal(FAQ_ITEMS.length, 8);
  assert.ok(TESTIMONIALS.length >= 3);
  for (const t of TESTIMONIALS) {
    assert.ok(t.firstName.length > 0 && !t.firstName.includes('['));
    assert.ok(t.city.length > 0 && !t.city.includes('['));
    assert.ok(t.quote.length > 20);
  }
});

test('calculateSavings computes correct amount and discount percentage', () => {
  const result = calculateSavings(9000, 2000);
  assert.equal(result.savingsAmount, 7000);
  assert.equal(result.discountPercentage, 78);
});

test('calculateLossOverTime calculates cumulative cost of waiting', () => {
  assert.equal(calculateLossOverTime(50000, 1), 50000);
  assert.equal(calculateLossOverTime(50000, 12), 600000);
  assert.equal(calculateLossOverTime(50000, 60), 3000000);
});

test('calculateTotalValue sums all value stack elements correctly', () => {
  const total = calculateTotalValue(VALUE_STACK_ITEMS);
  assert.ok(total > 50000);
  assert.equal(total, 68500);
});

test('detectPlaceholdersInText and PLACEHOLDERS_LIST track remaining bracket markers without empty testimonials or bio or guarantee', () => {
  const sample = "Contact: [LIEN_WHATSAPP], Bonus: [BONUS]";
  const tokens = detectPlaceholdersInText(sample);
  assert.equal(tokens.length, 2);

  const listTokens = PLACEHOLDERS_LIST.map((p) => p.token);
  assert.ok(listTokens.includes('[LIEN_WHATSAPP]'));
  assert.ok(listTokens.includes('[BONUS]'));
  assert.equal(listTokens.some((t) => t.includes('[GARANTIE')), false);
  assert.equal(listTokens.includes('[BIO_REELLE]'), false);
  assert.equal(listTokens.includes('[TEMOIGNAGE_1..3]'), false);
});

test('Checkout URL is exact required link', () => {
  assert.equal(CHECKOUT_URL, "https://ibmlupvq.mychariow.com/prd_py1djv7z/checkout");
});

test('generateStandaloneHtml includes testimonials section, full author biography, Satisfait ou remboursé guarantee, feminine animations, conversion CTA, deadline script, and zero defensive or empty blocks', () => {
  const html = generateStandaloneHtml();
  assert.ok(html.includes('2027-01-10T23:59:59+01:00'));
  assert.ok(html.includes('10 janvier 2027'));
  assert.ok(html.includes('Chariow'));
  assert.ok(html.includes('Ebollo Clarince Delboise Marie'));
  assert.ok(html.includes('/assets/aistudio/t_l_chargement__2__3ee715a8.jpg'));
  assert.ok(html.includes('Femme de terrain engagée'));
  assert.ok(html.includes('Satisfait ou remboursé'));
  assert.ok(html.includes('feminine-card'));
  assert.ok(html.includes("Elles ont décidé de passer à l'action. Voici leurs témoignages."));
  assert.ok(html.includes('Sandrine M.'));
  assert.ok(html.includes('Douala'));
  assert.ok(html.includes('JE VEUX MON GUIDE'));
  assert.ok(html.includes('17 Chapitres'));
  assert.ok(html.includes('10 outils'));
  assert.ok(html.includes('50 pages'));
  assert.ok(html.includes('8 Annexes'));
  assert.ok(html.includes('8 maillons'));
  assert.ok(html.includes(CHECKOUT_URL));

  assert.equal(html.includes('[GARANTIE'), false, 'Should not contain empty guarantee placeholder');
  assert.equal(html.includes('[BIO_REELLE]'), false, 'Should not contain empty bio placeholder');
  assert.equal(html.includes('[TEMOIGNAGE_1]'), false, 'Should not contain empty testimonial placeholder');
  assert.equal(html.includes('[PRÉNOM]'), false, 'Should not contain empty firstName placeholder');
  assert.equal(html.includes('[VILLE]'), false, 'Should not contain empty city placeholder');
  assert.equal(html.includes('Je refuse'), false, 'Should not contain defensive phrasing');
  assert.equal(html.includes('Nouck'), false, 'Should not contain old author first name Nouck');
  assert.equal(html.includes('59 pages'), false, 'Should not contain old 59 pages mention');
  assert.equal(html.includes('11 chapitres'), false, 'Should not contain old 11 chapitres mention');
  assert.equal(html.includes('6 outils'), false, 'Should not contain old 6 outils mention');
  assert.equal(html.includes('6 annexes'), false, 'Should not contain old 6 annexes mention');
  assert.equal(html.includes('7 maillons'), false, 'Should not contain old 7 maillons mention');
  assert.equal(html.toLowerCase().includes('novembre'), false, 'Should not contain old november date');
});

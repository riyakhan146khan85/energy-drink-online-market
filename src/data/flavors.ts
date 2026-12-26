import type { Flavor, FlavorId, PackSize } from '../types/store';

export const FLAVORS: Flavor[] = [
  {
    id: 'og',
    name: 'Original Green',
    lineup: 'Classic',
    badge: 'Flagship Classic',
    colorName: 'Acid Green Edition',
    hexAccent: '#95D600',
    hexBody: '#121512',
    hexOnAccent: '#121F00',
    img: '/src/assets/images/can_og_green_1798278250560.jpg',
    sku: 'MNST-OG-16OZ',
    calories: '210 CAL',
    sugar: '54G SUGAR',
    caffeine: '160MG CAFFEINE',
    desc: 'The signature Monster Energy formula with a smooth sweet-and-salty citrus punch, Taurine, Ginseng, and B-vitamins.',
    prices: { 1: 2.79, 4: 9.49, 24: 43.98 },
  },
  {
    id: 'ultra',
    name: 'Zero Ultra',
    lineup: 'Ultra',
    badge: 'Zero Sugar',
    colorName: 'Glacier White Edition',
    hexAccent: '#E2E8F0',
    hexBody: '#CBD5E1',
    hexOnAccent: '#111411',
    img: '/src/assets/images/can_zero_ultra_1798278251044.jpg',
    sku: 'MNST-ULTRA-16OZ',
    calories: '10 CAL',
    sugar: '0G SUGAR',
    caffeine: '150MG CAFFEINE',
    desc: 'Light, crisp citrus flavor with zero sugar and 10 calories—full Monster Energy blend in the iconic white can.',
    prices: { 1: 2.79, 4: 9.49, 24: 45.98 },
  },
  {
    id: 'mango',
    name: 'Mango Loco',
    lineup: 'Juice',
    badge: 'Juice Blend',
    colorName: 'Sunset Mango Edition',
    hexAccent: '#FF9E1B',
    hexBody: '#1E1A16',
    hexOnAccent: '#2C1600',
    img: '/src/assets/images/can_mango_loco_1798278251634.jpg',
    sku: 'MNST-MANGO-16OZ',
    calories: '170 CAL',
    sugar: '39G SUGAR',
    caffeine: '160MG CAFFEINE',
    desc: 'Exotic mango nectar, passionfruit, and guava juice blended with full-throttle Monster Energy.',
    prices: { 1: 2.89, 4: 9.99, 24: 44.98 },
  },
  {
    id: 'pipeline',
    name: 'Pipeline Punch',
    lineup: 'Juice',
    badge: 'Tropical Punch',
    colorName: 'Guava Pink Edition',
    hexAccent: '#FF4D8D',
    hexBody: '#24141C',
    hexOnAccent: '#2B0012',
    img: '/src/assets/images/can_pipeline_punch_1798278252303.jpg',
    sku: 'MNST-PIPE-16OZ',
    calories: '160 CAL',
    sugar: '37G SUGAR',
    caffeine: '160MG CAFFEINE',
    desc: 'Hawaiian passionfruit, orange, and pink guava juice crafted for bright tropical energy.',
    prices: { 1: 2.89, 4: 9.99, 24: 44.98 },
  },
  {
    id: 'violet',
    name: 'Ultra Violet',
    lineup: 'Ultra',
    badge: 'Zero Sugar',
    colorName: 'Electric Grape Edition',
    hexAccent: '#B57BFF',
    hexBody: '#1C1426',
    hexOnAccent: '#1E0836',
    img: '/src/assets/images/can_ultra_violet_1798278252193.jpg',
    sku: 'MNST-VIOLET-16OZ',
    calories: '10 CAL',
    sugar: '0G SUGAR',
    caffeine: '150MG CAFFEINE',
    desc: 'Crisp, sweet-tart pixie grape flavor with zero sugar and a clean finish.',
    prices: { 1: 2.79, 4: 9.49, 24: 45.98 },
  },
  {
    id: 'blue',
    name: 'Ultra Blue Hawaiian',
    lineup: 'Ultra',
    badge: 'Zero Sugar',
    colorName: 'Cyan Surge Edition',
    hexAccent: '#22D3EE',
    hexBody: '#102026',
    hexOnAccent: '#082026',
    img: '/src/assets/images/can_ultra_blue_1798278252901.jpg',
    sku: 'MNST-BLUE-16OZ',
    calories: '10 CAL',
    sugar: '0G SUGAR',
    caffeine: '150MG CAFFEINE',
    desc: 'Refreshing island pineapple and blue citrus blend with zero sugar and zero crash.',
    prices: { 1: 2.79, 4: 9.49, 24: 45.98 },
  },
];

export const FREE_SHIPPING_THRESHOLD = 40;
export const STANDARD_SHIPPING_FEE = 5.99;
export const VARIETY_CASE_PRICE = 46.98;
export const DEFAULT_VARIETY_SLOTS: FlavorId[] = ['ultra', 'mango', 'og'];

export function getFlavorById(id: FlavorId): Flavor {
  return FLAVORS.find((f) => f.id === id) ?? FLAVORS[0];
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatPackLabel(pack: PackSize): string {
  return pack === 1 ? '1-Can' : `${pack}-Pack`;
}

export function getSavingsPercent(flavor: Flavor, pack: PackSize): number {
  const retail = flavor.prices[1] * pack;
  return Math.round(((retail - flavor.prices[pack]) / retail) * 100);
}

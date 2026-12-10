import type { WagonClass } from '../types/api'

export const wagonClassLabels: Record<WagonClass, string> = {
  first: 'Люкс',
  second: 'Купе',
  third: 'Плацкарт',
  fourth: 'Сидячий',
}

export const wagonClassOrder: WagonClass[] = [
  'fourth',
  'third',
  'second',
  'first',
]

export const childPriceRate = 0.65

export function getClassMinPrice(
  priceInfo: Partial<
    Record<
      WagonClass,
      {
        price?: number
        top_price?: number
        bottom_price?: number
        side_price?: number
      }
    >
  >,
  wagonClass: WagonClass,
): number | null {
  const info = priceInfo[wagonClass]
  if (!info) return null
  const prices = [
    info.price,
    info.top_price,
    info.bottom_price,
    info.side_price,
  ].filter((price): price is number => typeof price === 'number' && price > 0)
  return prices.length > 0 ? Math.min(...prices) : null
}

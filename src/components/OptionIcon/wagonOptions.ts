import ConditionerIcon from '../../assets/icons/Conditioner.svg?react'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import BeddingIcon from '../../assets/icons/Bedding.svg?react'
import DinnerIcon from '../../assets/icons/Dinner.svg?react'

export const optionIcons = {
  conditioner: ConditionerIcon,
  wifi: WiFiIcon,
  linen: BeddingIcon,
  dinner: DinnerIcon,
} as const

export type WagonOption = keyof typeof optionIcons

export const wagonOptionLabels: Record<WagonOption, string> = {
  conditioner: 'кондиционер',
  wifi: 'WI-FI',
  linen: 'бельё',
  dinner: 'питание',
}

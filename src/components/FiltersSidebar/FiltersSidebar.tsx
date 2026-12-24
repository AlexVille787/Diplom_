import type { WagonClass } from '../../types/api'
import { DateInput } from '../DateInput/DateInput'
import { Switch } from '../Switch/Switch'
import { PriceSlider } from '../PriceSlider/PriceSlider'
import type { FiltersState } from '../../utils/filters'
import CoupeIcon from '../../assets/icons/Coupe.svg?react'
import PlatzkartIcon from '../../assets/icons/OpenPlanSleepingCarriage.svg?react'
import SedentaryIcon from '../../assets/icons/Sedentary.svg?react'
import LuxIcon from '../../assets/icons/Star.svg?react'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import ExpressIcon from '../../assets/icons/Rocket.svg?react'
import RectangleArrowIcon from '../../assets/icons/RectangleArrow.svg?react'
import SquarePlusIcon from '../../assets/icons/SquarePlus.svg?react'
import SquareMinusIcon from '../../assets/icons/SquareMinus.svg?react'
import styles from './FiltersSidebar.module.css'

interface FiltersSidebarProps {
  value: FiltersState
  onChange: (filters: FiltersState) => void
}

export function FiltersSidebar({ value, onChange }: FiltersSidebarProps) {
  const patch = (partial: Partial<FiltersState>) =>
    onChange({ ...value, ...partial })

  const classSwitches: {
    wagonClass: WagonClass
    label: string
    Icon: typeof CoupeIcon
  }[] = [
    { wagonClass: 'second', label: 'Купе', Icon: CoupeIcon },
    { wagonClass: 'third', label: 'Плацкарт', Icon: PlatzkartIcon },
    { wagonClass: 'fourth', label: 'Сидячий', Icon: SedentaryIcon },
    { wagonClass: 'first', label: 'Люкс', Icon: LuxIcon },
  ]

  return (
    <aside className={styles.sidebar}>
      <div className={`${styles.section} ${styles.section__date}`}>
        <label>
          <span
            className={`${styles.sectionTitle} ${styles.sectionTitle__date}`}
          >
            Дата поездки
          </span>
          <DateInput
            value={value.dateStart}
            onChange={(date) => patch({ dateStart: date })}
            buttonClassName={styles.dateButton}
          />
        </label>
        <label>
          <span
            className={`${styles.sectionTitle} ${styles.sectionTitle__date}`}
          >
            Дата возвращения
          </span>
          <DateInput
            value={value.dateEnd}
            onChange={(date) => patch({ dateEnd: date })}
            buttonClassName={styles.dateButton}
          />
        </label>
      </div>

      <div className={`${styles.section} ${styles.section__options}`}>
        {classSwitches.map(({ wagonClass, label, Icon }) => (
          <Switch
            key={wagonClass}
            label={label}
            iconClassName={styles.optionIcon}
            icon={<Icon />}
            checked={value.classes[wagonClass]}
            onChange={(checked) =>
              patch({ classes: { ...value.classes, [wagonClass]: checked } })
            }
          />
        ))}
        <Switch
          label="Wi-Fi"
          icon={<WiFiIcon />}
          iconClassName={styles.optionIcon}
          checked={value.wifi}
          onChange={(checked) => patch({ wifi: checked })}
        />
        <Switch
          label="Экспресс"
          icon={<ExpressIcon />}
          iconClassName={styles.optionIcon}
          checked={value.express}
          onChange={(checked) => patch({ express: checked })}
        />
      </div>

      <div className={styles.section}>
        <span className={styles.sectionTitle}>Стоимость</span>
        <PriceSlider
          min={0}
          max={10000}
          from={value.priceFrom ?? 0}
          to={value.priceTo ?? 10000}
          step={10}
          onChange={(from, to) =>
            patch({
              priceFrom: from <= 0 ? null : from,
              priceTo: to >= 10000 ? null : to,
            })
          }
        />
      </div>

      {(['there', 'back'] as const).map((key) => {
        const direction = value[key]
        return (
          <div key={key} className={styles.section}>
            <button
              type="button"
              className={styles.directionHeader}
              onClick={() =>
                patch({ [key]: { ...direction, enabled: !direction.enabled } })
              }
            >
              <RectangleArrowIcon
                className={`${styles.directionArrow} ${
                  key === 'back' ? styles.directionArrowReverse : ''
                }`}
              />
              <span className={styles.directionTitle}>
                {key === 'there' ? 'Туда' : 'Обратно'}
              </span>
              {direction.enabled ? (
                <SquareMinusIcon className={styles.toggleIcon} />
              ) : (
                <SquarePlusIcon className={styles.toggleIcon} />
              )}
            </button>

            {direction.enabled && (
              <div className={styles.directionSliders}>
                <div className={styles.sliderGroup}>
                  <span className={styles.sliderTitle}>Время отбытия</span>
                  <PriceSlider
                    min={0}
                    max={24}
                    step={1}
                    showBounds={false}
                    size="sm"
                    formatValue={formatHour}
                    from={direction.departure.from ?? 0}
                    to={direction.departure.to ?? 24}
                    onChange={(from, to) =>
                      patch({
                        [key]: {
                          ...direction,
                          departure: {
                            from: from <= 0 ? null : from,
                            to: to >= 24 ? null : to,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className={styles.sliderGroup}>
                  <span
                    className={`${styles.sliderTitle} ${styles.sliderTitleRight}`}
                  >
                    Время прибытия
                  </span>
                  <PriceSlider
                    min={0}
                    max={24}
                    step={1}
                    showBounds={false}
                    size="sm"
                    formatValue={formatHour}
                    from={direction.arrival.from ?? 0}
                    to={direction.arrival.to ?? 24}
                    onChange={(from, to) =>
                      patch({
                        [key]: {
                          ...direction,
                          arrival: {
                            from: from <= 0 ? null : from,
                            to: to >= 24 ? null : to,
                          },
                        },
                      })
                    }
                  />
                </div>
              </div>
            )}
          </div>
        )
      })}
    </aside>
  )
}

function formatHour(value: number): string {
  return `${value}:00`
}

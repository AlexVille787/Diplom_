import type { WagonClass } from '../../types/api'
import { DateInput } from '../DateInput/DateInput'
import { Switch } from '../Switch/Switch'
import type { FiltersState, HourRange } from './filters'
import CoupeIcon from '../../assets/icons/Coupe.svg?react'
import PlatzkartIcon from '../../assets/icons/OpenPlanSleepingCarriage.svg?react'
import SedentaryIcon from '../../assets/icons/Sedentary.svg?react'
import LuxIcon from '../../assets/icons/Star.svg?react'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import ExpressIcon from '../../assets/icons/Rocket.svg?react'
import styles from './FiltersSidebar.module.css'

interface FiltersSidebarProps {
  value: FiltersState
  onChange: (filters: FiltersState) => void
}

function HourInputs({
  label,
  range,
  onChange,
}: {
  label: string
  range: HourRange
  onChange: (range: HourRange) => void
}) {
  return (
    <div className={styles.hourRow}>
      <span className={styles.hourLabel}>{label}</span>
      <input
        type="number"
        className={styles.numberInput}
        placeholder="от"
        min={0}
        max={24}
        value={range.from ?? ''}
        onChange={(event) =>
          onChange({
            ...range,
            from: event.target.value === '' ? null : Number(event.target.value),
          })
        }
      />
      <input
        type="number"
        className={styles.numberInput}
        placeholder="до"
        min={0}
        max={24}
        value={range.to ?? ''}
        onChange={(event) =>
          onChange({
            ...range,
            to: event.target.value === '' ? null : Number(event.target.value),
          })
        }
      />
    </div>
  )
}

export function FiltersSidebar({ value, onChange }: FiltersSidebarProps) {
  const patch = (partial: Partial<FiltersState>) => onChange({ ...value, ...partial })

  const classSwitches: { wagonClass: WagonClass; label: string; Icon: typeof CoupeIcon }[] = [
    { wagonClass: 'second', label: 'Купе', Icon: CoupeIcon },
    { wagonClass: 'third', label: 'Плацкарт', Icon: PlatzkartIcon },
    { wagonClass: 'fourth', label: 'Сидячий', Icon: SedentaryIcon },
    { wagonClass: 'first', label: 'Люкс', Icon: LuxIcon },
  ]

  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <span className={styles.sectionTitle}>Дата поездки</span>
        <DateInput
          value={value.dateStart}
          onChange={(date) => patch({ dateStart: date })}
        />
      </div>
      <div className={styles.section}>
        <span className={styles.sectionTitle}>Дата возвращения</span>
        <DateInput
          value={value.dateEnd}
          onChange={(date) => patch({ dateEnd: date })}
        />
      </div>

      <div className={styles.section}>
        {classSwitches.map(({ wagonClass, label, Icon }) => (
          <Switch
            key={wagonClass}
            label={label}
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
          checked={value.wifi}
          onChange={(checked) => patch({ wifi: checked })}
        />
        <Switch
          label="Экспресс"
          icon={<ExpressIcon />}
          checked={value.express}
          onChange={(checked) => patch({ express: checked })}
        />
      </div>

      <div className={styles.section}>
        <span className={styles.sectionTitle}>Стоимость</span>
        <div className={styles.hourRow}>
          <span className={styles.hourLabel}>от</span>
          <input
            type="number"
            className={styles.numberInput}
            value={value.priceFrom ?? ''}
            onChange={(event) =>
              patch({
                priceFrom: event.target.value === '' ? null : Number(event.target.value),
              })
            }
          />
          <span className={styles.hourLabel}>до</span>
          <input
            type="number"
            className={styles.numberInput}
            value={value.priceTo ?? ''}
            onChange={(event) =>
              patch({
                priceTo: event.target.value === '' ? null : Number(event.target.value),
              })
            }
          />
        </div>
      </div>

      {(['there', 'back'] as const).map((key) => (
        <div key={key} className={styles.section}>
          <Switch
            label={key === 'there' ? 'Туда' : 'Обратно'}
            checked={value[key].enabled}
            onChange={(checked) => patch({ [key]: { ...value[key], enabled: checked } })}
          />
          {value[key].enabled && (
            <div className={styles.hours}>
              <HourInputs
                label="Время отбытия"
                range={value[key].departure}
                onChange={(range) =>
                  patch({ [key]: { ...value[key], departure: range } })
                }
              />
              <HourInputs
                label="Время прибытия"
                range={value[key].arrival}
                onChange={(range) => patch({ [key]: { ...value[key], arrival: range } })}
              />
            </div>
          )}
        </div>
      ))}
    </aside>
  )
}

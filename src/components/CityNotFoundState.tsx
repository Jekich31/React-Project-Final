import { MapPinOff, RotateCcw } from "lucide-react"
import styles from "./CityNotFoundState.module.css"

interface CityNotFoundStateProps {
  query?: string
  onReset: () => void
}

export function CityNotFoundState({ query, onReset }: CityNotFoundStateProps) {
  return (
    <section className={styles.notFoundCity} role="alert">
      <MapPinOff size={40} className={styles.notFoundIcon} aria-hidden="true" />
      <h2>Місто не знайдено</h2>
      <p>
        {query
          ? `За запитом «${query}» сервіс погоди нічого не знайшов. Перевірте правильність написання або оберіть інше місто.`
          : "Не вдалося знайти вказане місто."}
      </p>
      <button type="button" className={styles.resetButton} onClick={onReset}>
        <RotateCcw size={16} aria-hidden="true" />
        Повернутися до міста за замовчуванням
      </button>
    </section>
  )
}
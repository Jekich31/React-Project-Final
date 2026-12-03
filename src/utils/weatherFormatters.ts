import type { DailyForecastGroup, ForecastItemDTO } from "../types/weather.types"

const COMPASS_DIRECTIONS = [
  "Пн",
  "Пн-Сх",
  "Сх",
  "Пд-Сх",
  "Пд",
  "Пд-Зх",
  "Зх",
  "Пн-Зх",
] as const

const WEEKDAY_NAMES_SHORT = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"] as const
const MONTH_NAMES_SHORT = [
  "січ",
  "лют",
  "бер",
  "квіт",
  "трав",
  "черв",
  "лип",
  "серп",
  "вер",
  "жовт",
  "лист",
  "груд",
] as const

export function formatCityTime(unixSeconds: number, timezoneOffsetSeconds: number): string {
  const shiftedDate = new Date((unixSeconds + timezoneOffsetSeconds) * 1000)
  const hours = String(shiftedDate.getUTCHours()).padStart(2, "0")
  const minutes = String(shiftedDate.getUTCMinutes()).padStart(2, "0")
  return `${hours}:${minutes}`
}

export function formatDayDuration(sunrise: number, sunset: number): string {
  const diffSeconds = Math.max(0, sunset - sunrise)
  const totalMinutes = Math.round(diffSeconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} год`
}

export function degToCompass(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360
  const index = Math.round(normalized / 45) % 8
  return COMPASS_DIRECTIONS[index]
}

export function getShiftedDateKey(unixSeconds: number, timezoneOffsetSeconds: number): string {
  const shiftedDate = new Date((unixSeconds + timezoneOffsetSeconds) * 1000)
  const year = shiftedDate.getUTCFullYear()
  const month = String(shiftedDate.getUTCMonth() + 1).padStart(2, "0")
  const day = String(shiftedDate.getUTCDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function formatDayLabel(dateKey: string): string {
  const [yearStr, monthStr, dayStr] = dateKey.split("-")
  const dateObj = new Date(Date.UTC(Number(yearStr), Number(monthStr) - 1, Number(dayStr)))
  const weekday = WEEKDAY_NAMES_SHORT[dateObj.getUTCDay()]
  const dayNum = dateObj.getUTCDate()
  const monthName = MONTH_NAMES_SHORT[dateObj.getUTCMonth()]
  return `${weekday}, ${dayNum} ${monthName}`
}

export function groupForecastByDay(
  list: ForecastItemDTO[],
  timezoneOffsetSeconds: number,
): DailyForecastGroup[] {
  const groupedMap = new Map<string, ForecastItemDTO[]>()

  for (const item of list) {
    const key = getShiftedDateKey(item.dt, timezoneOffsetSeconds)
    const bucket = groupedMap.get(key)
    if (bucket) {
      bucket.push(item)
    } else {
      groupedMap.set(key, [item])
    }
  }

  const groups: DailyForecastGroup[] = []

  for (const [dateKey, items] of groupedMap.entries()) {
    let minTemp = Infinity
    let maxTemp = -Infinity

    for (const entry of items) {
      const candidateMin = entry.main.temp_min ?? entry.main.temp
      const candidateMax = entry.main.temp_max ?? entry.main.temp
      if (candidateMin < minTemp) minTemp = candidateMin
      if (candidateMax > maxTemp) maxTemp = candidateMax
    }

    const midIndex = Math.floor(items.length / 2)
    const representative = items[midIndex] ?? items[0]
    const condition = representative.weather[0]

    groups.push({
      dateKey,
      label: formatDayLabel(dateKey),
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      icon: condition?.icon ?? "01d",
      description: condition?.description ?? "",
      items,
    })

    if (groups.length === 5) break
  }

  return groups
}
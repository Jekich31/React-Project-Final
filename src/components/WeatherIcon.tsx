import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from "lucide-react"

interface WeatherIconProps {
  icon?: string
  size?: number
  className?: string
}

export function WeatherIcon({ icon = "01d", size = 32, className }: WeatherIconProps) {
  switch (icon) {
    case "01d":
      return <Sun size={size} color="#f59e0b" className={className} aria-hidden="true" />
    case "01n":
      return <Moon size={size} color="#6366f1" className={className} aria-hidden="true" />
    case "02d":
      return <CloudSun size={size} color="#f59e0b" className={className} aria-hidden="true" />
    case "02n":
      return <CloudMoon size={size} color="#6366f1" className={className} aria-hidden="true" />
    case "03d":
    case "03n":
    case "04d":
    case "04n":
      return <Cloud size={size} color="#64748b" className={className} aria-hidden="true" />
    case "09d":
    case "09n":
      return <CloudDrizzle size={size} color="#0284c7" className={className} aria-hidden="true" />
    case "10d":
    case "10n":
      return <CloudRain size={size} color="#0284c7" className={className} aria-hidden="true" />
    case "11d":
    case "11n":
      return <CloudLightning size={size} color="#eab308" className={className} aria-hidden="true" />
    case "13d":
    case "13n":
      return <CloudSnow size={size} color="#38bdf8" className={className} aria-hidden="true" />
    case "50d":
    case "50n":
      return <CloudFog size={size} color="#94a3b8" className={className} aria-hidden="true" />
    default:
      return <Cloud size={size} color="#64748b" className={className} aria-hidden="true" />
  }
}
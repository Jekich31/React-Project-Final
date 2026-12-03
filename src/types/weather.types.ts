export interface WeatherConditionDTO {
  id: number
  main: string
  description: string
  icon: string
}

export interface CurrentWeatherDTO {
  id: number
  name: string
  dt: number
  timezone: number
  coord: {
    lat: number
    lon: number
  }
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    humidity?: number
    pressure?: number
  }
  wind: {
    speed: number
    deg: number
  }
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  weather: WeatherConditionDTO[]
}

export interface ForecastItemDTO {
  dt: number
  dt_txt: string
  main: {
    temp: number
    feels_like: number
    temp_min?: number
    temp_max?: number
  }
  wind: {
    speed: number
    deg: number
  }
  weather: WeatherConditionDTO[]
}

export interface ForecastResponseDTO {
  city: {
    id: number
    name: string
    country: string
    timezone: number
    coord: {
      lat: number
      lon: number
    }
  }
  list: ForecastItemDTO[]
}

export interface FindResponseDTO {
  count: number
  list: CurrentWeatherDTO[]
}

export interface Coords {
  lat: number
  lon: number
}

export interface DailyForecastGroup {
  dateKey: string
  label: string
  minTemp: number
  maxTemp: number
  icon: string
  description: string
  items: ForecastItemDTO[]
}
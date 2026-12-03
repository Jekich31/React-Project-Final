import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Search } from "lucide-react"
import { z } from "zod"

const searchSchema = z.object({
  city: z
    .string()
    .trim()
    .min(2, "Введіть назву міста (мінімум 2 символи)")
    .max(80, "Назва міста занадто довга"),
})

type SearchFormValues = z.infer<typeof searchSchema>

interface SearchCityFormProps {
  currentCity: string
  onSelectCity: (city: string) => void
}

export function SearchCityForm({ currentCity, onSelectCity }: SearchCityFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      city: currentCity,
    },
  })

  useEffect(() => {
    reset({ city: currentCity })
  }, [currentCity, reset])

  const onSubmit = (values: SearchFormValues) => {
    onSelectCity(values.city.trim())
  }

  return (
    <form className="search-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="search-input-wrap">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          type="text"
          className="search-input"
          placeholder="Пошук міста..."
          aria-label="Пошук міста"
          {...register("city")}
        />
        <button type="submit" className="search-btn" disabled={isSubmitting}>
          Знайти
        </button>
      </div>
      {errors.city && (
        <p className="search-error" role="alert">
          {errors.city.message}
        </p>
      )}
    </form>
  )
}
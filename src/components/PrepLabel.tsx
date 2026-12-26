"use client"

import type { Dish } from "@/lib/dishes"
import { useDate } from "@/lib/use-date"
import { cn } from "@/lib/utils"

export function PrepLabel({ dish, className, compact = false }: { dish: Dish; className?: string; compact?: boolean }) {
  const prepped = useDate(0)
  const useBy = useDate(dish.life)

  return (
    <div className={cn("bg-white p-4 text-left font-stretch-75% text-zinc-950 shadow-[0_18px_30px_-12px_rgb(0_0_0/0.35)]", className)}>
      <p className={cn("leading-[0.95] font-extrabold tracking-tight", compact ? "text-2xl sm:text-3xl" : "text-4xl")}>{dish.name}</p>
      <div className="mt-3 flex items-baseline justify-between bg-zinc-950 px-2.5 py-1.5 text-white">
        <span className="text-sm font-semibold">Use by</span>
        <span className="text-xl font-extrabold tabular-nums">{useBy}</span>
      </div>
      <p className={cn("mt-3 leading-snug", compact ? "text-xs" : "text-lg")}>
        <span className="font-semibold">Ingredients: </span>
        {dish.ingredients.split("*").map((part, i) =>
          i % 2 === 1 ? <strong key={i} className="font-extrabold uppercase">{part}</strong> : part,
        )}
      </p>
      <p className={cn("mt-3 border-t border-zinc-950 pt-2 font-medium", compact ? "text-xs" : "text-base")}>
        Prepped {prepped} by {dish.prepBy}
      </p>
    </div>
  )
}

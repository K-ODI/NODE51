import { cn } from "@/lib/utils"

// Adapté de 21st.dev/@minhxthanh/interactive-image-accordion :
// piloté par props, utilisable au survol, au clic et au clavier, empilé verticalement sur mobile.
interface Props {
  items: { id: string; title: string; imageUrl: string }[]
  activeId: string
  onSelect: (id: string) => void
  className?: string
}

export function InteractiveImageAccordion({ items, activeId, onSelect, className }: Props) {
  return (
    <div className={cn("flex h-[480px] flex-col gap-2 md:h-[420px] md:flex-row md:gap-3 lg:h-[540px]", className)}>
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(item.id)}
            onMouseEnter={() => onSelect(item.id)}
            className={cn(
              "relative min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-in-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              active ? "grow-[5]" : "grow",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.imageUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_25%]" />
            <span
              className={cn(
                "absolute inset-0 transition-colors duration-700",
                active ? "bg-gradient-to-t from-black/80 via-black/10 to-transparent" : "bg-black/55",
              )}
            />
            <span
              className={cn(
                "absolute bottom-4 left-5 whitespace-nowrap font-black text-white md:bottom-6",
                active
                  ? "text-lg lg:text-2xl"
                  : "text-sm md:left-1/2 md:-translate-x-1/2 md:rotate-180 md:[writing-mode:vertical-rl] lg:text-base",
              )}
            >
              {item.title}
            </span>
          </button>
        )
      })}
    </div>
  )
}

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Three looks only: one filled primary (Leaf, 3D press), one quiet
// secondary, and a text button. outline/secondary share the quiet look and
// ghost/link share the text look so older call sites keep working.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border-2 border-transparent font-extrabold whitespace-nowrap outline-none select-none transition-colors focus-visible:ring-4 focus-visible:ring-ring/40 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "border-leaf bg-leaf text-[17px] text-white shadow-[0_4px_0_var(--color-leaf-edge)] hover:bg-[#278048] active:translate-y-1 active:shadow-[0_0_0_var(--color-leaf-edge)] disabled:border-line disabled:bg-line disabled:text-ink/60 disabled:shadow-none motion-reduce:transition-none",
        secondary:
          "border-line bg-sand text-ink hover:bg-line/60 disabled:text-ink/50",
        outline:
          "border-line bg-sand text-ink hover:bg-line/60 disabled:text-ink/50",
        ghost:
          "text-ink underline-offset-4 hover:bg-sand hover:underline disabled:text-ink/50",
        destructive:
          "border-line bg-sand text-warm hover:bg-line/60 disabled:text-ink/50",
        link: "font-bold text-sky underline underline-offset-4 hover:no-underline",
      },
      size: {
        default: "h-[52px] px-5 text-base",
        xs: "h-8 gap-1 rounded-md px-2.5 text-xs [&_svg:not([class*='size-'])]:size-4",
        sm: "h-11 px-4 text-sm",
        lg: "h-[52px] px-6 text-[17px]",
        icon: "size-[52px]",
        "icon-xs": "size-8 rounded-md [&_svg:not([class*='size-'])]:size-4",
        "icon-sm": "size-11",
        "icon-lg": "size-[52px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }

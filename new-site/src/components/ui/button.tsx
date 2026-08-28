import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

type Variant = "primary" | "outline" | "ghost" | "inverse"
type Size = "sm" | "md" | "lg"

const base =
  "group/button relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap transition-[transform,box-shadow,background-color,color,border-color] duration-300 ease-out will-change-transform hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50"

const variants: Record<Variant, string> = {
  primary:
    "bg-ember text-ember-foreground shadow-[0_10px_30px_-12px_var(--ember)] hover:bg-ember-strong hover:shadow-[0_18px_40px_-14px_var(--ember)]",
  outline:
    "border border-line-strong bg-surface/60 text-foreground backdrop-blur hover:border-ember hover:text-ember",
  ghost: "text-foreground/80 hover:bg-foreground/5 hover:text-foreground",
  inverse:
    "bg-foreground text-background hover:bg-foreground/90 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.6)]",
}

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
}

type ButtonBaseProps = {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonBaseProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonBaseProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  )
}

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Every action goes through this Button (see .claude/skills/ui-design/references/tap-target-size.md).
 * - press feedback on all variants
 * - visual size stays compact, hit area is extended to 44px with ::before
 */
const buttonVariants = cva(
  "press group/button relative inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none before:absolute before:content-[''] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "border-border bg-background hover:bg-muted dark:border-input dark:bg-transparent dark:hover:bg-accent",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted dark:hover:bg-accent",
        text: "text-brand hover:bg-primary/10",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        "destructive-text": "text-destructive hover:bg-destructive/10",
        link: "text-brand underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-4 before:-inset-y-[3px] before:inset-x-0",
        sm: "h-8 gap-1.5 rounded-md px-3 text-[0.8125rem] before:-inset-y-[7px] before:-inset-x-1 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 rounded-lg px-6 text-base before:inset-0",
        icon: "size-10 before:-inset-[3px]",
        "icon-sm": "size-8 rounded-md before:-inset-[7px]",
        "icon-xs": "size-6 rounded-md before:-inset-[11px] [&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function Button({ className, variant = "default", size = "default", ...props }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }

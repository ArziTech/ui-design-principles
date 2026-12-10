import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center p-1 text-muted-foreground group-data-horizontal/tabs:h-10 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        // pill: container radius 8 - padding 4 = indicator radius 4 (concentric)
        default: "rounded-lg bg-muted",
        line: "gap-1 rounded-none bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** One shared indicator slides (position + width together) to the active tab. */
function TabsList({ className, variant = "default", children, ...props }: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List data-slot="tabs-list" data-variant={variant} className={cn(tabsListVariants({ variant }), className)} {...props}>
      {children}
      <TabsPrimitive.Indicator
        className={cn(
          "absolute top-1/2 left-0 -z-0 h-(--active-tab-height) w-(--active-tab-width) -translate-y-1/2 translate-x-(--active-tab-left) transition-[translate,width] duration-200 ease-out",
          variant === "line"
            ? "top-auto bottom-0 h-0.5 translate-y-0 rounded-full bg-primary"
            : "rounded bg-background shadow-sm dark:bg-accent"
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "press relative z-10 inline-flex h-8 flex-1 before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] items-center justify-center gap-1.5 rounded px-3 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("flex-1 text-sm outline-none transition-[opacity,translate] duration-300 ease-out data-starting-style:opacity-0 motion-safe:data-starting-style:data-[activation-direction=right]:translate-x-3 motion-safe:data-starting-style:data-[activation-direction=left]:-translate-x-3", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

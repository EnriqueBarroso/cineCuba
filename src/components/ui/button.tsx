import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquesa disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-lg",
        outline: "border border-hairline bg-transparent text-foreground hover:bg-secondary hover:border-muted-foreground rounded-lg",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-lg",
        ghost: "hover:bg-secondary hover:text-foreground rounded-lg",
        link: "text-turquesa underline-offset-4 hover:underline",
        // Acción principal (coral, solo para "Ver ahora"/reproducir y "Apoyar"). Texto noche: contraste AA.
        cta: "bg-coral text-noche font-bold rounded-lg hover:bg-coral/90",
        // Secundaria sobre fondos oscuros: transparente con borde claro.
        outlineLight: "border-2 border-marfil/70 bg-transparent text-marfil rounded-lg hover:border-marfil hover:bg-marfil/10",
        hero: "bg-foreground text-background rounded-lg hover:bg-foreground/90",
        heroOutline: "border border-foreground/40 bg-transparent text-foreground rounded-lg hover:bg-foreground/10 hover:border-foreground",
        accent: "bg-turquesa text-noche rounded-lg hover:bg-turquesa/85",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

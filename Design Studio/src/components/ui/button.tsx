import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl text-sm font-medium tracking-wide ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary hover:shadow-glow transition-all backdrop-blur-md relative overflow-hidden after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-primary-glow/30 after:to-transparent after:translate-x-[-200%] hover:after:translate-x-[200%] after:transition-transform after:duration-1000",
        destructive: "bg-destructive/90 text-destructive-foreground hover:bg-destructive/100 shadow-destructive/20 hover:shadow-destructive/40 backdrop-blur-md transition-all",
        outline: "bg-gradient-glass border border-border/20 hover:border-primary/30 hover:bg-gradient-glass/80 text-foreground transition-all shadow-glass hover:shadow-premium backdrop-blur-md",
        secondary: "bg-gradient-glass text-foreground hover:bg-gradient-glass/90 shadow-glass hover:shadow-premium backdrop-blur-md transition-all",
        ghost: "hover:bg-gradient-glass hover:shadow-glass transition-all backdrop-blur-md text-muted-foreground hover:text-foreground",
        link: "text-primary hover:text-primary-glow transition-all relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-primary/50 after:origin-left hover:after:scale-x-100 after:scale-x-0 after:transition-transform",
        
        // Premium Design Studio Variants
        toolbar: "bg-gradient-glass border border-border/10 hover:border-primary/20 text-foreground shadow-glass hover:shadow-premium backdrop-blur-md transition-all min-w-[8rem] hover:bg-gradient-glass/90 hover-float",
        workspace: "bg-gradient-panel border border-border/10 hover:border-primary/20 text-foreground shadow-panel hover:shadow-premium backdrop-blur-md transition-all hover-float",
        canvas: "glass-panel hover:border-primary/20 text-foreground hover:shadow-premium backdrop-blur-md transition-all hover-float",
        simulate: "bg-gradient-primary text-primary-foreground shadow-glow hover:shadow-glow font-medium transition-all backdrop-blur-md min-w-[8rem] relative overflow-hidden after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-primary-glow/40 after:to-transparent after:translate-x-[-200%] hover:after:translate-x-[200%] after:transition-transform after:duration-1000 hover-float",
        success: "bg-success/90 text-success-foreground hover:bg-success shadow-success/30 hover:shadow-success/50 transition-all backdrop-blur-md hover-float",
        warning: "bg-warning/90 text-warning-foreground hover:bg-warning shadow-warning/30 hover:shadow-warning/50 transition-all backdrop-blur-md hover-float",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-4",
        lg: "h-12 rounded-xl px-8",
        icon: "h-11 w-11",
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
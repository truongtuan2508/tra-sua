import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-[2rem] border-2 border-white bg-white/80 shadow-xl shadow-pink-200/50 backdrop-blur", className)} {...props} />
));
Card.displayName = "Card";

export { Card };

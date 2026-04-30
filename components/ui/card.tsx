// /Users/kianhongchee/Projects/currency-conversation-fe/components/ui/card.tsx
import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Card = ({ className, children, ...props }: CardProps): ReactNode => {
  return (
    <div className={cn("rounded-xl border bg-white shadow-sm", className)} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ className, children, ...props }: CardProps): ReactNode => {
  return (
    <div className={cn("space-y-1.5 p-6", className)} {...props}>
      {children}
    </div>
  );
};

export const CardTitle = ({ className, children, ...props }: CardProps): ReactNode => {
  return (
    <h3 className={cn("text-xl font-semibold", className)} {...props}>
      {children}
    </h3>
  );
};

export const CardContent = ({ className, children, ...props }: CardProps): ReactNode => {
  return (
    <div className={cn("p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
};

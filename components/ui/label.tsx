// /Users/kianhongchee/Projects/currency-conversation-fe/components/ui/label.tsx
import * as LabelPrimitive from "@radix-ui/react-label";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface LabelProps extends ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
  children: ReactNode;
}

export const Label = ({ className, children, ...props }: LabelProps): ReactNode => {
  return (
    <LabelPrimitive.Root className={cn("text-sm font-medium text-slate-700", className)} {...props}>
      {children}
    </LabelPrimitive.Root>
  );
};

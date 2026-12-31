import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-[80%] min-w-0 rounded-lg border border-[#ffffff]/20 bg-transparent px-2.5 py-1 text-base text-[#ffffff] caret-[#ffffff] transition-colors outline-none placeholder:text-[#ffffff]/40 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-[#c8f75c] focus-visible:ring-2 focus-visible:ring-[#c8f75c]/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
// import { Loader2Icon } from "lucide-react"

// import { cn } from "@/lib/utils"

// function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
//   return (
//     <Loader2Icon
//       role="status"
//       aria-label="Loading"
//       className={cn("size-4 animate-spin", className)}
//       {...props}
//     />
//   )
// }

// export { Spinner }
// import React from "react"
// import { Loader2Icon } from "lucide-react"
// import { cn } from "@/lib/utils"

// // Use forwardRef so Radix UI can pass a 'ref' to the spinner when it's inside buttons
// const Spinner = React.forwardRef<SVGSVGElement, React.ComponentProps<"svg">>(
//   ({ className, ...props }, ref) => {
//     return (
//       <Loader2Icon
//         ref={ref} // Attach the ref here
//         role="status"
//         aria-label="Loading"
//         className={cn("size-4 animate-spin", className)}
//         {...props}
//       />
//     )
//   }
// )

// Spinner.displayName = "Spinner"

// export { Spinner }
// src/components/ui/spinner.tsx
import React from "react"
import { Loader2Icon } from "lucide-react"
import { cn } from "@/lib/utils"

// We pull 'size' out of props so it doesn't get passed to the <svg>
interface SpinnerProps extends React.ComponentProps<"svg"> {
  size?: "sm" | "md" | "lg"
}

const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <Loader2Icon
        ref={ref}
        role="status"
        aria-label="Loading"
        // If size is passed, we map it to Tailwind classes
        // Otherwise, it defaults to size-4
        className={cn(
          "animate-spin",
          size === "sm" && "size-4",
          size === "md" && "size-8",
          size === "lg" && "size-12",
          !size && "size-4", 
          className
        )}
        {...props} // size is NOT in here anymore, so SVG is happy
      />
    )
  }
)

Spinner.displayName = "Spinner"

export { Spinner }
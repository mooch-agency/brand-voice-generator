import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  stackedPlaceholder?: string | string[]
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, stackedPlaceholder, value, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false)
    const isEmpty = !value || value === ""
    const placeholderLines =
      typeof stackedPlaceholder === "string"
        ? stackedPlaceholder.split("\n")
        : Array.isArray(stackedPlaceholder)
        ? stackedPlaceholder
        : []

    return (
      <div className="relative w-full">
        <textarea
          className={cn(
            "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:text-foreground dark:bg-slate-900 dark:border-slate-700",
            className,
          )}
          ref={ref}
          value={value}
          onFocus={e => {
            setIsFocused(true)
            onFocus && onFocus(e)
          }}
          onBlur={e => {
            setIsFocused(false)
            onBlur && onBlur(e)
          }}
          {...props}
        />
        {stackedPlaceholder && isEmpty && !isFocused && (
          <div
            className="pointer-events-none absolute left-3 top-2 text-muted-foreground text-sm whitespace-pre-line select-none"
            style={{
              // Match textarea padding and font
              right: 0,
              bottom: 0,
            }}
          >
            {placeholderLines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>
    )
  },
)
Textarea.displayName = "Textarea"

export { Textarea }

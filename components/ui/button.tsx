
import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'primary' | 'outline' | 'ghost' | 'link'
    size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

        let variantStyles = ""
        switch (variant) {
            case 'default':
                variantStyles = "bg-primary text-primary-foreground hover:bg-primary/90" // user needs to define primary in css
                break
            case 'primary': // Custom for gradient button
                variantStyles = "bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700 shadow-lg shadow-blue-500/20"
                break
            case 'outline':
                variantStyles = "border border-input border-zinc-700 bg-background/50 hover:bg-zinc-800 hover:text-white text-zinc-300"
                break
            case 'ghost':
                variantStyles = "hover:bg-zinc-800 hover:text-white text-zinc-400"
                break
            case 'link':
                variantStyles = "text-primary underline-offset-4 hover:underline"
                break
        }

        let sizeStyles = "h-10 px-4 py-2"
        if (size === 'sm') sizeStyles = "h-9 rounded-md px-3"
        if (size === 'lg') sizeStyles = "h-11 rounded-md px-8"
        if (size === 'icon') sizeStyles = "h-10 w-10"

        return (
            <button
                className={cn(baseStyles, variantStyles, sizeStyles, className)}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }

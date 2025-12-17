"use client"
import clsx from "clsx"

export const Button = ({className, children}: {className?: string, children: React.ReactNode}) => {
    return <div className={clsx("outline-none bg-neutral-50 px-4 py-2 rounded-lg",className)}>
        {children}
    </div>
}
"use client"

import clsx from "clsx"

export const Pill = ({children, className}: {children: React.ReactNode, className?: string}) => {
  return (
    <div className={clsx("outline-none text-neutral-50 bg-neutral-800/40 flex justify-center items-center px-4 py-1 rounded-full border border-zinc-800",className)}>
        {children}
    </div>
  )
}


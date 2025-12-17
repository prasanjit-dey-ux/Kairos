import clsx from 'clsx'
import React from 'react'

export const Container = ({children, className}: {children: React.ReactNode, className?: string}) => {
  return (
    <div className={clsx('border-x border-neutral-200 max-w-7xl  mx-auto px-6 min-h-screen  ',className)}>
        {children}
    </div>
  )
}


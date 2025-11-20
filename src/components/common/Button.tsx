import type { ComponentPropsWithoutRef } from 'react'
import clsx from 'clsx'

type ButtonProps = {
  variant?: 'primary' | 'secondary'
} & ComponentPropsWithoutRef<'a'>

export function Button({ variant = 'primary', className, ...rest }: ButtonProps) {
  const classes = clsx(
    variant === 'primary' ? 'primary-button' : 'secondary-button',
    className,
  )

  return <a {...rest} className={classes} />
}


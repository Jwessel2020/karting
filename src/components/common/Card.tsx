import type { ReactNode } from 'react'
import clsx from 'clsx'
import { Tag } from './Tag'

type CardProps = {
  title: string
  subtitle?: string
  tag?: string
  highlight?: boolean
  children?: ReactNode
  meta?: string[]
  className?: string
}

export function Card({
  title,
  subtitle,
  tag,
  highlight,
  children,
  meta,
  className,
}: CardProps) {
  return (
    <article className={clsx('content-card', highlight && 'accent', className)}>
      <header>
        <div className="card-meta">
          {tag ? <Tag label={tag} /> : null}
          {meta?.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
        <h3>{title}</h3>
        {subtitle ? <p>{subtitle}</p> : null}
      </header>
      {children}
    </article>
  )
}


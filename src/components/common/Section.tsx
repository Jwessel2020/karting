import type { ReactNode } from 'react'
import clsx from 'clsx'

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  highlight?: boolean
  children: ReactNode
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  highlight,
  align = 'left',
  children,
}: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="page-width">
        <div className={clsx('section-body', highlight && 'section-surface')}>
          <div className={clsx('section-header', align === 'center' && 'centered')}>
            <div className="section-eyebrow">{eyebrow}</div>
            <h2 className="section-title">{title}</h2>
            {description ? <p className="section-description">{description}</p> : null}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}


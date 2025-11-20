import { Section } from '@/components/common/Section'
import { StatBar } from '@/components/common/StatBar'
import { Tag } from '@/components/common/Tag'
import { pathwaySteps } from '@/content/pathway'

export function PathwaySection() {
  return (
    <Section
      id="pathway"
      eyebrow="Driver Development Pathway"
      title="From rental laps to national grids"
      description="Three clear phases guide members through 390cc fundamentals, Tillotson T4 single-make racing, and Rotax Max sprints. Every driver receives data-backed feedback before progressing."
      highlight
    >
      <div className="pathway-list">
        {pathwaySteps.map((step) => (
          <article key={step.id} className="pathway-step">
            <div>
              <div className="card-meta">
                <Tag label={step.stage} />
                <Tag label={`${step.readiness}% ready`} />
                {step.status ? <Tag label={step.status} /> : null}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
            <div>
              <StatBar label="Progression readiness" value={step.readiness} />
            </div>
            <div>
              <h4>{step.focus.title}</h4>
              <ul>
                {step.focus.points.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{step.experience.title}</h4>
              <ul>
                {step.experience.points.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}


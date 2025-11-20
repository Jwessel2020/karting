type TechnicalTrack = {
  title: string
  tag: string
  description: string
  focus: string[]
}

export const technicalTracks: TechnicalTrack[] = [
  {
    title: 'Mechanic Lab Crew',
    tag: 'Setup',
    description:
      'Bridge classroom theory with kart-side execution. Students rotate through chassis, axle, engine, and tire stations every month.',
    focus: [
      'Chassis setup boards to understand caster/camber, toe, and ride-height changes.',
      'Engine maintenance: carb cleaning, spark plug reads, gearing swaps.',
      'Rapid pit-stop drills and repair rehearsals before endurance events.',
    ],
  },
  {
    title: 'Data & Coaching Studio',
    tag: 'Data',
    description:
      'Build analytical muscle by breaking down laps, exporting telemetry, and presenting insights back to the drivers.',
    focus: [
      'Telemetry capture with Alfano/MyChron plus dashboards in Notion and Google Looker Studio.',
      'Onboard library tagged by corner, condition, and driver for quick references.',
      'Mentor framework for delivering coaching notes and season-long development plans.',
    ],
  },
  {
    title: 'Motorsport Career Platform',
    tag: 'Career',
    description:
      'Use karting as a launchpad into motorsport operations, marketing, sponsorship, and entrepreneurship.',
    focus: [
      'Talks with team principals, engineers, data strategists, and commercial leads.',
      'Visits to partner teams plus volunteering opportunities at national races.',
      'Support to craft portfolios and applications for motorsport internships.',
    ],
  },
]


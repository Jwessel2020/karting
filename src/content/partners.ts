type Partner = {
  name: string
  role: string
  description: string
  link?: string
  image?: string
}

export const partners: Partner[] = [
  {
    name: 'Kartpetania',
    role: 'Home circuit & endurance base',
    description:
      'Preferred access, discounted track time, and dedicated slots for IE endurance races ranging from 1h to 24h.',
    link: 'https://www.kartpetania.com/',
    image: '/media/partners.png',
  },
  {
    name: 'MJ Racing · Tillotson T4',
    role: 'Single-make competition partner',
    description:
      'Exclusive IE page for T4 race entries, parity checks, and mechanical backing to prepare for the Tillotson Nations Cup.',
    link: 'https://tillotson.ie/',
    image: '/media/logo.png',
  },
]


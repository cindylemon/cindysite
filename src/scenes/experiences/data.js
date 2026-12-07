// All the text on the Experiences page lives here, so you can edit content
// without touching the layout code. Anything marked TODO is a placeholder.

import best from '../../assets/scrolling/best.png'
import jyi from '../../assets/scrolling/jyi.png'
import csss from '../../assets/scrolling/csss.png'
import sus from '../../assets/scrolling/sus_logo.webp'
import byteCamp from '../../assets/scrolling/byte_logo.png'
import bactive from '../../assets/scrolling/bactive.avif'

// The three grey cards at the top. Shape is the same for jobs and trains:
//   { id, title, role, dates, summary, responsibilities[] }
export const jobs = [
  {
    id: 'netgear',
    title: 'NETGEAR',
    role: 'Software Test Engineer Intern',
    dates: 'Sep 2026 - Dec 2026',
    summary: 'Testing NETGEAR mobile hotspots and associated web & mobile apps.',
    responsibilities: [
      'TODO: responsibility one',
      'TODO: responsibility two',
      'TODO: responsibility three',
    ],
  },
  {
    id: 'ubc-chem',
    title: 'UBC Chemistry',
    role: 'Information Technology Analyst Student',
    dates: 'May 2026 - Aug 2026',
    summary: 'TODO: one-sentence summary of the role.',
    responsibilities: [
      'TODO: responsibility one',
      'TODO: responsibility two',
      'TODO: responsibility three',
    ],
  },
  {
    id: 'ubc-cs',
    title: 'UBC Computer Science',
    role: 'Student Programmer',
    dates: 'Mar 2026 - May 2026',
    summary: 'TODO: one-sentence summary of the role.',
    responsibilities: [
      'TODO: responsibility one',
      'TODO: responsibility two',
      'TODO: responsibility three',
    ],
  },
]

// The train cars, in the order they appear. `logo` is drawn on the car;
// `round: true` crops it to a circle like the mockup; `badge: true` puts it
// on a white circle (for dark logos that vanish on the navy car).
// Names are guesses from the logos, so fix them if they're off.
export const clubs = [
  { id: 'best', logo: best, round: true, title: 'UBC BEST' },
  { id: 'jyi', logo: jyi, round: true, title: 'JYI' },
  { id: 'csss', logo: csss, title: 'CSSS' },
  { id: 'sus', logo: sus, round: true, title: 'Science Undergraduate Society' },
  { id: 'bytecamp', logo: byteCamp, badge: true, title: 'Byte Camp' },
  { id: 'bactive', logo: bactive, title: 'B-Active Badminton Club' },
].map((c) => ({
  role: 'TODO: your role',
  dates: 'TODO: dates',
  summary: 'TODO: one-sentence summary.',
  responsibilities: ['TODO: what you did', 'TODO: what you did'],
  ...c,
}))

// All the text + graphics for the About page live here. Edit freely.

import resume from '../../assets/CindyWuResumeS27.pdf'
// import me from '../../assets/about/me.png'   // <- drop an image in src/assets/about/ and import it like this

export const heading = 'hello !'

// Optional photo shown at the top of the card. Set to null for none.
//   photo: { src: me, alt: 'me!', shape: 'round' }   (shape: 'round' | 'rounded' | 'square')
export const photo = null

// Each string is one paragraph. HTML is allowed (<a>, <b>, <i>).
export const paragraphs = [
  "I'm Cindy (she/her), and I'm a Vancouver-based Computer Science student at the University of British Columbia.",
  "I'm passionate about growing not only as a student and problem solver, but as a person as well. I'm always seeking out new experiences, new learning opportunities, and new people to meet.",
  "If you need a hair cut, I'm a (very) amateur barber and hair stylist. I love to laugh and have fun, and in my free time I love to play badminton and am training for my first half marathon in May. I love live music, making things, and meeting new people.",
  "Thanks for visiting my site!"
]

// The pill buttons at the bottom of the card.
export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cindywu8/' },
  { label: 'GitHub', href: 'https://github.com/cindylemon' },
  { label: 'Spotify', href: 'https://open.spotify.com/user/9jasfufaiqm4b7d1oznrfb3ot?si=0e1985872403434e' },
  { label: 'Strava', href: 'https://www.strava.com/athletes/106203002' },
  { label: 'Resume', href: resume },
]

// Loose graphics scattered around the page. Add as many as you like.
// Fields: src, left/top/right/bottom, width, rotate (deg), opacity, front (above the card), hideOnMobile, alt
// Example (uncomment after importing an image above):
//   { src: star, left: '4%', top: '15%', width: '10%', rotate: -12 },
export const decorations = []

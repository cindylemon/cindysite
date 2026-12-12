// All the text + graphics for the Projects page live here. Edit freely.
//
// To add a project, copy one block and fill it in. Filter buttons at the top are built
// automatically from the tags you use, so a new tag = a new button.
//   { title, description, tags: [...], links: [{ label, href }] }   (links can be [])
// Optional per project:
//   image: someImport   -> preview picture at the top of the card (put files in src/assets/projects/)
//   color: '#ffd6e0'    -> color of the placeholder block when there's no image

// import star from '../../assets/projects/star.png'   // <- drop images in src/assets/projects/

// Placeholder colors, handed out to cards in order when a project has no image/color of its own.
export const PALETTE = ['#ffd6e0', '#fff2b3', '#c8f0d4', '#d6e4ff', '#e6d6ff', '#ffe0c2']

export const heading = 'my projects'

// true = every card gets a preview area on top (your image, or a colored placeholder).
// false = compact text-only cards. Flip it any time; nothing else needs to change.
export const showPreviews = false

export const projects = [
  {
    title: 'gratitude collage',
    description: 'curated 19 memories for my 19th birthday. [react, html, css, js]',
    tags: ['frontend'],
    links: [
      { label: 'GitHub', href: 'https://github.com/cindylemon/cindyis19' },
      { label: 'Website', href: 'https://cindylemon.github.io/cindyis19/' },
    ],
  },
  {
    title: 'rambl',
    description: 'empathetic (but not enabling) crash-out de-escalator to dump your feelings into when life gets overwhelming, with optional action-plans',
    tags: ['frontend', 'hackathon'],
    links: [
      // TODO: the old site had a placeholder GitHub link here (github.com/username/task-api), so I left it out
      { label: 'Website', href: 'https://www.rambl.tech/' },
      { label: 'Devpost', href: 'https://devpost.com/software/rambl' },
    ],
  },
  {
    title: 'team canada badminton player dashboard',
    description: 'visualizing an interactive canadian national team player information by building a custom REST API.',
    tags: ['frontend', 'backend'],
    links: [
      { label: 'GitHub', href: 'https://github.com/cindylemon/canadian-national-team-dashboard-and-api' },
    ],
  },
  {
    title: 'nyc airbnb price predictor',
    description: 'predicting nyc airbnb prices with various machine learning pipelines (homework assignment) [python]',
    tags: ['data'],
    links: [
      { label: 'Website', href: 'https://cindylemon.github.io/new-york-airbnb-price-predictor/' },
    ],
  },
  {
    title: 'food.com recipe title clustering report',
    description: 'analyzed food.com recipes, applying nlp embeddings and comparing clustering algorithms to find optimal cohesive groupings. [python]',
    tags: ['data'],
    links: [
      { label: 'Website', href: 'https://cindylemon.github.io/food.com-clustering-report/' },
    ],
  },
  {
    title: 'rendAIvous',
    description: 'scheduling tool that finds synchronicities within calendars and suggests activities based on preferences, timing, location. [react, fastapi, gemini api]',
    tags: ['backend', 'frontend', 'hackathon'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sefu06/RendAIvous' },
      { label: 'Devpost', href: 'https://devpost.com/software/rendaivous' },
    ],
  },
  {
    title: 'pleasant pi player',
    description: 'hands-free raspberry pi voice-controlled audio assistant. [python]',
    tags: ['backend'],
    links: [
      { label: 'GitHub', href: 'https://github.com/cindylemon/pleasant-pi-player' },
    ],
  },
  {
    title: 'awesome flashcard app',
    description: 'simple flashcard app with persistance and (imo) attractive ui (cpsc 210 term project) [java]',
    tags: ['backend', 'frontend'],
    links: [
      { label: 'GitHub', href: 'https://github.com/cindylemon/awesome-flashcard-app' },
    ],
  },
]

// Loose graphics scattered around the page. Add as many as you like.
// Fields: src, left/top/right/bottom, width, rotate (deg), opacity, front (above the cards), hideOnMobile, alt
// Example (uncomment after importing an image above):
//   { src: star, right: '3%', top: '20%', width: '9%', rotate: 15, hideOnMobile: true },
export const decorations = []

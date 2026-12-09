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
      'Accelerate defect triaging and log parsing with Python scripts, Claude, and <b>Atlassian Rovo</b>, authoring detailed technical bug reports and verification in Jira.',
      'Validate end-to-end functionality across edge cases for mobile hotspots \& associated WebUI/companion apps, ensuring cross-platform feature parity, seamless network configuration, and stable UX.',
      'Analyze low-level system telemetry and RF logs using Qualcomm diagnostics tools <b>(QXDM, QCAT)</b> to debug modem drivers, firmware anomalies, and network signaling issues on mobile hotspots.',
      'Execute hardware-in-the-loop (HIL) testing using shield rooms and <b>Anritsu</b> base station simulators and perform factory firmware flashing/provisioning using internal configuration tools.',
    ],
  },
  {
    id: 'ubc-chem',
    title: 'UBC Chemistry',
    role: 'Information Technology Analyst Student',
    dates: 'May 2026 - Aug 2026',
    summary: 'Build, maintain, and troubleshoot UBC Chemistry department hardware, software, and network systems.',
    responsibilities: [
      '<b>TA Scheduler:</b> Engineer, test, and extend a full-stack <b>React</b> and <b>MySQL</b> application to streamline invigilator and grader assignments for exams across 82 departmental courses.}',
      '<b>Chemistry Department Portal:</b> Architect and deploy a centralized web portal using <b>Flask</b> and <b>PostgreSQL</b> to streamline information, internal administrative workflows, data management for over 300 faculty and students.',
      'Building desktop computers, troubleshooting VPN and internet issues affecting the entire department, labelling inventory',
    ],
  },
  {
    id: 'ubc-cs',
    title: 'UBC Computer Science',
    role: 'Student Programmer',
    dates: 'Mar 2026 - May 2026',
    summary: 'Accelerated workflow efficiency by 80% by leveraging <b>Claude Code</b> to create programs for UBC Computer Science Tri-Mentoring program and events.',
    responsibilities: [
      '<b>Tri-Mentoring Database:</b> Built a relational database with <b>PostgreSQL</b> and <b>MySQL</b> of past participants, migrating and cleaning 20+ years of Excel data of over 2500 volunteer mentors and 4600 mentees.',
      '<b>Event Demographics Tool:</b> Integrated an internal <b>REST API</b> to extract student attendance data, automating the processing and export of custom demographic reports across customizable date ranges.',
      '<b>Tri-Mentoring Matching:</b> Created a JavaScript app to match triads together based on industry interests.',
      'Created a Microsoft VBA script with Excel to create a program comparing two lists, outputting differences and related information.'
    ],
  },
]

// The train cars, in the order they appear. `logo` is drawn on the car;
// `round: true` crops it to a circle like the mockup; `badge: true` puts it
// on a white circle (for dark logos that vanish on the navy car).
// Names are guesses from the logos, so fix them if they're off.
//
// Held more than one role at an org? Add `positions` (newest first) and set
// `dates` to the overall span. The modal then shows one block per role and
// ignores the top-level `role` / `responsibilities`.
const multiRole = () => [
  { role: 'TODO: newest role', dates: 'TODO: dates', responsibilities: ['TODO: what you did', 'TODO: what you did'] },
  { role: 'TODO: earlier role', dates: 'TODO: dates', responsibilities: ['TODO: what you did'] },
]

export const clubs = [
  {
    id: 'best',
    logo: best,
    round: true,
    title: 'UBC BEST',
    role: 'Marketing Member',
    dates: 'Sep 2025 - May 2026',
    summary: 'Marketing for the UBC Biomedical Engineering Student Team, a 100+ person student design team.',
    responsibilities: [
      'Collaborated with 4 others to create social media content to promote our 100+ person student design team.',
      'Secured opportunities to find new members and market the Team, such as initiating a hackathon sponsorship.',
      'Created a new website for the Team with <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b>, and <b>React</b>.',
    ],
  },
  {
    id: 'jyi',
    logo: jyi,
    round: true,
    title: 'JYI',
    role: 'Chief Technology Officer',
    dates: 'Jan 2026 - Present',
    summary: 'Technical leadership on the executive board of the Journal of Young Investigators, an intenational, undergraduate-run scientific research journal.',
    responsibilities: [
      'Launch new technological initiatives while enhancing website functionality, user experience, and accessibility.',
      'Provide technical leadership on the executive board, overseeing the technology department and ensuring digital functionality for over 40 staff.',
      'Maintain and write <b>JavaScript</b> scripts for automation, saving hours of manual labour.',
    ],
  },
  {
    id: 'csss',
    logo: csss,
    title: 'CSSS',
    dates: 'Oct 2025 - Present',
    summary: 'Passionate member of the UBC Computer Science Student Society, supporting 3,000+ computer science students.',
    positions: [
      {
        role: 'Vice President, Social',
        dates: 'Jun 2026 - Present',
        responsibilities: [
          'Lead a team of 6 to organize catering, venue booking, and logistics for departmental events catered to 3,000+ computer science students.',
          'Coordinate with marketing teams and other executives to ensure consistent branding, well-promoted events, and smooth event-day logistics.',
        ],
      },
      {
        role: 'Science Undergraduate Society Representative',
        dates: 'Oct 2025 - Aug 2026',
        responsibilities: [
          'Volunteered at CSSS events that impact and provide opportunities to all computer science students.',
          'Advocated for CSSS and its members in Science Council.',
        ],
      },
    ],
  },
  {
    id: 'sus',
    logo: sus,
    round: true,
    title: 'Science Undergraduate Society',
    dates: 'Sep 2024 - Present',
    summary: 'Serving 10,000+ UBC Science students and 50+ UBC Science Clubs through advocacy, events, and volunteer coordination.',
    positions: [
      {
        role: 'Associate Vice President, Communications',
        dates: 'Jun 2026 - Present',
        responsibilities: [
          'Plan, budget, and oversee a 200+ person 24-hour hackathon with 14 teammates, liaising with faculty and clubs.',
          'Oversee, assist, and delegate to a team of Web Developers to maintain the Society website and create new tools.',
          'Coordinate between web developers and the hackathon team to ensure quality and timely completion of hackathon web projects.',
        ],
      },
      {
        role: 'Computer Science Representative',
        dates: 'Oct 2025 - Aug 2026',
        responsibilities: [
          'Advocate for UBC Computer Science students by representing their interests and voting on policy decisions affecting the student community.',
          'Liaise with clubs representing Computer Science students, assisting in their initiatives and needs.',
        ],
      },
      {
        role: 'Human Resources Co-Chair (Previously Coordinator)',
        dates: 'Jun 2025 - May 2026',
        responsibilities: [
          'Supported 200+ internal Society members through volunteer coordination, event planning, and conflict resolution.',
          'Promoted from Coordinator to Co-Chair to co-lead a team of 8, delegating tasks and managing team dynamics.',
        ],
      },
      {
        role: 'Hackathon Engagement Coordinator',
        dates: 'Jun 2025 - Feb 2026',
        responsibilities: [
          "Budgeted, marketed, and planned pre-hack and during-hack workshops for the Society's first ever hackathon.",
          'Collaborated with other subteams & clubs to ensure proper communication and teamwork leading up to the event.',
          'Outreached to over 50 UBC clubs & companies to secure collaborative workshops and boothing.',
        ],
      },
      {
        role: 'First Year Committee Coordinator',
        dates: 'Sep 2024 - Jun 2026',
        responsibilities: [
          'Collaborated with over 20 other students to budget, promote (over 18.8k views on Instagram), and direct sold out events for UBC Science students.',
        ],
      },
    ],
  },
  {
    id: 'bytecamp',
    logo: byteCamp,
    badge: true,
    title: 'Byte Camp',
    role: 'Summer Camp Instructor',
    dates: 'Jun 2025 - Aug 2025',
    summary: 'Taught programming and creative tech to kids at Byte Camp Education Society in Vancouver, BC.',
    responsibilities: [
      'Taught foundational programming, AI, 3D game development, and 3D animation skills to up to 20 campers aged 8-14 through hands-on projects.',
      'Worked with at least one other instructor, keeping consistent communication with managers, parents, and other team members throughout the day.',
    ],
  },
  {
    id: 'bactive',
    logo: bactive,
    title: 'B-Active Badminton Club',
    role: 'Coach',
    dates: 'Jul 2022 - Jul 2024',
    summary: 'Coached youth and teen badminton players in Edmonton, AB.',
    responsibilities: [
      'Enhanced skills of up to 30 players aged 7-19 per session by leading targeted practice drills and sparring lessons, personally training athletes to national competition level.',
      'Collaborated with up to 5 other coaches and head coaches to improve student performance.',
      'Ensured student and parent satisfaction through regular check-ins and communication with students, parents, and head coaches.',
    ],
  },
].map((c) => ({
  role: 'TODO: your role',
  dates: 'TODO: dates',
  summary: 'TODO: one-sentence summary.',
  responsibilities: ['TODO: what you did', 'TODO: what you did'],
  ...c,
}))

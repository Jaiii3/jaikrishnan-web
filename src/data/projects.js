// Project images: drop a file into src/assets/projects/, import it here and set it as `image`.
// Example:
//   import attendanceShot from '../assets/projects/attendance.png'
//   ...then on the project: image: attendanceShot
// Until an image is set, the card shows a clean placeholder with the project's icon.

export const projects = [
  {
    id: 'attendance-app',
    featured: true,
    icon: 'ScanFace',
    category: 'Mobile app',
    title: 'Office Attendance Management App',
    short: 'Attendance app',
    description:
      'A mobile employee attendance app with face verification at check-in and check-out, plus GPS-based location validation.',
    stack: ['React Native', 'Node.js', 'Express'],
    image: null,
    imageAlt: 'Attendance app check-in screen',
    links: [],
  },
  {
    id: 'medicine-recommender',
    icon: 'Pill',
    category: 'Machine learning',
    title: 'Personalized Medicine Recommending System',
    short: 'Medicine recommender',
    description:
      'An ML system that recommends treatments from patient history, with a web interface for real-time recommendations. Co-authored a related paper, published in IJSART, Vol. 11, Issue 4.',
    stack: ['Python', 'Flask', 'Machine learning'],
    image: null,
    imageAlt: 'Medicine Recommending System symptom form',
    links: [{ label: 'Open live site', href: 'https://healnova.onrender.com' }],
  },
  {
    id: 'portfolio-website',
    icon: 'Globe',
    category: 'Web',
    title: 'Portfolio Website',
    short: 'Portfolio website',
    description:
      'This site — a responsive portfolio with scroll-driven motion, built as a single React app with a Node.js contact API.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    image: null,
    imageAlt: 'Portfolio website home section',
    links: [],
  },
]

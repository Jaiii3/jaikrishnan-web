// `brand` picks a logo from src/data/brandIcons.js; `icon` is a lucide fallback for skills without a logo.
// The order is the order of the row on the page: the main skills (React Native, TypeScript, Python, SQL) sit in the middle.
export const skills = [
  { id: 'html-css', name: 'HTML & CSS', brand: 'html5', blurb: 'Semantic, responsive web layouts' },
  { id: 'javascript', name: 'JavaScript', brand: 'javascript', blurb: 'Interactive, dynamic web applications' },
  { id: 'nextjs', name: 'Next.js', brand: 'nextjs', blurb: 'Fast, SEO-friendly React applications' },
  { id: 'react-native', name: 'React Native', brand: 'expo', blurb: 'Cross-platform mobile apps with Expo' },
  { id: 'typescript', name: 'TypeScript', brand: 'typescript', blurb: 'Type-safe, maintainable component code' },
  { id: 'python', name: 'Python', brand: 'python', blurb: 'Data processing, automation and ML' },
  { id: 'sql', name: 'SQL', icon: 'Database', blurb: 'Database design, queries and management' },
  { id: 'react', name: 'React', brand: 'react', blurb: 'Building responsive, modern web interfaces' },
  { id: 'node', name: 'Node.js', brand: 'node', blurb: 'Server-side JavaScript and APIs' },
  { id: 'django', name: 'Django', brand: 'django', blurb: 'Robust, scalable web applications' },
  { id: 'postgresql', name: 'PostgreSQL', brand: 'postgresql', blurb: 'Relational data, queries and performance' },
]

export const tools = [
  'Tailwind CSS',
  'Git',
  'Docker',
  'Firebase',
  'Expo',
  'REST APIs',
  'Machine Learning',
  'Deep Learning',
  'Power BI',
]

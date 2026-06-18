// Project data used by Projects.jsx for list rendering and filtering.
const projects = [
  {
    id: 1,
    title: 'Interactive Counter App',
    category: 'useState',
    level: 'Beginner',
    icon: '🔢',
    description:
      'A counter application that increases, decreases, and resets a number using React state.',
    concepts: ['useState', 'onClick', 'Event Handling'],
    features: ['Increase button', 'Decrease button', 'Reset counter', 'Instant UI update']
  },
  {
    id: 2,
    title: 'Live Digital Clock',
    category: 'useEffect',
    level: 'Intermediate',
    icon: '⏰',
    description:
      'A real-time digital clock that updates every second using useEffect and setInterval.',
    concepts: ['useEffect', 'setInterval', 'Cleanup Function'],
    features: ['Live time', 'Auto update', 'Effect cleanup', 'Dynamic display']
  },
  {
    id: 3,
    title: 'Feedback Storage System',
    category: 'localStorage',
    level: 'Intermediate',
    icon: '💬',
    description:
      'A contact feedback form that saves messages in browser localStorage and displays them later.',
    concepts: ['useState', 'useEffect', 'localStorage', 'Forms'],
    features: ['Save feedback', 'Delete one item', 'Delete all items', 'Browser storage']
  },
  {
    id: 4,
    title: 'React Router Portfolio',
    category: 'Router',
    level: 'Advanced',
    icon: '🧭',
    description:
      'A multi-page portfolio website using React Router, Routes, Route, Link, and NavLink.',
    concepts: ['React Router', 'Routes', 'NavLink', 'Single Page App'],
    features: ['Navbar menu', 'Active links', 'Multiple pages', 'No page reload']
  },
  {
    id: 5,
    title: 'Theme Color Customizer',
    category: 'useState',
    level: 'Intermediate',
    icon: '🎨',
    description:
      'A color theme feature where users select a color and the design updates dynamically.',
    concepts: ['useState', 'Dynamic Styling', 'localStorage'],
    features: ['Color buttons', 'Live design change', 'Saved theme', 'Responsive UI']
  },
  {
    id: 6,
    title: 'Component Card Gallery',
    category: 'Components',
    level: 'Beginner',
    icon: '🧩',
    description:
      'A reusable FeatureCard component used to display topics, projects, and learning concepts.',
    concepts: ['Components', 'Props', 'Reusable UI'],
    features: ['Reusable card', 'Props data', 'Clean code', 'Organized files']
  },
  {
    id: 7,
    title: 'List Rendering Demo',
    category: 'map()',
    level: 'Intermediate',
    icon: '🔁',
    description:
      'A dynamic page that creates multiple cards from an array using the JavaScript map() function.',
    concepts: ['Array', 'map()', 'key', 'Dynamic Rendering'],
    features: ['Array data', 'Generated cards', 'Less repeated code', 'Easy maintenance']
  },
  {
    id: 8,
    title: 'GitHub Pages Deployment',
    category: 'Deployment',
    level: 'Advanced',
    icon: '🚀',
    description:
      'The final React project is prepared for GitHub upload and deployment using GitHub Pages.',
    concepts: ['GitHub', 'GitHub Pages', 'Vite Build'],
    features: ['Repository upload', 'Live website link', 'Build command', 'Final submission']
  }
];

export default projects;

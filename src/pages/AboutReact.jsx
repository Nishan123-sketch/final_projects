import FeatureCard from '../components/FeatureCard.jsx';

function AboutReact() {
  // React concepts displayed as reusable cards.
  const reactConcepts = [
    {
      icon: '⚛️',
      title: 'React Library',
      description:
        'React is a JavaScript library used to build fast, reusable, and interactive user interfaces.'
    },
    {
      icon: '🧠',
      title: 'Virtual DOM',
      description:
        'React updates only the changed part of the page, which helps improve performance.'
    },
    {
      icon: '🧾',
      title: 'JSX',
      description:
        'JSX allows us to write HTML-like code inside JavaScript, making UI design easier.'
    },
    {
      icon: '🧩',
      title: 'Components',
      description:
        'Components divide the interface into small reusable parts such as Navbar and FeatureCard.'
    },
    {
      icon: '🎯',
      title: 'Props',
      description:
        'Props pass data from a parent component to a child component.'
    },
    {
      icon: '🪝',
      title: 'Hooks',
      description:
        'Hooks like useState and useEffect add state and side effects to functional components.'
    },
    {
      icon: '🧭',
      title: 'React Router',
      description:
        'React Router creates multiple pages without reloading the website.'
    },
    {
      icon: '💾',
      title: 'localStorage',
      description:
        'localStorage saves browser data such as theme, name, and feedback after refresh.'
    }
  ];

  // Advantages are shown with list rendering.
  const advantages = [
    'Reusable component-based structure',
    'Fast updates using Virtual DOM',
    'Easy to build single page applications',
    'Clean page navigation with React Router',
    'Strong support for hooks and state management',
    'Popular library for modern web development'
  ];

  return (
    <section className="about-page">
      <div className="about-hero">
        <div>
          <p className="about-badge">React Learning Summary</p>
          <h1>About React</h1>
          <p>
            React is a powerful JavaScript library for building modern user
            interfaces. In this semester, we learned how React helps developers
            create fast, organized, reusable, and interactive websites.
          </p>
        </div>

        <div className="about-hero-card">
          <h2>Course Concepts</h2>
          <p>✅ JSX</p>
          <p>✅ Components</p>
          <p>✅ Props</p>
          <p>✅ useState</p>
          <p>✅ useEffect</p>
          <p>✅ React Router</p>
          <p>✅ localStorage</p>
        </div>
      </div>

      <div className="about-explain-section">
        <div className="about-text-card">
          <h2>What is React?</h2>
          <p>
            React is used to create single page applications where content can
            change without refreshing the whole browser page. It allows us to
            break the website into components and reuse those components in
            different pages.
          </p>
        </div>

        <div className="about-text-card">
          <h2>Why React is Useful?</h2>
          <p>
            React makes development easier because the same component can be used
            again and again. It also updates the user interface quickly using the
            Virtual DOM. This makes React suitable for dashboards, portfolios,
            forms, e-commerce websites, and many modern applications.
          </p>
        </div>
      </div>

      <div className="section-heading">
        <p>Important Topics</p>
        <h2>React Concepts Demonstrated in This Project</h2>
      </div>

      <div className="grid">
        {/* Show React concept cards using map(). */}
        {reactConcepts.map((concept, index) => (
          <FeatureCard
            key={index}
            icon={concept.icon}
            title={concept.title}
            description={concept.description}
          />
        ))}
      </div>

      <div className="react-flow-section">
        <div>
          <p className="small-title">React Application Flow</p>
          <h2>How This Website Works</h2>
          <p>
            The user clicks a menu link in the Navbar. React Router loads the
            correct page component. Each page uses reusable components, CSS, and
            React hooks to display interactive content.
          </p>
        </div>

        <div className="flow-boxes">
          <span>Navbar</span>
          <span>Route</span>
          <span>Page</span>
          <span>Component</span>
          <span>State</span>
        </div>
      </div>

      <div className="advantages-section">
        <div>
          <p className="small-title">Advantages</p>
          <h2>Why Developers Use React</h2>
        </div>

        <div className="advantage-list">
          {/* Show React advantages dynamically. */}
          {advantages.map((item, index) => (
            <p key={index}>✅ {item}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutReact;

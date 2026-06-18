import FeatureCard from '../components/FeatureCard.jsx';

function ComponentsPage() {
  // Data for reusable FeatureCard components.
  const componentTopics = [
    {
      icon: '📌',
      title: 'Navbar Component',
      description:
        'The Navbar component is reusable and provides navigation links to all pages using React Router.'
    },
    {
      icon: '🧱',
      title: 'FeatureCard Component',
      description:
        'FeatureCard is a reusable component that displays information using props.'
    },
    {
      icon: '📄',
      title: 'Page Components',
      description:
        'Each page such as Home, Hooks, Projects, and Contact is stored in separate files.'
    },
    {
      icon: '🎯',
      title: 'Props',
      description:
        'Props allow data to be passed from parent components to child components.'
    },
    {
      icon: '🔁',
      title: 'List Rendering',
      description:
        'The map() function is used to generate multiple FeatureCard components dynamically.'
    },
    {
      icon: '⚡',
      title: 'Dynamic UI',
      description:
        'React updates only necessary parts of the page without reloading the entire website.'
    }
  ];

  return (
    <section className="page">
      <div className="component-hero">
        <div>
          <p className="component-badge">
            React Components & List Rendering
          </p>

          <h1>Components Page</h1>

          <p className="component-description">
            Components are one of the most important concepts in React.
            They help organize code into reusable and maintainable pieces.
            This page also demonstrates list rendering using the JavaScript
            map() function to generate multiple cards dynamically.
          </p>
        </div>

        <div className="component-summary">
          <h2>Concepts Covered</h2>

          <p>✅ Components</p>
          <p>✅ Props</p>
          <p>✅ Reusability</p>
          <p>✅ List Rendering</p>
          <p>✅ map() Function</p>
          <p>✅ Dynamic UI</p>
        </div>
      </div>

      <div className="component-info">
        <h2>What is a Component?</h2>

        <p>
          A component is a reusable piece of user interface.
          Instead of writing the same code repeatedly,
          React allows developers to create components
          and reuse them throughout the application.
        </p>

        <h2>What is List Rendering?</h2>

        <p>
          List rendering means displaying multiple elements
          from an array using the JavaScript map() function.
          In this page, the FeatureCard component is rendered
          dynamically from an array of objects.
        </p>
      </div>

      <div className="grid">
        {/* Render component cards using map(). */}
        {componentTopics.map((item, index) => (
          <FeatureCard
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>

      <div className="component-example">
        <h2>Example of List Rendering</h2>

        <pre>
{`const topics = [
  { title: "Props" },
  { title: "Components" }
];

{
  topics.map((item, index) => (
    <FeatureCard
      key={index}
      title={item.title}
    />
  ))
}`}
        </pre>

        <p>
          The code above demonstrates how React uses the map()
          function to create multiple components from an array.
        </p>
      </div>
    </section>
  );
}

export default ComponentsPage;
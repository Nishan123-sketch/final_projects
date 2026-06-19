import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard.jsx';
import reactBanner from '../assets/react-banner.png';
import reactBasicsImg from '../assets/topic-react.png';
import componentsImg from '../assets/topic-components.png';
import hooksImg from '../assets/topic-hooks.png';
import listImg from '../assets/topic-list.png';
import routerImg from '../assets/topic-router.png';
import storageImg from '../assets/topic-storage.png';
import clickImg from '../assets/topic-click.png';
import cssImg from '../assets/topic-css.png';
import githubImg from '../assets/topic-github.png';

function Home() {
const [darkMode, setDarkMode] = useState(
  localStorage.getItem("theme") === "dark"
);

useEffect(() => {
  document.body.className = darkMode ? "dark" : "";
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);



  // State values used for interactive homepage features.
  const [likes, setLikes] = useState(0);
  const [studentName, setStudentName] = useState('');
  const [themeColor, setThemeColor] = useState('#2563eb');
  const [showDetails, setShowDetails] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Load saved data from localStorage when the Home page opens.
  useEffect(() => {
    const savedName = localStorage.getItem('studentName');
    const savedLikes = localStorage.getItem('homeLikes');
    const savedColor = localStorage.getItem('themeColor');

    if (savedName) setStudentName(savedName);
    if (savedLikes) setLikes(Number(savedLikes));
    if (savedColor) setThemeColor(savedColor);
  }, []);

  // Save updated values so they remain after refreshing the browser.
  useEffect(() => {
    localStorage.setItem('studentName', studentName);
    localStorage.setItem('homeLikes', likes);
    localStorage.setItem('themeColor', themeColor);
  }, [studentName, likes, themeColor]);

  // Live clock example using useEffect with cleanup.
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Topics are rendered dynamically using map() below.
  const topics = [
    {
      image: reactBasicsImg,
      title: 'React Basics',
      route: '/about-react',
      description: 'JSX, Virtual DOM, StrictMode, and React project structure.'
    },
    {
      image: componentsImg,
      title: 'Components',
      route: '/components',
      description: 'Reusable UI blocks, props, component files, and clean structure.'
    },
    {
      image: hooksImg,
      title: 'React Hooks',
      route: '/hooks',
      description: 'useState, useEffect, input text, counter, and live clock.'
    },
    {
      image: listImg,
      title: 'List Rendering',
      route: '/components',
      description: 'Using map() to display cards, menus, and project lists.'
    },
    {
      image: routerImg,
      title: 'React Router',
      route: '/about-react',
      description: 'Routes, Route, Link, NavLink, and page navigation.'
    },
    {
      image: storageImg,
      title: 'localStorage',
      route: '/contact',
      description: 'Saving user input and theme data inside the browser.'
    },
    {
      image: clickImg,
      title: 'Button onClick',
      route: '/hooks',
      description: 'Handling click events such as like count and reset button.'
    },
    {
      image: cssImg,
      title: 'CSS Styling',
      route: '/projects',
      description: 'Modern cards, responsive layout, hover effects, and colors.'
    },
    {
      image: githubImg,
      title: 'GitHub Deploy',
      route: '/projects',
      description: 'Push project to GitHub and deploy using GitHub Pages.'
    }
  ];

  // Features that match the assignment requirements.
  const features = [
    'React Router navigation',
    'Separate component files',
    'useState counter and input',
    'useEffect live clock',
    'localStorage save system',
    'Theme color changer',
    'List rendering using map()',
    'Responsive CSS design',
    'GitHub Pages deployment'
  ];

  // Theme color options for dynamic styling practice.
  const colors = [
    { name: 'Blue', code: '#2563eb' },
    { name: 'Green', code: '#16a34a' },
    { name: 'Red', code: '#dc2626' },
    { name: 'Purple', code: '#9333ea' },
    { name: 'Orange', code: '#ea580c' },
    { name: 'Pink', code: '#db2777' }
  ];

  return (
    <section className="home-page">
      <div
        className="main-hero"
        style={{
          background: `linear-gradient(135deg, ${themeColor}, #020617)`
        }}
      >
        <div className="hero-left">
          <p className="badge" >Final Project Assignment 2026</p>

          <h1>
            My React Learning Portfolio Website
          </h1>

          <p className="hero-description">
            This portfolio website demonstrates the major React concepts learned
            during the semester. It includes multiple pages, routing, components,
            hooks, localStorage, events, list rendering, CSS styling, and GitHub
            Pages deployment.
          </p>

          <div className="home-banner-card">
            <img src={reactBanner} alt="React learning portfolio banner" />
          </div>

         <div className="hero-buttons">
  <Link to="/projects" className="primary-btn">
    View Projects
  </Link>

  <Link to="/contact" className="secondary-btn">
    Send Feedback
  </Link>

  <button
    type="button"
    className="theme-btn"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>
        </div>

        <div className="hero-right">
          <h2>Project Status</h2>
          <p>✅ React Router Used</p>
          <p>✅ 5+ Menu Pages</p>
          <p>✅ Components Separated</p>
          <p>✅ useState Used</p>
          <p>✅ useEffect Used</p>
          <p>✅ localStorage Used</p>
          <p>✅ CSS Styling Applied</p>

          <div className="team-box">
            <h3>Developed By</h3>
            <p>👨‍💻 Ravin</p>
            <p>👨‍💻 Nishan</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-box">
          <h2>5+</h2>
          <p>Menu Pages</p>
        </div>

        <div className="stat-box">
          <h2>9+</h2>
          <p>React Topics</p>
        </div>

        <div className="stat-box">
          <h2>{likes}</h2>
          <p>Project Likes</p>
        </div>

        <div className="stat-box">
          <h2>{currentTime}</h2>
          <p>Live Time</p>
        </div>
      </div>

      <div className="demo-section">
        <div className="demo-info">
          <p className="small-title">Interactive React Demo</p>
          <h2 style={{ color: themeColor }}>
            useState + useEffect + localStorage
          </h2>

          <p>
            This section proves that the project is not only static. It uses
            React state, effect hook, browser storage, input handling, button
            click event, and dynamic styling.
          </p>

          <button
            className="detail-btn"
            style={{ backgroundColor: themeColor }}
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide Explanation' : 'Show Explanation'}
          </button>

          {showDetails && (
            <div className="explanation-box">
              <p>
                <strong>useState:</strong> stores likes, name, and theme color.
              </p>
              <p>
                <strong>useEffect:</strong> loads saved data and updates live time.
              </p>
              <p>
                <strong>localStorage:</strong> saves data even after page refresh.
              </p>
            </div>
          )}
        </div>

        <div className="demo-card">
          <label>Type Your Name</label>
          <input
            type="text"
            placeholder="Enter your name..."
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <h3>
            Welcome, <span style={{ color: themeColor }}>{studentName || 'Student'}</span>
          </h3>

          <div className="like-buttons">
            <button
              style={{ backgroundColor: themeColor }}
              onClick={() => setLikes(likes + 1)}
            >
              ❤️ Like Project ({likes})
            </button>

            <button onClick={() => setLikes(0)}>
              Reset
            </button>
          </div>

          <h3>Choose Theme Color</h3>

          <div className="color-area">
            {colors.map((item) => (
              <button
                key={item.name}
                onClick={() => setThemeColor(item.code)}
                style={{
                  backgroundColor: item.code,
                  border: themeColor === item.code ? '4px solid #111827' : '4px solid transparent'
                }}
              >
                {item.name}
              </button>
            ))}
          </div>

          <p className="current-theme">
            Current Theme: <strong style={{ color: themeColor }}>{themeColor}</strong>
          </p>
        </div>
      </div>

      <div className="section-heading">
        <p>Course Learning Topics</p>
        <h2>React Concepts Covered in This Website</h2>
      </div>

      <div className="topic-grid">
        {/* Display cards dynamically using the map() function. */}
        {topics.map((topic, index) => (
          <Link to={topic.route} className="topic-link" key={index}>
            <FeatureCard
              image={topic.image}
              title={topic.title}
              description={topic.description}
            />
          </Link>
        ))}
      </div>

      <div className="features-section">
        <div>
          <p className="small-title">Why This Project Is Strong</p>
          <h2>Features Added for Better Marks</h2>
          <p>
            This project is designed to clearly match the assignment requirements.
            It also includes extra interactive features to make the website more
            creative, original, and easy to explain during presentation.
          </p>
        </div>

        <div className="feature-list">
          {/* Display assignment features dynamically. */}
          {features.map((feature, index) => (
            <p key={index}>✅ {feature}</p>
          ))}
        </div>
      </div>

      <div className="learning-section">
        <h2 style={{ color: themeColor }}>What We Learned</h2>

        <div className="learning-grid">
          <div>
            <h3>React Structure</h3>
            <p>
              We learned how to organize a React project using separate pages,
              reusable components, and CSS files.
            </p>
          </div>

          <div>
            <h3>Routing</h3>
            <p>
              We learned how to move between pages using React Router without
              refreshing the browser.
            </p>
          </div>

          <div>
            <h3>Hooks</h3>
            <p>
              We learned how useState and useEffect make websites interactive
              and dynamic.
            </p>
          </div>

          <div>
            <h3>Storage</h3>
            <p>
              We learned how localStorage saves data inside the browser even
              after refreshing the page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
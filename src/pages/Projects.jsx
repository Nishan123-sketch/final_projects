import { useState } from 'react';
import projects from '../data/projects.js';

function Projects() {
  // State for search box and category filter.
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Create category list from project data.
  const categories = ['All', ...new Set(projects.map((project) => project.category))];

  // Filter projects based on search text and selected category.
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.category.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="projects-page">
      <div className="projects-hero">
        <div>
          <p className="projects-badge">Semester Practice Collection</p>
          <h1>Mini Projects</h1>
          <p>
            This page presents the React mini projects and concepts practiced
            during the semester. It uses useState for searching, category
            filtering, list rendering, and dynamic project cards.
          </p>
        </div>

        <div className="projects-summary-card">
          <h2>{projects.length}</h2>
          <p>Total Projects</p>
          <span>{filteredProjects.length} currently showing</span>
        </div>
      </div>

      <div className="project-controls">
        <div>
          <label>Search Projects</label>
          <input
            className="search"
            type="text"
            placeholder="Search by title, category, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <label>Filter by Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {/* Render category options dynamically. */}
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="project-result-bar">
        <p>
          Showing <strong>{filteredProjects.length}</strong> of{' '}
          <strong>{projects.length}</strong> projects
        </p>
        <button
          onClick={() => {
            setSearch('');
            setSelectedCategory('All');
          }}
        >
          Reset Filter
        </button>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="no-projects-box">
          <h2>No project found</h2>
          <p>Try another keyword or reset the filter.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {/* Display filtered project cards using map(). */}
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-card-top">
                <div className="project-icon">{project.icon}</div>
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-level">
                <strong>Difficulty:</strong> {project.level}
              </div>

              <div className="project-tags">
                {/* Display technologies/concepts for each project. */}
                {project.concepts.map((concept, index) => (
                  <span key={index}>{concept}</span>
                ))}
              </div>

              <div className="project-features">
                <h4>Main Features</h4>
                {/* Display main features for each project. */}
                {project.features.map((feature, index) => (
                  <p key={index}>✅ {feature}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="deployment-section">
        <div>
          <p className="small-title">Submission Ready</p>
          <h2>GitHub and Deployment Plan</h2>
          <p>
            After completing the project, the source code should be uploaded to
            GitHub. Then the project should be deployed using GitHub Pages and
            both links should be included in the final report.
          </p>
        </div>

        <div className="deployment-steps">
          <p>1. Create GitHub Repository</p>
          <p>2. Push React Project Code</p>
          <p>3. Build the Vite Project</p>
          <p>4. Deploy with GitHub Pages</p>
          <p>5. Submit Repository URL and Live Website URL</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;

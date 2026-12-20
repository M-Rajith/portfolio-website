import { Link } from "react-router-dom";
import { config } from "../config";
import "./MyWorks.css";

const MyWorks = () => (
  <div className="myworks-page">
    <div className="myworks-header">
      <Link to="/" className="back-button" data-cursor="disable">← Back to Home</Link>
      <h1>All <span>Works</span></h1>
      <p>Software projects, experiments and open-source work</p>
    </div>

    <div className="myworks-grid">
      {config.projects.map((project) => (
        <article className="myworks-card" key={project.id}>
          <div className="myworks-card-image">
            {project.image ? (
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
            ) : (
              <div className="myworks-card-placeholder"><span>{project.category}</span><strong>{project.title}</strong></div>
            )}
          </div>
          <div className="myworks-card-info">
            <h3>{project.title}</h3>
            <p className="myworks-card-category">{project.category}</p>
            <p className="myworks-card-description">{project.description}</p>
            <p className="myworks-card-tech">{project.technologies}</p>
            <div className="myworks-card-links">
              {project.link.startsWith("/") ? (
                <Link to={project.link} data-cursor="disable">View project ↗</Link>
              ) : (
                <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="disable">View code ↗</a>
              )}
              {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" data-cursor="disable">Live demo ↗</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default MyWorks;

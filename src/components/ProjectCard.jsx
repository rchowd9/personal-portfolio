import React from "react";
import { FaArrowUpRightFromSquare, FaCodeBranch } from "react-icons/fa6";

export default function ProjectCard({
  title,
  description,
  tech = [],
  liveUrl,
  repoUrl,
  link,
  featured = false,
  index,
}) {
  const projectLink = liveUrl || link;

  return (
    <article className={`project-card ${featured ? "project-card--featured" : ""}`}>
      <div className="project-card__topline" aria-hidden="true">
        <span>{String(index).padStart(2, "0")}</span>
        <span className="project-card__line" />
      </div>
      <div className="project-card__content">
        {featured ? <span className="project-card__eyebrow">Featured project</span> : null}
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tags">
          {tech.map((item) => (
            <span key={item} className="project-tag">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="project-links">
        {repoUrl ? (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link project-link--secondary"
          >
            Repository
            <FaCodeBranch aria-hidden="true" />
          </a>
        ) : null}
        {projectLink ? (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link project-link--primary"
          >
            Live Demo
            <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

import React from "react";
import { FaBriefcase } from "react-icons/fa";

export default function Experience() {
  const experiences = [

    {
      company: "SupplyBistro",
      role: "Software Testing Intern",
      duration: "Oct 2026 - Present",
      location: "Hicksville, NY",
      achievements: [
        "Turn user stories and acceptance criteria into repeatable test cases; run functional, exploratory, and regression checks across live SaaS and B2B flows.",
        "Identify and document defects with reproduction steps, expected versus actual behavior, and supporting evidence; validate fixes with engineering and product teams.",
       "Participate in Agile/Scrum delivery and use GitHub, browser developer tools, and AI-assisted techniques to improve testing coverage and efficiency.",
      ],
    },

    {
      company: "USA Entertainment Ventures",
      role: "Full Stack Developer",
      duration: "Jun 2026 – Sep 2026",
      location: "Hicksville, NY",
      achievements: [
        "Developed features for a React Native and TypeScript mobile application focused on social engagement for college athletes and fans.",
        "Built a two-way Supabase and GoHighLevel CRM sync, automating lead workflows and saving 15+ hours of manual data entry per week.",
        "Collaborated with developers through Git, feature branches, pull requests, code reviews, and sprint-based development.",
      ],
    },

    {
      company: "Qualtrics",
      role: "Data Optimizer",
      duration: "Jul 2025 – Dec 2025",
      location: "New York City, NY",
      achievements: [
        "Automated mobile campaign data validation using Python, reducing repetitive manual review work.",
        "Developed audit tools that identified data inconsistencies and supported quality assurance for enterprise client campaigns.",
       "Managed and verified 100+ concurrent campaign tasks, ensuring accurate execution and timely delivery.",
      ],
    },
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="section-heading">
        <p className="section-kicker">Career Journey</p>
        <h2>Professional Experience</h2>
        <p className="section-description">
          Roles and projects that strengthened my technical foundation and problem‑solving approach.
        </p>
      </div>

      <div className="experience-grid">
        {experiences.map((exp) => (
          <div key={exp.company} className="experience-card">
            <div className="card-header">
              <span className="cat-icon"><FaBriefcase color="#38bdf8" /></span>
              <h3>{exp.company} — {exp.role}</h3>
            </div>
            <p className="experience-meta">
              {exp.duration} | {exp.location}
            </p>
            <ul className="experience-list">
              {exp.achievements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

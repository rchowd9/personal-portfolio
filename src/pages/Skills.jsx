import React, { useEffect, useState } from "react";

// Simple Icons (Languages, Frameworks, Tools)
import {
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiCss,
  SiPhp,
  SiGo,
  SiReact,
  SiNodedotjs,
  SiSpringboot,
  SiExpress,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiGooglecloud,
  SiGit,
  SiDocker,
  SiEclipseide,
  SiIntellijidea,
  SiPycharm,
  SiXampp,
  SiRailway,
  SiVercel,
  SiRedis,
  SiSublimetext,
  SiBootstrap,
  SiNextdotjs,
  SiJupyter,
  SiAnaconda,
  SiGithubactions,
  SiOpenjdk,
  SiVuedotjs,
  SiVite,
  SiStreamlit,
  SiTensorflow,
  SiFlask,
  SiDjango,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiFastapi,
  SiPlotly,

} from "react-icons/si";

// VS Code Icons (dedicated VS Code icon set)
import { VscVscode } from "react-icons/vsc";

// Font Awesome Icons
import {
  FaCertificate,
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaAws,
  FaJava,
  FaCloud,
  FaMicrosoft,
  FaLaptopCode,
  FaHashtag,
  FaTable,
  FaPython,
  FaChartBar,
  FaNetworkWired,
  FaPaintBrush,
} from "react-icons/fa";

const skillCategories = [
  {
    category: "Languages",
    icon: <FaCode />,
    skills: [
      { name: "JavaScript", icon: <SiJavascript color="#f7df1e" /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178c6" /> },
      { name: "C#", icon: <FaHashtag color="#512bd4" /> },
      { name: "Java", icon: <FaJava color="#007396" /> },
      { name: "C++", icon: <SiCplusplus color="#00599c" /> },
      { name: "Python", icon: <SiPython color="#3776ab" /> },
      { name: "HTML", icon: <SiHtml5 color="#e34f26" /> },
      { name: "CSS", icon: <SiCss color="#2965f1" /> },
      { name: "PHP", icon: <SiPhp color="#777bb4" /> },
      { name: "Go", icon: <SiGo color="#00add8" /> },
    ],
  },

  {
    category: "Python Libraries & Frameworks",
    icon: <FaPython />,
    skills: [
      { name: "Scikit-learn", icon: <SiScikitlearn color="#F7931E" /> },
      { name: "Pandas", icon: <SiPandas color="#150458" /> },
      { name: "Seaborn", icon: <FaChartBar color="#4c72b0" /> },
      { name: "NumPy", icon: <SiNumpy color="#013243" /> },
      { name: "Scapy", icon: <FaNetworkWired color="#0ea5e9" /> },
      { name: "FastAPI", icon: <SiFastapi color="#009688" /> },
      { name: "Matplotlib", icon: <FaChartBar color="#11557c" /> },
    ],
  },
  {
    category: "Frameworks & Libraries",
    icon: <FaServer />,
    skills: [
      { name: "React", icon: <SiReact color="#61dafb" /> },
      { name: "Vue.js", icon: <SiVuedotjs color="#42b883" /> },
      { name: "Django", icon: <SiDjango color="#092E20" /> },
      { name: "Next.js", icon: <SiNextdotjs color="currentColor" /> },
      { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
      { name: "Spring Boot", icon: <SiSpringboot color="#6db33f" /> },
      { name: "Express.js", icon: <SiExpress color="#e5e7eb" /> },
      { name: "FXML / JavaFX", icon: <FaCode color="#e76f51" /> },
      { name: "Bootstrap", icon: <SiBootstrap color="#712cf9" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#06b6d4" /> },
      { name: "TensorFlow", icon: <SiTensorflow color="#FF6F00" /> },
      { name: "Flask", icon: <SiFlask color="currentColor" /> },
      { name: "Processing", icon: <FaPaintBrush color="#006699" /> },

    ],
  },
  {
    category: "Databases & Cloud",
    icon: <FaDatabase />,
    skills: [
      { name: "Redis", icon: <SiRedis color="#dc382d" /> },
      { name: "MySQL", icon: <SiMysql color="#4479a1" /> },
      { name: "MongoDB", icon: <SiMongodb color="#47a248" /> },
      { name: "Supabase", icon: <SiSupabase color="#3ecf8e" /> },
      { name: "AWS", icon: <FaAws color="#ff9900" /> },
      { name: "Google Cloud", icon: <SiGooglecloud color="#4285f4" /> },
      { name: "Microsoft Azure", icon: <FaMicrosoft color="#0089d6" /> }
    ],
  },
  {
    category: "Developer Tools",
    icon: <FaTools />,
    skills: [
      { name: "Git", icon: <SiGit color="#f05032" /> },
      { name: "Docker", icon: <SiDocker color="#2496ed" /> },
      { name: "SchemaSpy", icon: <FaTable color="#3b82f6" /> },
      { name: "Vite", icon: <SiVite color="#646cff" /> },
      { name: "Anaconda", icon: <SiAnaconda color="#44A833" /> },
    ],
  },
  {
    category: "IDEs & Editors",
    icon: <FaLaptopCode />,
    skills: [
      { name: "VS Code", icon: <VscVscode color="#007acc" /> },
      { name: "Sublime Text", icon: <SiSublimetext color="#ff9800" /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea color="#fe315d" /> },
      { name: "PyCharm", icon: <SiPycharm color="#21d789" /> },
      { name: "Eclipse", icon: <SiEclipseide color="#2c2255" /> },
      { name: "Jupyter Notebook", icon: <SiJupyter color="#f37626" /> },
    ],
  },
  {
    category: "Servers & Deployment",
    icon: <FaCloud />,
    skills: [
      { name: "Streamlit", icon: <SiStreamlit color="#FF4B4B" /> },
      { name: "GitHub Actions", icon: <SiGithubactions color="#2088ff" /> },
      { name: "XAMPP", icon: <SiXampp color="#fb7a24" /> },
      { name: "Railway", icon: <SiRailway color="#0b0d0e" /> },
      { name: "Vercel", icon: <SiVercel color="#000000" /> },
    ],
  },
];

const certifications = [
  {
    name: "Google Cloud Fundamentals (Jul 2025)",
    url: "https://www.coursera.org/account/accomplishments/verify/AVUPNPLPA73M?utm_source=mobile&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course",
  },

  {
    name: "Intro to Technical Interview Prep (Apr 2026)",
    url: "https://drive.google.com/file/d/1Kg8zX5j002rJxANX4ST-ChiIlJPeMnn4/view",
  },

  { name: "Foundations of Creative Writing Microcredential (Jul 2026)" },

  {
    name: "Foundations of AI Engineering (Aug 2026)",
    url: "https://certificates.codepath.org/644676e6-a8ce-4875-bf3a-bc594690b237.pdf",
  },

  {
    name: "Applications of AI Engineering (Nov 2026)",
    url: "https://certificates.codepath.org/ec145dad-7a67-4a40-8b04-aaa5828238a4.pdf",
  },
];

export default function Skills() {
  const [currentDateTime, setCurrentDateTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = currentDateTime.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <section id="skills" className="skills-section">
      <div className="section-heading">
        <p className="section-kicker">Tech Stack</p>
        <h2>Technical Skills</h2>
        <p className="section-description">
          Technologies, tools, and platforms I work with to build full‑stack web applications.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skills-card">
            <div className="card-header">
              <span className="cat-icon">{cat.icon}</span>
              <h3>{cat.category}</h3>
            </div>

            <div className="badges-wrapper">
              {cat.skills.map((skill) => (
                <div key={skill.name} className="skill-badge">
                  <span className="skill-icon" aria-label={skill.name}>
                    {skill.icon}
                  </span>
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="certifications-card">
        <div className="card-header">
          <span className="cat-icon">
            <FaCertificate color="#f59e0b" />
          </span>
          <h3>Certifications</h3>
        </div>

        <ul className="cert-list">
          {certifications.map((cert) => (
            <li key={cert.name}>
              {cert.url ? (
                <a href={cert.url} target="_blank" rel="noopener noreferrer">
                  {cert.name}
                </a>
              ) : (
                cert.name
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="current-date-time" role="timer" aria-live="off">
        <span className="current-date">{formattedDate}</span>
        <span className="current-time">{formattedTime}</span>
      </div>
    </section>
  );
}
 
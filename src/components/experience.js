import React from "react"
import * as styles from "./experience.module.css"

const positions = [
  {
    company: "IDnow",
    role: "Product Engineer",
    period: "May 2026 - Present",
    location: "Berlin, Germany · On-site",
    link: "https://www.idnow.io/",
    description: [
      {
        text: "Driving end-to-end ownership of a greenfield identity verification platform, making architectural decisions across frontend, backend, and data layers to support 30K+ daily users.",
        highlight: "End-to-End Ownership",
      },
      {
        text: "Building production interfaces using TypeScript and React 19, integrating frontend with backend services via tRPC and REST, and reasoning about API boundaries between Core, Studio, and Player applications.",
        highlight: "React 19 & API Boundaries",
      },
      {
        text: "Architecting a full-stack system using NestJS and PostgreSQL, making data modeling and schema decisions that supported growth across 33+ core modules.",
        highlight: "Full-Stack Architecture",
      },
      {
        text: "Implementing comprehensive test coverage using Vitest and Cypress, considering failure modes and edge cases such as duplicate requests and partial failures across backend and validation logic.",
        highlight: "Testing & Edge Cases",
      },
      {
        text: "Developing daily engineering workflows incorporating AI-assisted development tools, applying judgment to evaluate and refine generated output rather than accepting it at face value.",
        highlight: "AI-Assisted Development",
      },
      {
        text: "Acting as a technical partner within a 20-person cross-functional team of engineers, designers, and product owners, reporting to the VP of Engineering and collaborating with marketing on platform experience.",
        highlight: "Technical Partnership",
      },
    ],
    tech: [
      "TypeScript",
      "React 19",
      "NestJS",
      "PostgreSQL",
      "tRPC",
      "REST",
      "Vitest",
      "Cypress",
    ],
  },
  {
    company: "Jobsties",
    role: "Main Software Engineer",
    period: "May 2024 - Present",
    location: "Berlin, Germany · Remote",
    link: "https://jobsties.com/",
    description: [
      {
        text: "Drove technical ownership of a production SaaS platform, making architectural decisions across frontend, backend, and data layers to support scalable growth and multi-tenant usage.",
        highlight: "Technical Ownership",
      },
      {
        text: "Built secure authentication and authorization flows using Supabase Auth, PostgreSQL, and Row-Level Security (RLS), ensuring user-level data isolation and compliance in a multi-tenant SaaS environment.",
        highlight: "Security & Auth",
      },
      {
        text: "Architected a relational PostgreSQL database schema (8+ core tables) supporting coach-mentee relationships, job applications, task workflows, and weekly recommendations.",
        highlight: "Database Architecture",
      },
      {
        text: "Implemented role-based access control (RBAC) using Supabase policies and application-level authorization, delivering distinct dashboards and permissions.",
        highlight: "RBAC",
      },
      {
        text: "Developed real-time data synchronization with Supabase subscriptions, enabling instant updates across dashboards and improving user engagement and operational efficiency.",
        highlight: "Real-time Sync",
      },
      {
        text: "Acted as a technical partner to product and business stakeholders, influencing roadmap decisions through feasibility analysis and system design considerations.",
        highlight: "Technical Partnership",
      },
    ],
    tech: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "Row-Level Security", "RBAC", "Multi-tenant SaaS"],
  },
  {
    company: "Industrial Analytics GmbH",
    role: "Software Engineer",
    period: "April 2023 - April 2024",
    location: "Berlin, Germany",
    link: "https://industrial-analytics.io/",
    description: [
      {
        text: "- Led frontend ownership of a greenfield internal platform, delivering a centralized documentation and tooling system used by 200+ internal users, built from scratch to production.",
        highlight: "Greenfield Platform",
      },
      {
        text: "- Designed and implemented a scalable UI architecture supporting 10+ internal workflows across engineering, HR, and operations, with a strong focus on usability, maintainability, and consistency.",
        highlight: "scalable UI architecture supporting 10+ internal workflows",
      },
      {
        text: "- Containerized 3+ services (frontend, backend, documentation) and established CI/CD pipelines, reducing manual deployment steps by 60% and improving release reliability.",
        highlight: "Containerization & CI/CD",
      },
      {
        text: "- Integrated single sign-on (SSO) using Google OAuth, enabling secure access across 5+ internal tools.",
        highlight: "Security & Auth",
      },
      {
        text: "- Implemented A/B testing and feature experimentation, validating UI changes and increasing feature adoption.",
        highlight: "A/B Testing",
      },
      {
        text: "- Refactored 68 legacy automation scripts (300+ LOC each) into a modern TypeScript codebase, improving maintainability and reducing operational errors by 40%.",
        highlight: "Refactoring Legacy Code",
      },
      {
        text: "- Established a centralized, CI/CD-integrated documentation system, ensuring 100% alignment between documentation and production releases.",
        highlight: "Documentation System",
      },
      {
        text: "- Collaborated with 8+ stakeholders (CTO, Engineering Managers, Product) to deliver 8+ features from requirements through production.",
        highlight: "Collaborated with 8+ stakeholders",
      },
    ],
    tech: [
      "JavaScript",
      "TypeScript",
      "Cypress",
      "Jest",
      "Git",
      "Azure",
      "AWS",
      "Bash",
      "Cloud Infrastructure",
    ],
  },
  {
    company: "Solaris",
    role: "Assistant Tech Management",
    period: "Apr 2022 - Sep 2022",
    location: "Berlin, Germany",
    link: "https://www.solarisgroup.com/en/",
    description: [
      {
        text: "- Created comprehensive reports and presentations for leadership meetings, managing on-call developer compensation tracking",
        highlight: "Leadership Support",
      },
      {
        text: "- Developed reusable frontend components and libraries to improve development efficiency",
        highlight: "Code Reusability",
      },
      {
        text: "- Maintained and tracked internal OKRs, ensuring proper prioritization and focus across tech initiatives",
        highlight: "OKR Management",
      },
      {
        text: "- Facilitated monthly progress reviews with CTO and tech leadership team",
        highlight: "Tech Leadership",
      },
      {
        text: "- Participated in tech initiatives and training sessions focused on backend services and banking APIs",
        highlight: "Banking APIs",
      },
    ],
    tech: ["React.js", "Excel", "Postman", "Banking APIs", "Confluence", "Git"],
  },
  {
    company: "theSeniorDev.com",
    role: "Junior Frontend Developer",
    period: "Jul 2021 - Mar 2022",
    location: "Berlin, Germany",
    link: "http://theseniordev.com/",
    description: [
      {
        text: "- Identified and improved billing process by implementing Stripe automated reports and Excel integration",
        highlight: "Process Optimization",
      },
      {
        text: "- Enhanced customer experience through integration of Payfunnels for streamlined payment processing",
        highlight: "Payment Integration",
      },
      {
        text: "- Implemented and analyzed A/B testing to optimize website features and user experience",
        highlight: "A/B Testing",
      },
      {
        text: "- Increased agency website click-through rate through web development and SEO best practices",
        highlight: "18% CTR Increase",
      },
    ],
    tech: [
      "JavaScript",
      "TypeScript",
      "React",
      "React Hooks",
      "Redux",
      "Styled Components",
      "Webpack",
      "Babel",
      "Git",
    ],
  },
]

const Experience = () => {
  return (
    <section className={styles.experienceSection}>
      <h2 className={styles.sectionTitle}>
        Professional Experience
      </h2>

      <div className={styles.positionsGrid}>
        {positions.map((position, index) => {
          const CardContent = (
            <div key={index} className={`${styles.positionCard} ${position.company === "Jobsties" ? styles.jobstiesCard : ""}`}>
              <div className={styles.cardHeader}>
                <div className={styles.headerLeft}>
                  <h3 className={styles.role}>{position.role}</h3>
                  <div className={styles.companyInfo}>
                    <span className={styles.company}>{position.company}</span>
                    <div className={styles.locationWrapper}>
                      <svg
                        className={styles.locationIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className={styles.location}>{position.location}</span>
                    </div>
                  </div>
                </div>
                <span className={styles.period}>{position.period}</span>
              </div>

              <ul className={styles.descriptionList}>
                {position.description.map((item, index) => (
                  <li key={index}>
                    <span className={styles.achievementHighlight}>
                      {item.highlight}
                    </span>
                    <p className={styles.achievementText}>{item.text}</p>
                  </li>
                ))}
              </ul>

              <div className={styles.techStack}>
                {position.tech.map((tech, index) => (
                  <span key={index} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );

          return position.link ? (
            <a
              key={index}
              href={position.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              {CardContent}
            </a>
          ) : (
            CardContent
          );
        })}
      </div>
    </section>
  )
}

export default Experience

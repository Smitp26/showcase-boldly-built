const jobs = [
  {
    company: "Binary Republik",
    role: "Software Developer",
    location: "Ahmedabad, India",
    period: "Aug 2024 – Present",
    contributions: [
      "Built enterprise apps and reusable SharePoint components with React, SPFx, and Microsoft Graph.",
      "Developed C# and .NET Web API services backed by SQL Server for candidate management, interview scheduling, and reporting.",
      "Automated recruitment workflows and Logic App deployments across development, QA, and production.",
      "Added resume analysis and email campaign features, and built a secure MCP server for AI-assisted recruitment workflows.",
      "Worked with teammates on testing, code reviews, deployments, and resolving production issues.",
    ],
  },
  {
    company: "Rishabh Software",
    role: "Trainee",
    location: "Vadodara, India",
    period: "Jan 2024 – Jun 2024",
    contributions: [
      "Gained hands-on experience with software development practices and enterprise application workflows.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="page-width section-layout">
        <h2 id="experience-title">Experience</h2>
        <div className="job-list">
          {jobs.map(({ company, role, location, period, contributions }) => (
            <article className="job" key={company}>
              <header>
                <div>
                  <h3>{role}</h3>
                  <p className="job-company">{company}</p>
                </div>
                <p className="job-meta">
                  <span>{period}</span>
                  <span>{location}</span>
                </p>
              </header>
              <ul>
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

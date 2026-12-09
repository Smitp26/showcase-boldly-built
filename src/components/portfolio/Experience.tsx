const jobs = [
  {
    company: "Binary Republik",
    role: "Software Developer",
    location: "Ahmedabad, India",
    period: "Aug 2024 – Present",
    contributions: [
      "Designed enterprise applications and integrations spanning recruitment, logistics quotations, and task management.",
      "Contributed to event-driven quotation workflows with human review and to task management workflows with secure access to attachments.",
      "Designed cloud workflow and deployment automation across development, QA, production, and client tenants.",
    ],
  },
  {
    company: "Rishabh Software",
    role: "Trainee",
    location: "Vadodara, India",
    period: "Jan 2024 – Jun 2024",
    contributions: [],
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
              {contributions.length > 0 && (
                <ul>
                  {contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

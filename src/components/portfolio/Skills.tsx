const groups = [
  {
    title: "Enterprise applications",
    items: ["Application design", "API and system integration", "Data integrity"],
  },
  {
    title: "Cloud architecture",
    items: ["Serverless systems", "Event-driven processing", "Workflow orchestration"],
  },
  {
    title: "Identity & access",
    items: ["Service identity", "Role-based access", "Secrets management"],
  },
  {
    title: "Delivery & operations",
    items: ["Release automation", "Environment consistency", "Client-tenant deployments"],
  },
  {
    title: "AI-assisted workflows",
    items: [
      "Human review",
      "Structured data extraction",
      "Authenticated access to enterprise data",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="page-width section-layout">
        <h2 id="skills-title">Architecture expertise</h2>
        <dl className="skill-list">
          {groups.map(({ title, items }) => (
            <div className="skill-row" key={title}>
              <dt>{title}</dt>
              <dd>{items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

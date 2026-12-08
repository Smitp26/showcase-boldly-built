const groups = [
  { title: "Languages", items: ["C#", "TypeScript", "JavaScript"] },
  {
    title: "Frameworks & libraries",
    items: ["React", "SharePoint Framework (SPFx)", ".NET Web API"],
  },
  { title: "Databases", items: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB"] },
  { title: "Microsoft 365", items: ["SharePoint Online", "Power Apps", "Power Automate"] },
  {
    title: "Cloud & DevOps",
    items: [
      "Microsoft Azure",
      "Azure App Service",
      "Azure Logic Apps",
      "Azure DevOps",
      "Microsoft Entra ID",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="page-width section-layout">
        <h2 id="skills-title">Skills</h2>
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

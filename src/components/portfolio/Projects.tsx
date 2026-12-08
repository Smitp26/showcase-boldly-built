import { Brain, GitMerge, Server, Workflow } from "lucide-react";

const projects = [
  {
    id: "recruitment-automation",
    icon: Workflow,
    title: "Recruitment Workflow Automation",
    description:
      "Automated manual recruitment workflows with Azure Logic Apps, cutting operational overhead by more than 70%.",
    tags: ["Azure Logic Apps", "Power Automate", "SharePoint"],
  },
  {
    id: "recruitment-platform",
    icon: Brain,
    title: "AI-Powered Recruitment Platform",
    description:
      "Added resume analysis and intelligent email campaigns to recruitment workflows to help recruiters review candidates and improve engagement.",
    tags: ["React", "C#", ".NET Web API", "AI/LLM", "SQL Server"],
  },
  {
    id: "deployment-pipelines",
    icon: GitMerge,
    title: "CI/CD Pipeline Engineering",
    description:
      "Automated Logic App deployments across development, QA, and production, eliminating manual ARM template edits and reducing deployment errors by 40%.",
    tags: ["Azure DevOps", "ARM Templates", "YAML Pipelines"],
  },
  {
    id: "mcp-server",
    icon: Server,
    title: "MCP Server for AI-Assisted Workflows",
    description:
      "Built a secure Model Context Protocol server that gives AI tools access to recruitment data through authenticated APIs.",
    tags: ["C#", ".NET Web API", "MCP", "Entra ID"],
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="section section-work"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <div className="page-width">
        <div className="section-heading">
          <h2 id="projects-title">Selected work</h2>
          <p>
            Production projects in recruitment, automation, and cloud integrations at Binary
            Republik.
          </p>
        </div>
        <div className="project-grid">
          {projects.map(({ id, icon: Icon, title, description, tags }) => (
            <article className="project-card" id={id} key={id} tabIndex={-1}>
              <span className="project-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tags" aria-label="Technologies">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

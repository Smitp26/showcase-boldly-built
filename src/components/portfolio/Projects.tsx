import { Brain, ClipboardList, GitMerge, Mail, Server, Workflow } from "lucide-react";

const projects = [
  {
    id: "journai",
    icon: Mail,
    title: "JournAI · Logistics Quote Agent",
    description:
      "An event-driven, serverless system designed for 50–60 multilingual logistics quote requests per day. It connects incoming email and quote records with AI-assisted drafting for human review.",
    tags: ["Event-driven processing", "Serverless", "Human review"],
  },
  {
    id: "bluestyle",
    icon: ClipboardList,
    title: "BlueStyle · Enterprise Task Management",
    description:
      "An enterprise task management system that connects task tracking and workflow automation with secure attachment handling and integrations with external systems.",
    tags: ["Workflow automation", "Secure document handling", "System integration"],
  },
  {
    id: "recruitment-automation",
    icon: Workflow,
    title: "Recruitment Workflow Automation",
    description:
      "Connected candidate management, interview scheduling, and reporting through automated workflows that streamlined recruitment operations by more than 70%.",
    tags: ["Workflow orchestration", "Business process automation"],
  },
  {
    id: "recruitment-platform",
    icon: Brain,
    title: "AI-Powered Recruitment Platform",
    description:
      "Integrated AI-assisted resume analysis and candidate outreach into recruitment workflows to support candidate review and engagement.",
    tags: ["AI integration", "Recruitment workflows"],
  },
  {
    id: "deployment-pipelines",
    icon: GitMerge,
    title: "Deployment Automation",
    description:
      "Standardized workflow releases across development, QA, and production. Automated deployments removed manual configuration steps and reduced deployment errors by 40%.",
    tags: ["Release automation", "Environment consistency"],
  },
  {
    id: "mcp-server",
    icon: Server,
    title: "Secure Data Access for AI Workflows",
    description:
      "Added a Model Context Protocol (MCP) integration that gives AI tools authenticated access to recruitment data.",
    tags: ["AI integration", "Authenticated data access"],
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
          <p>Architecture and outcomes from enterprise projects at Binary Republik.</p>
        </div>
        <div className="project-grid">
          {projects.map(({ id, icon: Icon, title, description, tags }) => (
            <article className="project-card" id={id} key={id} tabIndex={-1}>
              <span className="project-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tags" aria-label="Architecture concepts">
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

import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="page-width hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Full-stack developer</p>
        <h1 id="hero-title">
          Smit Parmar<span>.</span>
        </h1>
        <p className="hero-description">
          I build enterprise web applications, APIs, and workflow automations with React, .NET, and
          Azure.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="action action-primary">
            Explore my work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a href="#contact" className="action action-outline">
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="hero-location">
          <MapPin size={16} aria-hidden="true" /> Ahmedabad, India
        </p>
      </div>

      <a className="hero-feature" href="#recruitment-automation">
        <span className="feature-top">
          Recruitment automation
          <ArrowUpRight size={22} aria-hidden="true" />
        </span>
        <span className="feature-pattern" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="feature-result">
          <strong>70%+</strong>
          <span>reduction in operational overhead</span>
        </span>
        <span className="feature-company">Binary Republik · Azure Logic Apps</span>
      </a>
    </section>
  );
}

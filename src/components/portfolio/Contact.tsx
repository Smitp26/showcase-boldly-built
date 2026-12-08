import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "smit.parmar999@gmail.com",
    href: "mailto:smit.parmar999@gmail.com",
  },
  { icon: Phone, label: "Phone", value: "+91 90547 17141", href: "tel:+919054717141" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "View my profile",
    href: "https://www.linkedin.com/in/smit-parmar7",
  },
  { icon: Github, label: "GitHub", value: "View my code", href: "https://github.com/Smitp26" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="section section-contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className="page-width section-layout">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p className="contact-intro">
            I’m open to full-time roles, freelance projects, and collaborations.
          </p>
        </div>
        <ul className="contact-links">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <a href={href}>
                <Icon size={20} aria-hidden="true" />
                <span>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

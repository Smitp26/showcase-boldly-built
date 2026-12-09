const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Charotar University of Science and Technology, Gujarat, India",
    year: "May 2024",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Natubhai V. Patel College of Pure and Applied Sciences, Gujarat, India",
    year: "March 2022",
  },
];

const certifications = ["AWS Cloud Quest: Cloud Practitioner", "MongoDB Basics (M001)"];

export function About() {
  return (
    <section
      id="about"
      className="section section-work"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <div className="page-width section-layout">
        <div>
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            <p>
              I’m a full-stack developer based in Ahmedabad, Gujarat, with over two years of
              experience designing and building enterprise applications.
            </p>
            <p>
              I focus on how applications, data, and workflows fit together, with an emphasis on
              secure access, maintainability, and reliable deployments.
            </p>
          </div>
        </div>
        <div className="credentials">
          <div>
            <h3>Education</h3>
            <ul>
              {education.map(({ degree, school, year }) => (
                <li key={degree}>
                  <strong>{degree}</strong>
                  <span>
                    {school} · {year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul>
              {certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

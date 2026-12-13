import { Section } from "./PortfolioUI"

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <div className="copy">
          <p>I’m a software engineer with 2+ years of experience building Java and Spring Boot applications. At Angular Minds, I’ve worked on workflows that help insurance agents issue policies and on an internal analytics platform that connects to multiple data sources.</p>
          <p>I’m interested in full-stack roles where I can design APIs, work with relational data, and build the interfaces people use to get their work done. I work with business, QA, and engineering teams to translate requirements and trace defects to their root cause.</p>
        </div>
        <dl className="surface facts">
          <div><dt>Experience</dt><dd>2+ years</dd></div>
          <div><dt>Current role</dt><dd>Software Engineer at Angular Minds</dd></div>
          <div><dt>Focus</dt><dd>REST APIs, SQL, and full-stack workflows</dd></div>
        </dl>
      </div>
    </Section>
  )
}

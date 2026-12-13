import { Braces, Database, GitBranch, Layers, Monitor, Server } from "lucide-react"
import { Section, Tags } from "./PortfolioUI"

const categories = [
  { icon: Braces, title: "Languages", items: ["Java", "SQL", "JavaScript", "TypeScript"] },
  { icon: Server, title: "Backend", items: ["Spring Boot", "Spring Data JPA", "Hibernate", "RESTful APIs", "Maven", "Node.js", "Express"] },
  { icon: Monitor, title: "Frontend", items: ["React.js", "Angular", "HTML5", "CSS3", "Tailwind CSS"] },
  { icon: Database, title: "Databases & cloud", items: ["PostgreSQL", "MySQL", "MongoDB", "AWS Athena"] },
  { icon: GitBranch, title: "Tools", items: ["Git", "GitHub", "Postman", "Eclipse", "VS Code", "Linux"] },
  { icon: Layers, title: "CS fundamentals", items: ["Object-oriented programming", "Data structures & algorithms"] },
]

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="skill-grid">
        {categories.map(({ icon: Icon, title, items }) => <article className="surface skill" key={title}>
          <h3><Icon size={19} aria-hidden="true" /> {title}</h3>
          <Tags items={items} />
        </article>)}
      </div>
    </Section>
  )
}

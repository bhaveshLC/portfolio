import { ArrowRight, Database, PanelsTopLeft, Server } from "lucide-react"
import { GitHubLink, Section, Tags } from "./PortfolioUI"

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="surface project">
        <div className="project-visual">
          <p className="diagram-label">Marketplace architecture</p>
          <div className="diagram">
            <div><PanelsTopLeft size={23} aria-hidden="true" />React</div>
            <ArrowRight className="connector" size={18} aria-hidden="true" />
            <div><Server size={23} aria-hidden="true" />Spring Boot</div>
            <ArrowRight className="connector" size={18} aria-hidden="true" />
            <div><Database size={23} aria-hidden="true" />PostgreSQL</div>
          </div>
        </div>
        <div className="project-content">
          <h3>Online Marketplace Platform</h3>
          <p>A marketplace that gives buyers a way to find and order products and gives buyers, sellers, and admins access based on their role.</p>
          <ul className="bullets">
            <li>Built Spring Boot REST APIs backed by PostgreSQL for users, products, carts, and orders, with authentication and role-based access.</li>
            <li>Developed product listings, search and filters, cart, and checkout in React.</li>
          </ul>
          <Tags items={["Java", "Spring Boot", "PostgreSQL", "React", "Tailwind CSS"]} />
          <GitHubLink />
        </div>
      </article>
    </Section>
  )
}

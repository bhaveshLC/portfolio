import { ArrowDownRight, Braces, Database, MapPin, Server, Terminal } from "lucide-react"
import { ResumeLink, SocialLinks } from "./PortfolioUI"

const stack = [
  { icon: Server, title: "Java & Spring Boot", detail: "Backend services and REST APIs" },
  { icon: Database, title: "PostgreSQL & MySQL", detail: "Relational data and SQL" },
  { icon: Braces, title: "React & TypeScript", detail: "Frontend applications" },
]

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div>
          <p className="eyebrow"><span className="accent-dot" /> Software Engineer · Full Stack</p>
          <h1 id="hero-title">Bhavesh<br />Chaudhari<span>.</span></h1>
          <p className="hero-intro">I build Java and Spring Boot services, REST APIs, and React interfaces for workflows that depend on reliable data.</p>
          <div className="actions">
            <a className="action primary" href="#projects">View Projects <ArrowDownRight size={17} aria-hidden="true" /></a>
            <ResumeLink />
          </div>
          <div className="hero-meta"><SocialLinks /><span><MapPin size={16} aria-hidden="true" /> Pune, India</span></div>
        </div>
        <aside className="stack-panel" aria-label="Core technology stack">
          <div className="stack-bar"><Terminal size={17} aria-hidden="true" /> Core stack</div>
          <div className="stack-body">
            {stack.map(({ icon: Icon, title, detail }) => <div className="stack-row" key={title}>
              <span className="tile"><Icon size={20} aria-hidden="true" /></span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </div>)}
          </div>
        </aside>
      </div>
    </section>
  )
}

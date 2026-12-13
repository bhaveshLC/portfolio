import { Award, GraduationCap } from "lucide-react"
import { Section } from "./PortfolioUI"

export function Education() {
  return (
    <Section id="education" title="Education & certifications">
      <div className="education-grid">
        <article className="surface credential">
          <GraduationCap size={23} aria-hidden="true" />
          <h3>B.E. Computer Engineering</h3>
          <p>RMD Sinhgad School of Engineering, Pune</p>
          <p>2019 – 2023 · CGPA 8.79</p>
        </article>
        <article className="surface credential">
          <Award size={23} aria-hidden="true" />
          <h3>Great Learning</h3>
          <ul className="bullets">
            <li>Frontend Development – CSS</li>
            <li>React.js Tutorials</li>
          </ul>
        </article>
      </div>
    </Section>
  )
}

import type { ReactNode } from "react"
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react"
import { profiles, resume } from "@/lib/portfolio"

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="section">
      <div className="shell">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
}

export function ResumeLink({ compact = false }: { compact?: boolean }) {
  return <a className="action" href={resume} download>
    <Download size={16} aria-hidden="true" />
    {compact ? "Résumé" : "Download Résumé"}
  </a>
}

export function SocialLinks() {
  return <div className="socials">
    <a href={profiles.github}><Github size={17} aria-hidden="true" /> GitHub</a>
    <a href={profiles.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
  </div>
}

export function GitHubLink() {
  return <a className="text-link" href={profiles.github}>
    More on GitHub <ArrowUpRight size={16} aria-hidden="true" />
  </a>
}

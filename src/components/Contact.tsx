import type { FormEvent } from "react"
import { Mail, Phone, Send } from "lucide-react"
import { email } from "@/lib/portfolio"
import { Section, SocialLinks } from "./PortfolioUI"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"

export function Contact() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get("name")}`)
    const body = encodeURIComponent(`${fields.get("message")}\n\n${fields.get("name")}\n${fields.get("email")}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" title="Get in touch">
      <div className="contact-grid">
        <div className="contact-copy">
          <p>Hiring for a full-stack role or interested in collaborating? I’d like to hear what you’re building.</p>
          <a className="contact-link" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> {email}</a>
          <a className="contact-link" href="tel:+918767530140"><Phone size={18} aria-hidden="true" /> +91 8767530140</a>
          <SocialLinks />
        </div>
        <form className="surface contact-form" onSubmit={openDraft} aria-describedby="contact-help">
          <div className="field-row">
            <label htmlFor="contact-name">Name
              <Input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label htmlFor="contact-email">Email
              <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
          </div>
          <label htmlFor="contact-message">Message
            <Textarea id="contact-message" name="message" required rows={4} maxLength={1500} />
          </label>
          <p id="contact-help">Opens a draft in your email app for you to review and send.</p>
          <button className="action primary" type="submit">Open email draft <Send size={16} aria-hidden="true" /></button>
        </form>
      </div>
    </Section>
  )
}

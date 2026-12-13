import { name, navigation } from "@/lib/portfolio"
import { SocialLinks } from "./PortfolioUI"

export default function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <p>© {new Date().getFullYear()} {name}</p>
      <nav aria-label="Footer">
        {navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
      </nav>
      <SocialLinks />
    </div>
  </footer>
}

import { useEffect, useRef, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { navigation } from "@/lib/portfolio"
import { ResumeLink } from "./PortfolioUI"
import { useTheme } from "@/lib/theme"

export function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    if (open) nav.current?.querySelector("a")?.focus()
  }, [open])

  function toggleTheme() {
    setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false)
        menu.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">BC</span>
          <span className="brand-name">Bhavesh Chaudhari</span>
        </a>
        <nav ref={nav} className={open ? "primary-nav is-open" : "primary-nav"} id="primary-nav" aria-label="Main">
          {navigation.map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => {
            if (open) document.getElementById(id)?.focus({ preventScroll: true })
            setOpen(false)
          }}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Toggle light or dark theme"
            title={`Theme: ${theme}`} onClick={toggleTheme}>
            <Moon className="light-icon" size={17} aria-hidden="true" />
            <Sun className="dark-icon" size={17} aria-hidden="true" />
          </button>
          <ResumeLink compact />
          <button ref={menu} className="icon-button menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

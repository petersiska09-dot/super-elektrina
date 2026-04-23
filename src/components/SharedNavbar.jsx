import { useState, useEffect } from "react";
import logoElektroNav from "../assets/logo_elektro_nav.png";

const NAV_LINKS = [
  { href: "/preco-my",   label: "Prečo my" },
  { href: "/sluzby",     label: "Služby" },
  { href: "/smart",      label: "Smart inštalácia" },
  { href: "/cennik",     label: "Cenník" },
  { href: "/referencie", label: "Referencie" },
  { href: "/kontakt",    label: "Kontakt" },
];

const NavLinkItem = ({ href, children, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: "14px", fontWeight: 500,
        color: hovered ? "#6BC644" : "#0F0F0F",
        textDecoration: "none", letterSpacing: "-.01em",
        position: "relative", paddingBottom: "3px",
        transition: "color .2s",
      }}
    >
      {children}
      <span style={{
        position: "absolute", bottom: "-1px", left: 0,
        width: "100%", height: "2px",
        background: "#6BC644",
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left center",
        transition: "transform .25s ease",
        display: "block",
      }} />
    </a>
  );
};

export default function SharedNavbar({ activePath }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = activePath === "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleLogoClick = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.navigate && window.navigate("/");
    }
  };

  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" style={{ cursor: "pointer" }} onClick={handleLogoClick}>
          <img src={logoElektroNav} alt="elektRo inštalácie" className="h-10 w-auto bg-transparent" />
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <NavLinkItem href={l.href}>{l.label}</NavLinkItem>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <a href="/kontakt" onClick={(e) => { e.preventDefault(); window.navigate("/kontakt"); }} className="btn-green nav-cta-desktop">Nezáväzná cenová ponuka</a>
          <div className="nav-ham" onClick={() => setMobileOpen(o => !o)}>
            <span style={mobileOpen ? { transform: "rotate(45deg) translate(5px,5px)" } : {}} />
            <span style={mobileOpen ? { opacity: 0 } : {}} />
            <span style={mobileOpen ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}} />
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        {NAV_LINKS.map(l => (
          <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); setMobileOpen(false); window.navigate && window.navigate(l.href); }}>{l.label}</a>
        ))}
        <a href="/kontakt" onClick={(e) => { e.preventDefault(); setMobileOpen(false); window.navigate && window.navigate("/kontakt"); }} className="btn-green nav-cta-mobile" style={{ marginTop: "16px", textAlign: "center", color: "#fff" }}>Nezáväzná cenová ponuka</a>
      </div>
    </>
  );
}

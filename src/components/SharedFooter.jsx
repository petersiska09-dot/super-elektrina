import logoFooter from "../assets/logo-footer-transparent.png";

export default function SharedFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">
            <img src={logoFooter} alt="elektRo inštalácie" className="h-10 w-auto bg-transparent" />
          </div>
          <p className="footer-tagline">
            Profesionálne elektroinštalácie novostavieb od roku 2012.
          </p>
        </div>
        <div>
          <div className="footer-col-title">Navigácia</div>
          <ul className="footer-links">
            {[
              { href: "/preco-my",   label: "Prečo my" },
              { href: "/sluzby",     label: "Služby" },
              { href: "/smart",      label: "Smart inštalácia" },
            ].map(l => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => { e.preventDefault(); window.navigate && window.navigate(l.href); }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Ďalšie</div>
          <ul className="footer-links">
            {[
              { href: "/cennik",     label: "Cenník" },
              { href: "/referencie", label: "Referencie" },
              { href: "/kontakt",    label: "Kontakt" },
            ].map(l => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => { e.preventDefault(); window.navigate && window.navigate(l.href); }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Kontakt</div>
          <ul className="footer-links">
            <li><a href="tel:+421911766296">+421 (0)911 766 296</a></li>
            <li><a href="mailto:superelektrika@superelektrika.sk">superelektrika@superelektrika.sk</a></li>
            <li><span style={{ fontSize: "13px", color: "#fff" }}>Bratislava, Slovensko</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© {new Date().getFullYear()} elektRo inštalácie. Všetky práva vyhradené.</span>
        <a href="/gdpr" onClick={(e) => { e.preventDefault(); window.navigate && window.navigate("/gdpr"); }} className="footer-gdpr-link">Ochrana osobných údajov (GDPR)</a>
      </div>
    </footer>
  );
}

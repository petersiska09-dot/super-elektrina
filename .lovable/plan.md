

## Aktualizácia textov podľa dokumentu od klienta

Prešiel som dokument `texty_od_klienta_-_Superelektrika.sk.docx` a porovnal so súčasným stavom webu. Tu je čo navrhujem upraviť, podľa stránok.

---

### 1. `Prečo my` (PrecoMyPage.jsx)

**Pridať / upraviť:**
- **Doplniť 5. garanciu / službu** podľa dokumentu (klient ju dáva ako odrážku, aktuálne na webe chýba):
  *„Možnosť stavebných prác – vyspravenie a rekonštrukcia na kľúč."*
  → buď ako 5. karta v sekcii „Zmluvné garancie" alebo ako samostatný malý box pod garanciami (preferujem druhú možnosť, aby sa zachoval rytmus 4 garancií).
- **Garancia Kvality** – do popisu pridať konkrétny zoznam výrobcov spomenutých klientom:
  *Legrand, Draka, NKT, CIMCO, ETI, EATON, WAGO, Kopos, Niko, Noark*.
  Tento zoznam už čiastočne existuje v sekcii „Materiály" – overím a doplním chýbajúce značky (Draka, NKT, CIMCO, ETI, WAGO, Noark).
- **Hero podtitul / Story** – zachovať, klient len mierne mení tón („náš klient = spokojný klient"). Zvážiť pridanie krátkeho citátu/podnadpisu nad sekciu garancií:
  *„Snažíme sa o rovnosť: náš klient = spokojný klient."*

**Klientova poznámka:** „Naše aktuálne inštalácie prosím naprogramovať ako editovateľné, tie si následne doplním sám." → toto rieši samostatne bod 5 nižšie.

---

### 2. `Cennik` (CennikPage.jsx)

Po porovnaní – **dáta sú už identické** s dokumentom (ceny, počty zásuviek, vypínačov, materiály, opcie). Žiadna úprava textu nie je potrebná.

Klient navyše píše: *„Cenové modely tiež editovateľné prosím."* → bod 5.

---

### 3. `Smart` (SmartPage.jsx)

**Doplniť zoznam funkcií** podľa dokumentu (aktuálne v hero sekcii len všeobecný popis, klient chce konkrétny bullet list):
- inteligentné ovládanie chladu a tepla
- meranie rosných bodov
- inteligentné ovládanie žalúzií
- manažment FV systémov
- inteligentné ovládanie osvetlenia
- jednoduché ovládanie v jednej aplikácii odkiaľkoľvek

→ pridám ako sekciu „Čo Smart inštalácia umožňuje" (grid 2×3 alebo 3×2 ikona + text), umiestniť pred sekciu „Tradičná cesta vs. LOXONE".

**Doplniť odkaz** pod cenník/CTA:
*„Cenu štandardnej elektroinštalácie nájdete [v cenníku]."* → tlačidlo `/cennik` vedľa „Vzorové kalkulácie".

**Hero podtitul** – zachovať/mierne upraviť podľa textu klienta o „synergii produktov a silnom softvéri".

Porovnávacia tabuľka, video a Apollo sekcia – ostávajú tak ako sú, sú v súlade s dokumentom.

---

### 4. `Referencie` (ReferencePage.jsx)

Klientov zoznam referencií porovnaný s aktuálnym kódom:

| Klientova referencia | Aktuálne na webe | Akcia |
|---|---|---|
| Bytový dom Nuevo, Stupava (21 bytov, 8 apt., polyfunkcia + garáž) | ✓ Nuevo Stupava | Doplniť detail „polyfunkcia + garáž" – už je |
| Apollo Residence Bratislava (40 bytov, 20 apt., polyfunkcia, 3 posch. garáže) | ✓ Apollo Residence | OK |
| UrbanHills Záhorská Bystrica (8 nadštandardných bytov) | ✓ UrbanHills | OK |
| Radová vilová zástavba **Condonímium**, Záhorská Bystrica (7 víl ~300 m², ~1 mil. €/ks) | ⚠ existuje „Viladomy Záhorská Bystrica" – pravdepodobne to isté | Premenovať na **„Condonímium, Záhorská Bystrica"** + pridať detaily (300 m², luxusné víly) |
| Obytný blok Jánovce – pri jazere, súbor 17 bungalovov okolo jazera | ✓ „Jánovce pri jazere" | Aktualizovať popis: *„17 bungalovov okolo jazera"* |
| Obytný blok **Vampil Malacky** – 6 RD v borovicovom lese | ✓ Vampil Malacky | Pridať „v borovicovom lese" |
| Rekonštrukcia Hurbanove Kasárne, Americké námestie BA pre Lúčnicu (sklady, tanečné sály, administratíva) | ✓ Hurbanove Kasárne | Doplniť adresu „Americké námestie" + detail „tanečné sály, sklady, administratíva" |

---

### 5. Editovateľnosť obsahu (klientova požiadavka)

Klient explicitne píše:
> *„Naše aktuálne inštalácie prosím naprogramovať ako editovateľné, tie si následne doplním sám. Cenové modely tiež editovateľné prosím."*

**Návrh:** keďže projekt je čisto frontend (žiadny backend/CMS), navrhujem dve možné cesty – **vyber preferovanú v lov-suggestion nižšie**:

- **A) Centralizované dátové súbory (najjednoduchšie):** vytiahnem polia `ALL_REFS` (referencie), `BYTY`, `DOMY`, `OPCIE` (cenník) do samostatných súborov `src/data/references.js` a `src/data/pricing.js` s prehľadným komentárom „⬅ TU UPRAVUJTE OBSAH". Klient si môže texty/ceny meniť priamo v súboroch s minimálnym rizikom rozbitia layoutu.
- **B) Lovable Cloud (CMS riešenie):** zapnem Lovable Cloud, založím tabuľky `references` a `pricing_models`, vytvorím jednoduché admin UI (chránené prihlásením), kde klient cez webový formulár upraví texty bez zásahu do kódu. Náročnejšie nasadenie, ale skutočne user-friendly.

---

### Súhrn zmien (technicky)

- `src/pages/PrecoMyPage.jsx` – pridať 5. službu (stavebné práce), doplniť výrobcov v Materiáloch.
- `src/pages/SmartPage.jsx` – nová sekcia „Čo Smart umožňuje" (6 bodov), CTA odkaz na `/cennik`.
- `src/pages/ReferencePage.jsx` – aktualizovať popisy 5 referencií + premenovať Viladomy ZB na Condonímium.
- `src/pages/CennikPage.jsx` – bez zmien obsahu.
- (Voliteľné, podľa odpovede) – refactor dát do `src/data/*` alebo Lovable Cloud CMS.


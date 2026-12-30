# Keramikwebbshop

En webbutik byggd i JavaScript där man kan filtrera, sortera och lägga produkter i kundvagn med pris- och rabattberäkningar.

- **Del 1** byggdes i kursen JavaScript Intro.
- **Del 2** lades till i kursen Testning: E2E-tester och kvalitetssäkring.
- **Del 3** lades till i kursen Testning: enhetstester, integrationstester och mockning.

---

# Del 1: Webbshoppen (JavaScript Intro)

## Tekniker

- HTML
- CSS / SCSS
- JavaScript
- Vite

## Funktioner

- Visa produkter med bild, namn, pris och kategori
- Filtrera och sortera produkter
- Lägg till och ta bort produkter i kundvagn
- Rabattkod och fraktberäkning
- Formulär med validering för beställning
- Visa orderöversikt och totalsumma
- Responsiv design för olika skärmstorlekar

## Lighthouse

![Desktop](<public/Assets/Lighthouse desktop.png>)
![Mobile](<public/Assets/Lh mobile.png>)

## Validering

![HTML](<public/Assets/html validering.png>)
![CSS](<public/Assets/css validator.png>)
![JS](<public/Assets/js validator.png>)

---

# Del 2: Testning (Inlämningsuppgift 1)

## Verktyg

- **Playwright** för E2E-tester
- **Prettier** för kodformatering
- **GitHub Actions** för automatiska tester

## Köra testerna

```
npm install
npx playwright test
```

Testerna startar webbshoppen automatiskt och körs i Chrome, Firefox och Safari (WebKit).

## Testerna

Testerna finns i `e2e/webshop.spec.ts` och täcker två användarflöden:

| Test                                             | Flöde                   |
| ------------------------------------------------ | ----------------------- |
| Sidan laddas med rätt titel                      | –                       |
| Filtrering på kategori visar bara rätt kategori  | Bläddra bland produkter |
| Sortering på pris visar billigast först          | Bläddra bland produkter |
| En köpt produkt hamnar i varukorgen              | Handla                  |
| Måndagsrabatten visas inte en tisdag             | Handla                  |
| Ogiltig e-post ger felmeddelande (negativt fall) | Handla                  |

## Buggen som testerna hittade

Texten "Monday discount: 10% off on the whole order" visades i varukorgen varje dag och tid, fast rabatten bara gäller måndagar före kl. 10. Själva rabatten räknades rätt, men texten saknade ett villkor. Testet låtsas att det är tisdag med `page.clock` och kontrollerar att texten inte visas. Jag lade till ett villkor så att texten bara visas när rabatten faktiskt dras av.

## Kvalitetssäkring

- **Prettier** formaterar koden enhetligt, så att den blir lättare att läsa och granska. Kör `npm run format`.
- **GitHub Actions** kör formateringskontrollen och alla Playwright-tester automatiskt vid varje push till `main`.

## Användning av AI

Jag använde AI-assistenten Claude för att förstå teorin, sätta upp Playwright, Prettier och GitHub Actions och skriva testerna.

**Det som fungerade bra:** förklaringar steg för steg och hjälp att tolka felmeddelanden från Playwright.

**Det som behövde granskas och rättas:**

- AI:n antog att beställningsformuläret syntes direkt på sidan. Det visas först efter att man klickat på Checkout. Jag hittade felet genom Playwrights `error-context.md`, som visade hur sidan såg ut när testet fastnade.
- AI:n föreslog att testerna skulle klicka på "Show Cart" efter köp. Varukorgen öppnas redan automatiskt efter Buy, så klicket stängde den och testerna blev opålitliga. Jag tog bort klicket och lät testet vänta in Checkout-knappen.
- AI:n antog att produkter kunde köpas utan att man först valde antal med plusknappen. Jag kontrollerade mot min egen kod och rättade testerna.

**Lärdom:** AI är ett bra stöd, men allt måste kontrolleras mot den riktiga koden.

---

# Del 3: Enhets- och integrationstester (Inlämningsuppgift 2)

## Verktyg

- **Vitest** för enhets- och integrationstester
- **Playwright** för E2E-tester (från Del 2)

## Köra testerna

```
npm install
npm test
```

| Kommando                   | Vad det kör                                 |
| -------------------------- | ------------------------------------------- |
| `npm test`                 | alla tester: först Vitest, sedan Playwright |
| `npm run test:unit`        | bara enhetstesterna (`src/utils`)           |
| `npm run test:integration` | bara integrationstesterna (`src/api`)       |
| `npm run test:e2e`         | bara Playwright-testerna                    |

Alla tester körs också automatiskt i GitHub Actions vid varje push.

## Testtabell

| Testfil                                | Typ         | Vad testas                                       | Vad mockas                               |
| -------------------------------------- | ----------- | ------------------------------------------------ | ---------------------------------------- |
| `src/utils/shipping.test.js`           | Enhet       | Frakt för 5 varor blir 25 kr + 10 %              | Inget                                    |
| `src/utils/shipping.test.js`           | Enhet       | Exakt 15 varor kostar frakt (gränsfall)          | Inget                                    |
| `src/utils/shipping.test.js`           | Enhet       | 16 varor ger gratis frakt (gränsfall)            | Inget                                    |
| `src/utils/shipping.test.js`           | Enhet       | Tom varukorg ger 0 kr i frakt (tom inmatning)    | Inget                                    |
| `src/utils/discounts.test.js`          | Enhet       | Måndag 09:59 ger 10 % rabatt                     | Inget                                    |
| `src/utils/discounts.test.js`          | Enhet       | Måndag 10:00 ger ingen rabatt (gränsfall)        | Inget                                    |
| `src/api/products.integration.test.js` | Integration | Produkter hämtas och frakten räknas ut för dem   | `fetch` (`vi.fn`, `vi.stubGlobal`)       |
| `src/api/products.integration.test.js` | Integration | Måndagsrabatt dras av på hämtade produkter       | `fetch` och klockan (`vi.useFakeTimers`) |
| `src/api/products.integration.test.js` | Integration | Ett fel kastas när servern svarar med status 500 | `fetch`                                  |
| `e2e/webshop.spec.ts`                  | E2E         | Sex användarflöden från Del 2                    | Klockan i måndagstestet (`page.clock`)   |

## Buggen som testerna hittade

**Test som misslyckades:** `tar betalt för frakt vid exakt 15 varor` i `src/utils/shipping.test.js`

**Felmeddelande:**

    AssertionError: expected +0 not to be +0

**Orsak:** Regeln är att kunden får gratis frakt vid fler än 15 produkter, alltså från 16 och uppåt. I funktionen `calculateShipping` stod villkoret `totalItems > 14`. Det betydde att även exakt 15 produkter gav gratis frakt, fast kunden skulle betala.

**Åtgärd:** Jag ändrade villkoret till `totalItems > 15`. Nu får bara 16 produkter eller fler gratis frakt, och testet är grönt.

## Reflektion

Mockning är lämpligt när koden beror på något utanför min kontroll, till exempel en server eller klockan. I mina integrationstester mockar jag `fetch`, så att testerna inte beror på nätverket och ger samma resultat varje gång. Det gör det också möjligt att testa fel som är svåra att framkalla med en riktig server, som ett svar med status 500. Jag mockar också klockan, så att måndagsrabatten kan testas oavsett vilken dag testerna körs. Mockning är däremot inte lämpligt när man vill veta att den riktiga kopplingen faktiskt fungerar, till exempel att servern verkligen svarar i rätt format. Mockar man för mycket testar man till slut bara sina egna låtsassvar och inte den riktiga koden. Därför har jag även E2E-tester som kör hela webbshoppen på riktigt. Jag använde AI som stöd i arbetet: Claude förklarade teorin, gav mallar och föreslog flera av testerna, och Claude Code hjälpte mig att flytta produkterna till en JSON-fil, skapa `fetchProducts` och flytta ut frakt- och rabattfunktionerna till egna filer. Jag skrev in och körde testerna själv, rättade mina stavfel och såg till att jag förstod vad varje test kontrollerar. Buggen med frakten vid exakt 15 varor hittade jag genom att testa gränsfallen.

## Skärmdumpar

### Enhetstester (`npm run test:unit`)

![Enhetstester](public/Assets/unit-tests.png)

### Integrationstester (`npm run test:integration`)

![Integrationstester](public/Assets/integration-tests.png)

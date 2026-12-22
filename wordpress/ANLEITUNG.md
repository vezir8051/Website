# ThermoPartner auf WordPress.com: Anleitung

Am besten am Computer machen, nicht am Handy. Der Code-Editor ist am Handy sehr umständlich.

## Inhalt des Pakets

| Datei | Wofür |
|---|---|
| `1-startseite.txt` | Ganze Startseite mit Kontaktformular |
| `1-startseite-ohne-formular.txt` | Ersatz, falls das Formular nicht funktioniert (siehe Schritt 5) |
| `2-datenschutz-impressum.txt` | Seite Datenschutz & Impressum |
| `bilder/logo.png` | Logo für den Kopfbereich |
| `bilder/website-symbol-512.png` | Kleines Symbol im Browser-Tab |
| `bilder/anspruch.webp` | Foto für «Über uns» |
| `bilder/hero.webp` | Bild für die Vorschau, wenn jemand den Link teilt |

## 1. Grundeinstellungen

1. **Einstellungen → Allgemein**
   - Website-Titel: `ThermoPartner GmbH`
   - Untertitel: `Heizungsservice in Zürich`
   - Sprache: **Deutsch (Schweiz)**. Sonst steht im Formular «required» statt «erforderlich».
   - Zeitzone: **Zürich**
2. **Website-Symbol** (gleiche Seite): `bilder/website-symbol-512.png` hochladen.

## 2. Design (Theme)

**Darstellung → Themes** → «**Twenty Twenty-Five**» suchen und aktivieren.

Die Seiten sind mit diesem Theme getestet.

## 3. Startseite anlegen

1. **Seiten → Neue Seite**, Titel: `Startseite`
2. Oben rechts auf **⋮** (drei Punkte) → **Code-Editor**.
3. Den ganzen Inhalt von `1-startseite.txt` hineinkopieren.
4. Wieder **⋮** → **Visueller Editor**.
5. Bei «Ein guter Start beginnt mit Klarheit» ist ein leerer Bild-Block. Darauf tippen → **Hochladen** → `bilder/anspruch.webp`.
   Danach rechts beim Alternativtext prüfen, ob dort steht: `Heizungsfachmann bespricht mit einem Kunden die nächsten Schritte`
6. Rechts **Seite** → **Template** → die Vorlage mit «**ohne Titel**» im Namen wählen. Sonst steht oben gross «Startseite».
7. **Veröffentlichen**.

## 4. Als Startseite festlegen

**Einstellungen → Lesen** → «Eine statische Seite» → Startseite: **Startseite** → Speichern.

## 5. Formular prüfen

1. Auf das Formular tippen → rechts in den Einstellungen prüfen:
   - E-Mail-Empfänger: `info@thermopartner.ch`
   - Betreff: `Neue Anfrage über thermopartner.ch`
2. Seite öffnen und eine **Test-Anfrage** senden. Sie sollte bei info@ ankommen.
   Alle Anfragen finden Sie auch unter **Jetpack → Formular-Antworten** (oder «Feedback»).
3. **Falls das Formular einen Fehler zeigt:** die Startseite mit `1-startseite-ohne-formular.txt` neu einfügen. Dann an der markierten Stelle **+** → «**Formular**» → «**Kontaktformular**» einfügen und die Felder aus der Liste unten anlegen.

Felder: Vor- und Nachname*, E-Mail*, Telefonnummer, Postleitzahl*, Leistung* (Heizungsreparatur, Heizungswartung, Heizungsservice, Heizungsersatz, Wärmepumpe), Wunschtermin, Liegenschaftsart* (Einfamilienhaus, Mehrfamilienhaus, Wohnung, Gewerbe, Andere), Ihre Nachricht*. Ein * bedeutet Pflichtfeld.

## 6. Seite Datenschutz & Impressum

1. **Seiten → Neue Seite**, Titel: `Datenschutz & Impressum`
2. Code-Editor → Inhalt von `2-datenschutz-impressum.txt` einfügen → **Veröffentlichen**.
3. **Statistik:** Der Text sagt, dass WordPress.com eine Besucherstatistik führt. Wenn Sie unter **Jetpack → Einstellungen** die Statistik ausschalten, löschen Sie den Abschnitt «Cookies und Statistik» bis auf den ersten Satz.

## 7. Kopfbereich: Logo und Menü

**Darstellung → Editor → Vorlagen-Teile → Header**

1. Den Block «Website-Titel» anklicken → mit dem **Logo**-Block ersetzen → `bilder/logo.png` hochladen → Breite etwa **120 px**.
2. Im **Navigation**-Block die Menüpunkte so anlegen (jeweils «Link hinzufügen» und die Adresse eintippen):

| Text | Adresse |
|---|---|
| Leistungen | `/#leistungen` |
| Ablauf | `/#ablauf` |
| Über uns | `/#ueber-uns` |
| Fragen | `/#faq` |
| Kontakt | `/#kontakt` |

Die automatischen Einträge «Startseite» und «Sample Page» löschen.

## 8. Fussbereich

**Darstellung → Editor → Vorlagen-Teile → Footer**

Den Text «Designed with WordPress» ersetzen durch:

`© ThermoPartner GmbH, Roswiesenstrasse 149, 8051 Zürich · Datenschutz & Impressum`

Die Wörter «Datenschutz & Impressum» markieren und auf die Seite aus Schritt 6 verlinken. Die Symbole für soziale Netzwerke löschen, solange es keine Profile gibt.

## 9. Google-Beschreibung

**Jetpack → Einstellungen → Traffic → SEO** (oder unter **Werkzeuge → Marketing**). Beschreibung der Startseite:

`Heizungsreparatur, Wartung und Heizungsersatz in Zürich und Umgebung. ThermoPartner GmbH, Roswiesenstrasse 149, 8051 Zürich. Mo–Fr 7–17 Uhr. Kontaktieren Sie uns für einen Termin.`

## 10. Domain verbinden: erst ganz am Schluss

Erst verbinden, wenn die Seite fertig ist. Bis dahin bleibt die jetzige Seite unter thermopartner.ch online.

- Bei Hostpoint **nie** diese Einträge ändern oder löschen: **MX, autoconfig, autodiscover, lists, SPF (TXT), _dmarc, _domainkey**. Sonst funktioniert die E-Mail nicht mehr.
- Vor jeder Änderung ein Bildschirmfoto aller DNS-Einträge machen.
- Bei WordPress Schritt «3. Update DNS records» öffnen und **Claude ein Bildschirmfoto schicken**. Dann bekommen Sie genau gesagt, welche Zeilen Sie ändern.

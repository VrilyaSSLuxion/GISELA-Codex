# 📜 GISELA Codex · Atlas Culinarius

**G**ustus · **I**ngredientia · **S**apor · **E**sca · **L**iber · **A**rs
*(Geschmack · Zutaten · Würze · Speise · Buch · Kunst)*

Familien-Rezeptbuch zum **Einsprechen**: Rezepte frei erzählen oder Feld für Feld diktieren, mit KI ordnen lassen, nach Kategorien sortieren, Varianten (z. B. für Kinder mit wenig Salz oder Bio-Zutaten) anlegen und als Sammlung ausdrucken.

**➡ App öffnen:** https://vrilyassluxion.github.io/GISELA-Codex/

## Funktionen
- 🎤 **Rezept frei erzählen**: einfach drauflos sprechen, danach „✨ Mit KI ordnen“ (oder „Ohne KI aufteilen“)
- 🎤 **Feld für Feld diktieren** mit Sprachbefehlen („neue Zeile“, „nächster Schritt“, „Komma“, „Satzende“)
- 🗂 **Kategorien**: Normal (Erwachsene), Für Kinder, Vegan, Vegetarisch, Koscher, Wenig Salz, Bio / natürlich, Glutenfrei, Laktosefrei, Gerichtsarten, eigene Kategorien
- 👪 **Von wem**: Gisela, Schwester, weitere Personen
- 🔗 **Varianten**: mit dem Original verknüpft, selbst abändern oder als **✨ KI-Variante** vorschlagen lassen
- 🖨 **Drucken**: einzelnes Rezept oder ganze Sammlung mit Titelblatt und Inhaltsverzeichnis (auch als PDF)
- 🎨 **Farbwelten**: Küche (warm), Argos (Schwarz · Violett · Gold), Klassisch hell, Große Schrift
- 💾 **Sicherung** als Datei speichern / laden (zum Übertragen auf ein anderes Gerät)
- 📜 **Programmname**: Bedeutung des Namens und alle früheren Namensvorschläge

## Wo sind die Daten?
Die Rezepte bleiben **im Browser des jeweiligen Geräts** (localStorage), nichts davon liegt auf GitHub. Die Spracherkennung läuft über Chrome/Edge und braucht Internet.

Die KI-Funktion braucht einen eigenen Schlüssel von [console.anthropic.com](https://console.anthropic.com). Er wird in ⚙️ Einstellungen eingetragen, nur auf dem Gerät gespeichert und direkt an Anthropic geschickt (Modell: Claude Opus 5.5).

## Technik
Eine einzige Datei `index.html` (HTML, CSS, JavaScript), kein Build nötig. Lokal starten:

```
python -m http.server 8791
```
und http://localhost:8791 öffnen.

# 📜 GISELA Codex · Atlas Culinarius

**G**ustus · **I**ngredientia · **S**apor · **E**sca · **L**iber · **A**rs
*(Geschmack · Zutaten · Würze · Speise · Buch · Kunst)*

Familien-Rezeptbuch zum **Einsprechen**: Rezepte frei erzählen oder Feld für Feld diktieren, mit KI ordnen lassen, nach Kategorien sortieren, Varianten (z. B. für Kinder mit wenig Salz oder Bio-Zutaten) anlegen, Fotos und Kochberichte dazu speichern und als Sammlung ausdrucken.

**➡ App öffnen:** https://vrilyassluxion.github.io/GISELA-Codex/

## Funktionen (v2)
- 🎤 **Rezept frei erzählen**: einfach drauflos sprechen, danach „✨ Mit KI ordnen“ (oder „Ohne KI aufteilen“). Die Original-Erzählung bleibt beim Rezept gespeichert.
- 📝 **Beispiel-Erzählung** (Rinderrouladen) zeigt, was aus einer gesprochenen Erzählung wird
- 🎤 **Feld für Feld diktieren** mit Sprachbefehlen („neue Zeile“, „nächster Schritt“, „Komma“, „Satzende“)
- ⏱ **Rezept-Angaben**: Portionen, Vorbereitung, Koch-/Backzeit, Gesamtzeit, Schwierigkeit, geschätzte Kosten und Kalorien pro Portion
- 📷 **„Gekocht von …“**: Kochberichte mit Foto, Name, Sternen und Text (wie bei Chefkoch); Foto vom Gericht
- 🔗 **Eigene Version / Variante** und **✨ KI-Variante** (Kinder, wenig Salz, Bio, vegan, koscher …), mit dem Original verknüpft
- 🗂 **Kategorien**: Normal (Erwachsene), Für Kinder, Vegan, Vegetarisch, Koscher, Wenig Salz, Bio / natürlich, Glutenfrei, Laktosefrei, Gerichtsarten, eigene Kategorien
- ✨ **KI-Auswahl**: Google Gemini (kostenloser Schlüssel, Standard), Chrome-KI (ohne Schlüssel, nur PC), Claude (kostenpflichtig)
- 👪 **Familien-Sammlung**: verschlüsselt (AES-256) auf GitHub, mit Familien-Passwort auf jedem Gerät abrufbar
- 🎨 **Design-Schalter** 🎨 ▾: Argos (Schwarz · Violett · Gold, Standard), Küche, Klassisch hell, Große Schrift
- 🌐 **Sprachumschalter** DE ▾ / EN
- 🖨 **Drucken**: einzelnes Rezept oder ganze Sammlung mit Titelblatt und Inhaltsverzeichnis (auch als PDF)
- 💾 **Sicherung** als Datei (.json, mit Fotos) speichern / laden und zusammenführen
- 📜 **Programmname** und 🗺 **Geplant für später**

## Wo sind die Daten?
- Auf jedem Gerät im Browser (IndexedDB).
- Die **Familien-Sammlung** liegt als `sammlung.enc.json` in diesem Repository, **verschlüsselt** mit dem Familien-Passwort (PBKDF2 + AES-GCM). Ohne Passwort ist sie nicht lesbar.
- KI-Schlüssel und GitHub-Schlüssel werden nur lokal auf dem Gerät gespeichert. Ein Gemini-Schlüssel kann optional verschlüsselt in der Familien-Sammlung geteilt werden.

## Technik
Eine einzige Datei `index.html` (HTML, CSS, JavaScript), kein Build nötig. Lokal starten:

```
python -m http.server 8791
```
und http://localhost:8791 öffnen.

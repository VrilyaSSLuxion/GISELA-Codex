# Wie der GISELA Codex entstanden ist – Zusammenfassung des Chats mit Claude

Der GISELA Codex wurde am **18. und 19.12.2026** in einem langen Chat mit **Claude Code** (Desktop-App, Windows) gebaut, von der Idee bis zur Version 3. Die erste Idee entstand schon am 29.11.2026 auf dem alten PC (Lenovo M700). Diese Datei fasst den ganzen Weg zusammen. So kann man jederzeit genau dort weiterarbeiten, wo aufgehört wurde, auch mit einer anderen KI oder auf einem anderen PC.

Der vollständige Chat-Verlauf wird bewusst **nicht** veröffentlicht. Er enthält persönliche Pfade, Konten und Schlüssel. Alles Inhaltliche steht hier, in der [README.md](README.md) und in der App selbst (Reiter „Änderungen“, „Geplant“, „Über GISELA Codex“).

**Live:** https://vrilyassluxion.github.io/GISELA-Codex/ · auch verlinkt auf https://vrilyassluxion.github.io/ (Gruppe „🍳 Familie & Küche“)

## 1. Die Idee
Gisela (die Mutter) und Juliane (die Schwester) sollen ihre Rezepte **einsprechen**, statt sie abzutippen. Gisela kocht seit Jahrzehnten, vieles davon steht nirgends geschrieben. Die App soll diese Rezepte sammeln, ordnen und als Rezeptbuch drucken können.

Weitere Wünsche:
- Kategorien: Normal, Vegan, Für Kinder, Koscher …
- Varianten für Julianes Kinder: weniger Salz, Bio.
- Der Bruder in den USA soll mitlesen und mitkochen können.

## 2. Feste Arbeitsregeln im Chat
- Kleine Schritte, einfach erklärt. Der Nutzer programmiert nicht selbst. Lange Anleitungen gibt es als **Abfrage Schritt für Schritt** mit Auswahlknöpfen.
- Aussehen und Bedienung wie bei den anderen Programmen des Nutzers: **ARGOS-Tracker** und **ABEM Vault**. Dazu gehören das Design Schwarz · Violett · Gold, die Leiste links, die Reiter „Programmname“, „Geplant“, „Änderungen“, „Ähnliche Programme“ und „Über“ sowie der Sprachschalter DE/EN.
- Alle Namensvorschläge bleiben erhalten (Reiter „Programmname“, Datei [NAMEN-VORSCHLAEGE.md](NAMEN-VORSCHLAEGE.md)).
- Möglichst **kostenlos**.
- **Schlüssel und Passwörter nie in den Code und nie ins Repository.** Sie bleiben im Browser des jeweiligen Geräts oder liegen verschlüsselt in der Familien-Sammlung.
- Die Schreibweise ist **Frederic** (mit C).

## 3. Der Weg durch die Versionen
| Tag | Version | Was passierte |
|---|---|---|
| 29.11. | – | Erste Idee, Projektordner auf dem alten PC (Lenovo M700) |
| 18.12. | v1 | Eine einzige HTML-Datei, kein Aufbau-Schritt. Frei erzählen (Spracherkennung im Browser) oder Feld für Feld diktieren. Die KI (damals Claude) ordnet die Erzählung, es geht auch „Ohne KI aufteilen“. Kategorien, Varianten, Drucken einzeln oder als Rezeptbuch, Sicherung als JSON. Lange Namenssuche nach dem Muster von ARGOS → **GISELA Codex · Atlas Culinarius** (Gustus · Ingredientia · Sapor · Esca · Liber · Ars). Hochgeladen auf GitHub Pages. |
| 18.12. | v2 | Argos-Design als Standard mit Design-Schalter 🎨, Sprache DE/EN, Übersetzung unter jedem Wort der Abkürzung. Fotos und „📷 Ich hab’s gekocht“ (wer, Sterne, Text) wie bei Chefkoch. Eigene Versionen und ✨ KI-Varianten. Neue Felder Zeiten, Schwierigkeit, Kosten, Kalorien. Die KI ist wählbar: **Google Gemini (kostenlos, Standard)**, Chrome-KI oder Claude. Beispiel-Erzählung „Omas Rinderrouladen“. **Verschlüsselte Familien-Sammlung** auf GitHub. Reiter „Geplant“ (Supabase als Idee). |
| 19.12. | v2.1 | Link auf der Homepage, eingebaut im Generator (Fear-&-Greed-Programm, Ordner V25/V26, `site/www/index.html`) und nicht direkt in gh-pages, weil die Homepage alle paar Minuten neu erzeugt wird. Einfache Erklärung zu Speichern, Sicherung, PDF und Familie. |
| 19.12. | v2.2 | **Einladungs-Link**: einmal antippen, dann sind Familien-Sammlung und KI eingerichtet. Das Passwort steht nur hinter dem `#` und geht nie an einen Server. |
| 19.12. | – | **Einrichtung mit dem Nutzer, Schritt für Schritt:** Das erste Google-Konto bekam „Kostenlose Stufe nicht verfügbar“, auch ein neues Projekt ging nicht. Mit dem **Gmail-Konto** gab es sofort die kostenlose Stufe. Neue Gemini-Schlüssel beginnen mit „AQ.“. Danach ein GitHub-Schlüssel (fine-grained, nur Repo GISELA-Codex, Contents: Read and write), die Familien-Sammlung angelegt und hochgeladen, die Verschlüsselung geprüft. |
| 19.12. | v2.3 | **Automatisch für alle speichern:** Jedes gespeicherte Rezept wird still in die Familien-Sammlung hochgeladen, auch von Gisela, ohne Sicherung zu verschicken. Das Speichern-Recht wird dafür verschlüsselt mit der Familie geteilt (abschaltbar). |
| 19.12. | v3 | **Leiste links** wie beim ARGOS-Tracker, Titel im Kasten, **Auswahl-Menüs** für Portionen, Zeiten, Kosten und Kalorien, neue Reiter „Über GISELA Codex“, „Änderungen“, „Ähnliche Programme“, eigene Seiten „Aussehen & Sprache“ und „Sichern & Laden“. |
| 19.12. | v4 | Wunsch: „Alles, was andere Programme haben“. **Filter** nach Zeit/Kosten/Kalorien und Sortieren, **Lieblinge**, **Portionen umrechnen**, **Kochmodus** mit Timer und Vorlesen, **Einkaufsliste**, **Essensplan**, **„Was koche ich mit …?“** (Idee aus dem Projekt Resteverwertung), **Konten & Links**, **Funktionen-Vergleich** (Chefkoch, Paprika, Mealie, Cookidoo, KptnCook und die eigenen Programme ARGOS-Tracker, ABEM Vault, All Accounts App), **Tabelle für Excel**. Logo im Stil von ARGOS/ABEM Vault: zwei Entwürfe als Vorschau (`logo/`, erzeugt mit `make_logo.py`). |
| 20.12. | v4.1 | **Logo Entwurf A** ausgewählt (oben GISELA CODEX, unten ATLAS CULINARIUS): in Titelleiste, Browser-Symbol, Druck-Deckblatt. **App installieren** (PWA mit Service Worker: immer zuerst aus dem Internet, ohne Internet die letzte Kopie; Familien-Sammlung wird nie zwischengespeichert). Anleitung unter „Konten & Links“. |

## 4. Wichtige Entscheidungen
- **Technik:** eine einzige `index.html` (HTML/CSS/JS), GitHub Pages aus `main`. Daten liegen im Browser (IndexedDB), Einstellungen in localStorage.
- **KI:** Gemini über die offizielle Schnittstelle direkt aus dem Browser, mit JSON-Schema für die Rezeptfelder. DeepSeek ist als Schnittstelle nicht kostenlos. Nur der Chat auf der Webseite kostet nichts, und den kann die App nicht benutzen. Einen Kopieren-und-Einfügen-Weg wollte der Nutzer nicht, Gemini reicht.
- **Familien-Sammlung:** Datei `sammlung.enc.json` im Repo.
  - Verschlüsselung: PBKDF2 (250 000 Runden) und AES-GCM-256.
  - Zusammenführen: Das neuere Rezept gewinnt, Löschen wird gemerkt, Kochberichte werden vereinigt.
  - Hochladen über die GitHub-Schnittstelle. Wenn zwei Personen gleichzeitig hochladen, versucht die App es noch einmal.
- **Schlüssel im öffentlichen Code:** abgelehnt. Er wäre auslesbar, und Google sperrt solche Schlüssel. Stattdessen gibt es den Einladungs-Link und das verschlüsselte Teilen.
- **Supabase** (eigener Online-Dienst mit Anmeldung) ist auf „später“ verschoben. Das automatische Speichern über GitHub reicht vorerst.

## 5. Offen und geplant (Stand 20.12.2026)
Vollständige Liste im Reiter „🗺 Geplant“ der App. Die wichtigsten Punkte:
1. App-Installation am echten Handy ausprobieren (Android und iPhone).
2. Rezept aus einer Webseite holen (Link einfügen, KI übernimmt Zutaten und Schritte).
3. Erinnerungen, Foto vom Kühlschrank, Essensplan und Einkaufsliste für die ganze Familie.
4. Genauere Nährwerte, eigener Server mit Anmeldung (Supabase), wenn die Familie wächst.

Einkaufsliste, Essensplan und Lieblinge bleiben bewusst auf dem jeweiligen Gerät (localStorage), sie gehen nicht in die Familien-Sammlung.

Noch nicht getestet: den Einladungs-Link am Handy (zuerst selbst ausprobieren, dann an Gisela, Juliane und den Bruder schicken), das echte Mikrofon am Handy, den Ausdruck auf Papier.

## 6. So arbeitest du weiter
1. Repository herunterladen (**Code → Download ZIP**) oder `git clone https://github.com/VrilyaSSLuxion/GISELA-Codex`.
2. Den Ordner mit Claude Code (oder einer anderen KI) öffnen und sagen: *„Lies README.md und CHAT-ZUSAMMENFASSUNG.md. Wir machen mit Version 5 weiter: …“*
3. Vor jedem eigenen Hochladen `git pull` ausführen. Die App schreibt selbst Commits („Familien-Sammlung aktualisiert …“).
4. Jede Änderung im Reiter „Änderungen“ (`CHANGES` in index.html, Deutsch und Englisch) und in „Geplant“ (`PLANNED`) eintragen.

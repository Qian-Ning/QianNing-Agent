import type { ChangelogEntry } from "./changelog.js";

export const deEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "Arbeitsbereichsprüfung, Plan-Freigabe, Audit-Protokoll und Transkript-Wiederherstellung sind sicherer: Git-Diff-Befehle ignorieren Repository-Hooks, fsmonitor und textconv-Helfer, Plan/Goal-Freigaben folgen der Berechtigung der zugehörigen Sitzung, Anmeldedaten-Schlüssel werden vor Audit-Schreibvorgängen geschwärzt, und zerrissene Transkript-Enden lassen Nachrichtenaktualisierungen nicht mehr fehlschlagen.",
      "Windows-Werkzeuge verhalten sich originalgetreuer: PowerShell-Pipeline-Objekte nutzen die Konsolenformatierung, während nativer stderr und Exit-Codes erhalten bleiben, und Read/Edit behalten BOM-markierte UTF-16-LE/BE-Dateien in ihrer ursprünglichen Kodierung und Byte-Reihenfolge.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Kopfzeilen der Leinwand-Projektliste und des Editors reservieren jetzt den Fenstertitelstreifen und brechen bei schmalen Breiten um; Titel, JSON importieren, Workbench öffnen und Neues Video bleiben vollständig sichtbar.",
      "Bildknoten mit Ausgabe bieten jetzt im Inspektor die Aktion Bild-zu-Video-Node an, zusätzlich zum Ableiten aus dem Vorschau-Dialog.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "Neue unendliche Medien-Leinwand: Bilder und Videos aus der Bibliothek auf einer visuellen Fläche anordnen, Prompts in Textnotizen schreiben, Referenzbilder sowie erste/letzte Videoframes verbinden und jede Darstellung als Bibliotheksreferenz behalten.",
      "Boards mit Mehrfachauswahl und Auswahlrahmen, Ausrichten/Verteilen und Fanglinien, benannten Gruppenrahmen zum Einklappen und gemeinsamen Verschieben, Textnotizen, Größenanfassern, Tastaturverschiebung, Knotensuche, Suchen-und-Ersetzen sowie einstufigem Rückgängig/Wiederholen gestalten, das ein erneutes Öffnen überdauert.",
      "Direkt an Leinwandknoten generieren und Auswahlen über den bestehenden Workbench-Dienst einreihen – mit Fortschritt, Wiederholungen, Pause/Fortsetzen, Stopp, Stopp bei Fehler und wartenden Aufträgen, die nach dem erneuten Öffnen pausiert wiederhergestellt werden.",
      "Ergebnisse in einer größeren Vorschau mit Blättern, Öffnen/Speichern/Im Ordner anzeigen/Pfad kopieren, Bildmaßen und Videodauer, Batch-Export mit Knotentiteln sowie JSON-Import, -Zusammenführung und -Export für ganze Boards nutzen.",
      "Leinwanddokumente liegen in host-core Schema v31 mit optimistischer Revisionsprüfung; fehlende Bibliotheksdateien werden zu Platzhaltern, Rückgängig-Verlauf und Warteschlangen pro Leinwand gespeichert und der 500-Knoten-Pfad vermeidet wiederholte lineare Suchen.",
      "Windows-SSH-Hosts können sich per Passwort über einen Askpass-Helfer anmelden, der von der App-Executable ausgeführt wird; das Geheimnis liegt nur in einer kurzlebigen 0600-Datei und erscheint nie in der SSH-Befehlszeile.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "Die Host-Metrikzeile in Connections aktualisiert sich nun alle zehn Sekunden, solange die Verbindung offen ist, sodass Warteschlange, offene Genehmigungen und RSS aktuell bleiben.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Ein Host-weiter Remote-Kill-Switch: `remote-control.disabled` im Datenverzeichnis des Hosts bricht wartende Züge ab, trennt aktive Verbindungen und lehnt neue ab; laufende Züge und lokale Sitzungen laufen weiter. Zum Reaktivieren die Datei löschen.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "Die Connections-Karte zeigt den Betriebs-Snapshot des gepaarten Hosts — Clients, Sitzungen, wartende Züge, offene Genehmigungen und RSS — und leert ihn beim Verbindungsabbruch.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Plugin-Details markieren eine signierte Katalogversion mit einem Signed-Abzeichen und erklären, dass der Host die Signatur vor der Installation prüft.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Marktplatz-Pakete können eine Ed25519-Herausgebersignatur tragen. Der Host prüft sie vor dem Download und pinnt den Herausgeberschlüssel bei der ersten signierten Installation; ein späterer Schlüsselwechsel oder ein unsigniertes Update wird abgelehnt. Schema unverändert.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Remote-Berechtigungsobergrenzen greifen jetzt an der Werkzeugsperre: Der dauerhafte Zug friert den effektiven Modus ein, ein weiterer Wert kann die Ausführung nie erweitern. Schema v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Das Löschen einer Nachricht in einer langen Sitzung bleibt in host-core, statt den restlichen Verlauf gegen das 64-MiB-Limit der Host-Anfrage zu schicken.",
      "Das Projektzeilen-Menü misst seine eigene Höhe vor der Positionierung, damit der letzte Eintrag im Fenster bleibt.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Android-APK-Builds versuchen zuerst Maven-Central-Spiegel, damit ein geteilter CI-Runner das APK nicht durch HTTP 429 verliert.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Plugin-Host-Prozesse laufen jetzt unter dem Node-Berechtigungsmodell: direkte Dateischreibzugriffe, Kindprozesse, Worker und native Addons werden abgelehnt; Fähigkeiten laufen weiter über den Host-Broker.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code und OpenCode streamen ihre Antworten, setzen ihre gespeicherte Sitzung fort und schreiben Input-/Output-/Cache-Verbrauch ins Transcript.",
      "OpenCode liest jetzt den echten Part-Text und die step_finish-Tokenfelder, statt sie zu verwerfen.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code und OpenCode laufen jetzt wie Codex als erstklassige Worktree-Sessions, mit gemeinsamem Transcript, Suche, Export und Stop.",
      "Codex-Antworten werden während des Turns in das Transcript gestreamt; nicht unterstützte CLI-Versionen werden abgelehnt.",
      "Worktrees können ihre Änderungen ohne Commit auf das Projekt anwenden; Konflikte nennen die Dateien und lassen den Checkout zum Beheben stehen.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex ist jetzt eine erstklassige Session-Runtime: Codex-Aufgabe im Worktree anlegen, Thread über Neustarts behalten und beide Seiten jedes Turns im normalen Transcript sehen. Schema v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Codex-Review-Gespräche in Worktrees bleiben nach dem Schließen des Dialogs und einem Neustart erhalten und lassen sich löschen. Sie bleiben vom Haupt-Transcript getrennt.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "Die Codex-Review in Worktrees unterstützt jetzt Rückfragen im selben Thread. Das Gespräch bleibt im Dialog und wird nicht gespeichert.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "Die Worktree-Review kann einen einmaligen, schreibgeschützten Codex-Durchlauf im Checkout starten. Er kann keine Dateien ändern; das Ergebnis bleibt im Dialog.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "Der Worktree-Dialog kann neben Squash auch einen normalen `--no-ff`-Merge-Commit erstellen; Konflikte brechen weiterhin vor dem Projekt-Commit ab.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "Die Einstellungen erkennen installierte Claude-Code-, Codex- und OpenCode-Programme über einen reinen Versions-Handshake; Prompt- und Tool-Pfade bleiben deaktiviert.",
      "Verwaiste Worktree-Metadaten lassen sich ausdrücklich vergessen; die Aktion löscht kein Verzeichnis und verweigert bei wieder sichtbarem Checkout.",
      "Worktree-Basisbranches dürfen Remote-Tracking-Refs wie origin/develop sein; die Merge-Prüfung vergleicht den zugrunde liegenden Branchnamen.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Jedes Projekt kann für isolierte Aufgaben einen lokalen Basisbranch wählen; leer bedeutet den aktuell ausgecheckten Branch, ein unbekannter Branch wird vor dem Schreiben der Sitzung abgelehnt.",
      "Isolierte Sitzungen werden in der Telefonliste und im Drawer mit ihrem Worktree-Branch markiert, ohne Merge- oder Verwerfen-Steuerung.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Kopierte `.env`- und `.env.local`-Dateien landen jetzt in der Worktree-Ausschlussliste, sodass Checkpoint und Squash-Merge sie nicht committen. Der echte Electron-E2E prüft, dass die Datei im Checkout ankommt, aber nicht im Merge-Commit.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Kopiert `.env` und `.env.local` auf ausdrückliche Anfrage aus dem Worktree-Dialog in einen isolierten Task-Checkout. Die feste Liste lehnt Symlinks ab, begrenzt Dateien auf 256 KB und überschreibt keine vorhandene Datei.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "Worktree-Status, Diff, Merge, Discard und Prepare erreichen jetzt den Host-RPC-Handler; vor diesem Fix antwortete die UI nach dem Erstellen des Worktrees mit method not found.",
      "Ein echter Electron-E2E für den Worktree-Ablauf: isolierte Sitzung erstellen, Diff anzeigen, zusammenführen und prüfen, dass der Checkout entfernt wird.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "Die automatische Worktree-Vorbereitung beschränkt sich jetzt auf Node, Cargo und Go; Python-Installer bleiben auf dem manuellen Checkout-Pfad, damit die Ein-Klick-Aktion keinen Build-Backend-Code ausführt.",
      "Ein Projekt kann die Standardeinstellung für isolierte Worktrees erst aktivieren, wenn ein Git-Branch geladen ist; bereits aktivierte Projekte können sie weiterhin deaktivieren.",
      "Der Worktree-Dialog akzeptiert jetzt eine optionale Squash-Commit-Nachricht, statt immer den Host-Standard zu verwenden.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "Neue Aufgaben können in einem separaten Git-Worktree laufen: Diff prüfen, Checkout öffnen, Abhängigkeiten installieren und dann als einen Squash-Commit zusammenführen oder verwerfen.",
      "Ein Projekt kann isolierte Worktrees für neue Aufgaben als Standard setzen; isolierte Sitzungen sind in der Seitenleiste und der Hover-Karte markiert.",
      "Ein frischer Checkout kann Abhängigkeiten aus einer festen Lockfile-Liste installieren, wobei Node-Lifecycle-Skripte deaktiviert bleiben; nicht unterstützte Projekttypen bleiben manuell.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "Der Verbindungshinweis hat jetzt echten Innenabstand: Symbol, Text und Aktionsknopf stehen nicht mehr am Rand.",
      "Die Spur der integrierten Themes bricht jetzt um, statt ihre Bildlaufleiste zu verstecken; jedes Theme bleibt sichtbar und anklickbar, auch in schmalen Fenstern.",
      "Fünf neue integrierte Paletten – Sea Salt, Celadon, Graphite, Dusk und Indigo – bringen das Raster auf zwölf Einträge und füllen die leere Seite der Reihe.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "Die Skill-Bibliothek zählt jetzt jede Nutzung und kann einen Skill archivieren, sperren und anheften, ohne seine Dateien zu verschieben. Eine Sperre blockiert Inhaltsänderungen, ein Archiv nimmt den Skill aus dem aktiven Katalog, und Anheften hält ihn oben.",
      "Jede Änderung an einem Skill behält das vorherige Dokument. Die neue Ein-Schritt-Rücksetzung stellt es wieder her; das Einstellungsmenü bietet diese Aktionen zusammen an.",
      "Skill-Pakete lassen sich sicherer importieren: Erstellen, Ändern, Importieren und Paket-Schreibvorgänge lehnen eingebettete Zugangsdaten ab; JavaScript/TypeScript-Ressourcen werden vor der Annahme auf lokale Ausführung, dynamisches Laden und `process.env` geprüft.",
      "SQLite-Schreibvorgänge warten jetzt mit einem begrenzten Budget; große Backfills setzen nach einem Neustart an der letzten Stelle fort, statt von vorn zu beginnen.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "Eine Antwort, die sich zu wiederholen beginnt, bricht jetzt an der Wiederholung ab. Der nicht wiederholte Teil bleibt im Gesprächsverlauf, und der Zug endet mit einem erneut versuchbaren Fehler, statt das Ausgabebudget bis zum Ende zu verbrauchen.",
      "Bash-Ausgabevorschauen behalten bei einem langen Ergebnis sowohl den Anfang als auch das Ende. Sie schneiden nur an gültigen UTF-8-Grenzen, und die Markierung nennt die Bytes, die innerhalb einer gekürzten Zeile verloren gingen; ein abschließendes Assert-Ergebnis oder ein Fehlermarker wird damit nicht mehr verworfen, obwohl der Hinweis behauptet, es sei nichts weggelassen worden.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "Die Info-Seite des Telefons zeigt wieder genau einen Update-Eintrag. Die Desktop-Zeile wurde dort ebenfalls gerendert, wo electron-updater nicht existiert — sie konnte nur melden, dass dieses Paket keine Updates installieren kann.",
      "Ein Telefon-Update lädt jetzt vor dem Tippen: Das APK landet im Cache, sobald eine neuere Version gefunden wird, und die Installation übergibt nur noch die fertige Datei an den System-Installer.",
      "Ein fehlgeschlagener Download zeigt nicht mehr den Transportfehler. Aus \"download-failed:timeout\" wurde der Satz, den die Zeile für eine unerreichbare Release-Seite schon hatte.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "Zwei weitere Kanäle: Yuanbao und Raft \u2014 beide in beiden Richtungen. Siebenundzwanzig der dreiunddreißig Kandidaten funktionieren jetzt.",
    "Yuanbao spricht protobuf über einen WebSocket: eine Verbindung, ein signierter Handshake, eine Bestätigung für jeden Frame; die Schleife läuft im Host neben der Sendeseite, damit der Draht nur einmal geschrieben wird.",
    "Raft ist der abfragende: der Host zieht einen begrenzten Posteingang, beantwortet das Gefundene und schreibt den Cursor der Charge erst nach der Zustellung fest. Seine Sends sind die einzigen außerhalb des Zustellungsjournals, weil der Dienst keine HTTP-Route zum Senden veröffentlicht.",
    "Ein Startfehler ist behoben, der das ganze Fenster mitnehmen konnte: Main ermittelt sein Verzeichnis selbst, statt sich auf den per-Chunk-Shim des Bundlers zu verlassen, den ein geänderter Chunk-Graph stillschweigend weglassen konnte.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "Zwei weitere Kanäle: BlueBubbles für iMessage über einen Mac und SimpleX über den Daemon, den du betreibst — beide empfangen und senden.",
      "BlueBubbles ist die Brücke, die iMessage-Clients ohnehin nutzen: der Server läuft auf einem in Nachrichten angemeldeten Mac, und dieses Host ist sein Client. Eine Antwort wird als Echo der Brücke erkannt und nie als Befehl zurückgelesen.",
      "SimpleX ist der erste Kanal, der in beiden Richtungen nur über einen WebSocket spricht: der Daemon besitzt die Identität, also gibt es keine öffentliche URL und keine Zugangsdatei zu speichern.",
      "Das Messaging-Kapitel der Einstellungs-Spezifikation sagt jetzt, was ausgeliefert ist — 25 Kanäle, die Signaturverfahren des gemeinsamen Empfängers und die bedingten Sendungen (WeChats 48 Stunden, QQs Monatsgrenze, WhatsApps Erst-schreiben-Regel, Graphs erneuerbare Stunde).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "Zehn neue Kanäle — Feishu, WeCom-Apps, LINE, Twilio-SMS, Google Chat, Microsoft Teams, WhatsApp Cloud, WeChat-Official-Accounts, QQ-Bots und Microsoft Graph — jeweils empfangen und senden.",
      "Ein gemeinsamer Rückruf-Empfänger trägt alle: eine Plattform liefert nur ihre Signaturprüfung und ihre Projektion, sodass Replay-Fenster, dauerhafte Deduplizierung und Body-Limit einmal statt zehnmal geschrieben sind.",
      "Das Microsoft-Graph-Abonnement erneuert sich selbst — es lebt eine Stunde, wird also bei vier Fünfteln verlängert und neu angelegt, wenn die Plattform es als weg meldet.",
      "Jeder Name in der Plattformliste sagt jetzt, was er wirklich tut: die funktionierenden Kanäle lassen sich einrichten, die anderen nennen, was fehlt.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Ein auf dem Telefon geöffnetes Gespräch lässt die Gesprächsliste nicht mehr darüber stehen; das Gespräch deckt die Liste ab, wie es eine tiefere Ebene soll.",
      "Die Telefonansicht rendert Markdown, sodass Überschriften, Listen, Code und Zitate als gesetzter Text erscheinen statt als rohe Rauten und Backticks.",
      "Jedes Gespräch lässt sich auf dem Telefon umbenennen oder löschen; beides läuft auf dem Rechner über session/rename und session/delete, danach wird die Liste neu geladen.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Ein langes Gespräch wird auf dem Telefon jetzt mit den neuesten 200 Nachrichten geladen statt mit dem ganzen Verlauf, weil die HTTP-Schicht endlich Abfrageparameter an die Operation weiterreicht.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "Die beiden Kopplungszeilen stehen wieder in einer Zeile: Feld und Token nehmen den übrigen Platz, die Schaltfläche behält ihre Breite am Zeilenende, und ein langes Token endet mit Auslassungspunkten statt in einer Spalte umbrochener Fragmente.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "Ein Gespräch lässt sich jetzt vom Telefon aus beginnen: die Gesprächsliste eines Rechners hat eine Schaltfläche „Neu“, die die Sitzung dort mit den Modellvorgaben dieses Rechners anlegt.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "Die Kopplungszeilen stehen untereinander: das Gerätenamenfeld hat einen eigenen Rand und ist damit als Feld erkennbar, und die Schaltflächen sitzen am Zeilenende statt hineingequetscht zu werden.",
      "Der Kopplungscode ist 132px groß — vom Telefon neben dem Bildschirm lesbar und klein genug, um die Einstellungen daneben in Ruhe zu lassen.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "Das Telefon aktualisiert sich jetzt selbst. Die Einstellungen fragen die Release-Seite nach dem neuesten Build und laden ihn in den System-Installer, statt dass eine sideloaded Kopie von Hand neu geladen werden muss.",
      "Die Schaltflächen im Remotezugriff behalten ihre Beschriftung in einer Zeile; eine enge Steuerspalte brach die Beschriftung zuvor zwischen den Zeichen um.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "Ein Turn, der auf eine Antwort wartet, fragt jetzt auch auf dem Telefon: die Karte zeigt die Entscheidungen, die dieser Rechner wirklich annimmt, und die Antwort geht direkt an den laufenden Turn zurück.",
      "Eine Antwort ist schon beim Schreiben sichtbar statt erst am Ende als Block, weil das Telefon die laufenden Einträge des Hosts liest und nicht nur das fertige Transkript.",
      "Werkzeugausgaben sind eine leise Zeile mit dem Namen des Werkzeugs, und die Systemnachrichten des Hosts bleiben auf dem Rechner statt als Prosa im Gespräch zu erscheinen.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "Die Remote-Seite auf dem Telefon sind jetzt drei Bildschirme statt einer langen Spalte: die Rechner, die Unterhaltungen eines Rechners und eine Unterhaltung. Zurück geht eine Ebene hoch, nicht hinaus.",
      "Die Kopplung nimmt den Link, den der Rechner kopiert: ein Einfügen trägt Adresse und Token, ein gescannter Code koppelt im selben Tipp, und Adresse plus Token von Hand stehen weiterhin einen Schalter entfernt.",
      "Ein Rechner mit tausenden Unterhaltungen legt nicht mehr alle Zeilen auf einmal aus: das Telefon zeigt den Anfang, filtert beim Tippen und wächst beim Scrollen.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "Der Remotezugriff bleibt über einen Neustart des Rechners hinweg an. Ein eingeschalteter Listener kommt beim Start zurück und versucht es weiter, während das Netz noch hochkommt — statt das Telefon auf einen Port zeigen zu lassen, an dem niemand antwortet.",
      "Die Remote-Seite auf dem Telefon wurde neu gebaut. Ein Rechner ist eine Karte; aufgeklappt listet sie seine Unterhaltungen, und eine geöffnete Unterhaltung zeigt den Verlauf und lässt sich dort fortsetzen.",
      "Ein nicht erreichbarer Rechner sagt jetzt, was zu prüfen ist, statt Portnummern und Millisekunden der Socket-Schicht auszugeben.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "Das Erscheinungsbild-Zentrum ist eine Galerie: Jedes Skin erscheint auf der Fläche, die es tatsächlich malt, und hinter der Auswahl läuft ein lebendiges Hintergrundbild statt eines Standbilds. Bearbeiten, Importieren und Löschen sitzen auf der jeweiligen Karte — kein Skin-Name bleibt mehr im Gedächtnis zu halten.",
      "Ein Live-Hintergrundprojekt darf eine Szene oder eine Webseite sein und wird direkt zum Skin-Hintergrund — aus einem Ordner, aus einem ZIP oder per Drag auf das Fenster. Projekte ohne Standbild bekommen beim Import eines aufgenommen, damit jede Karte die Fläche zeigt, die sie später malt.",
      "Fünf kuratierte Hintergrundbilder liegen bei; die Namen ihrer Urheber stehen daneben.",
      "Die Telefon-App beendet eine lange Antwort im Hintergrund, statt sie beim Umschalten zu verlieren; eine geplante Aufgabe öffnet pünktlich statt Minuten später.",
      "Der erste Start unter Android erklärt sich in drei Bildschirmen: Benachrichtigungen, wach bleiben während eine Aufgabe läuft, genaue Terminzeiten. Jeder Bildschirm zeigt, was das System derzeit erlaubt, und jeder lässt sich überspringen.",
      "Das 千凝-(Fuchs-)Erscheinungsbild wurde zurückgezogen.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Ausgehende Maskierung, standardmäßig aus. Ist sie an, erreicht eine Anfrage, die einen API-Schlüssel, eine Verbindungszeichenfolge oder eine Ausweisnummer tragen würde, das Modell stattdessen mit einem typisierten Platzhalter, und eine Telefonnummer erreicht es als eine andere Nummer derselben Form — es gibt nichts, worauf das Modell reagieren könnte, und der echte Wert wird zurückgesetzt, bevor die Antwort gelesen wird. Eine fehlgeschlagene Umschreibung lässt die Anfrage scheitern, statt sie unmaskiert zu senden.",
      "Die Zeile unter dem Schalter zeigt, wie viele Werte gespeichert sind, und kann sie leeren. Leeren wirkt sofort, lässt sich nicht rückgängig machen und schreibt keine Nachrichten um, die bereits einen Ersatz zeigen.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Drei neue Wege in die Messaging-Schicht, die kein weiterer Chat-Adapter sind. Signal verbindet einen verschlüsselten Kanal, in dem das Produkt entscheidet, wer sprechen darf, nicht der Transport. Ein lokaler Messaging-Endpunkt akzeptiert ein Token, das die gesamte Identität ist, sodass Automatisierung ohne Chat-Client eine Sitzung öffnen kann. Und ein gemeinsamer eingehender Webhook gibt jeder unterstützten Plattform eine öffentliche Adresse, `/webhooks/<platform>`, signiert mit Zeitstempel und Delivery-ID und beantwortet, bevor der Turn beginnt, damit eine langsame Antwort keine Nachricht verliert.",
      "Inline-Visualisierungen: Ein Agent kann ein begrenztes HTML-, SVG-, JSON-, CSV- oder Textartefakt als Karte im Verlauf hinterlassen. Standardmäßig aus, und die Vorschau läuft in einer Sandbox ohne Skripte und ohne Zugriff auf die App. Ein zweiter Schalter erlaubt die Skripte des Artefakts — weiterhin undurchsichtiger Ursprung, weiterhin ohne Netz — und „Als Visualisierung speichern“ macht aus einer fertigen Antwort ein Artefakt, ohne das Modell um eine zweite Fassung zu bitten.",
      "Skills werden jetzt geliefert, nicht nur beworben. Der Katalog ist gruppiert, jede Beschreibung passt in ein Budget von 120 Zeichen, und ein vorsichtiger lexikalischer Abgleich kann höchstens einen Text mit der ersten Nachricht vorladen. Eine Gruppe, deren Mitglieder alle ein nicht konfiguriertes Modell brauchen, fehlt ganz, und `pnpm skills:usage` liest die lokalen Ladezahlen, die aus der nächsten Kürzungsrunde eine Frage von Belegen machen.",
      "Ein Turn gilt nur dann als abgebrochen, wenn der Abbruch angenommen wurde. Ein Abbruch, der warf, zu spät kam oder abgelehnt wurde, meldete den Turn früher als gestoppt, während die Arbeit weiterlief; jetzt folgt der Abschluss der Antwort, und ein fehlgeschlagener Aufruf endet mit eigenem Fehlercode. Eine Sitzung abzubrechen, die die Runtime nicht kennt, meldet nicht mehr Erfolg fürs Nichtstun.",
      "Die gehostete Websuche läuft wieder auf dem 1.4.0-Kernel. pi-ai 1.4.0 hat das Server-Tool des Anbieters entfernt; die Runtime stellt Suchblöcke, ihr Replay und die Adapter-Bindung über öffentliche Hooks wieder her, statt den Adapter zu patchen. Dasselbe Update behebt den Abbruch des Responses-Streams nach dem Terminal-Event und das Zusammenfalten von Denkschritten verschiedener Modelle beim Wiederherstellen einer Sitzung.",
      "Kleinere Korrekturen. Die Frage beim Beenden gehört der App und erscheint jetzt auch aus dem Tray. Ein eigener OpenAI-kompatibler Endpunkt erhält kein `reasoning_effort` mehr, dessen Unterstützung er nie erklärt hat.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-19",
    highlights: [
    "Neun Messaging-Känale verbinden die App jetzt mit echten Diensten, und zwar in beide Richtungen: Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy und E-Mail senden die Antwort eines Turns hinaus und nehmen die nächste Nachricht wieder herein — über einen Transport, den das Produkt tatsächlich spricht, und nicht über einen Webhook, der nur Zusammenfassungen kennt. Ein Geheimnis ist nie Teil eines gespeicherten Datensatzes: es landet unter seiner eigenen Referenz im Secret-Store des Hosts, und einen Kanal abzuschalten löscht seine Konfiguration, lässt das Token aber, wo es war. Die Seite listet alle dreiunddreißig Plattformen, die der Katalog des Produkts abdeckt; die vierundzwanzig, die dieser Build noch nicht fahren kann, sagen, welche Art von Arbeit ihnen fehlt — eine ausgehende Dauerverbindung, ein öffentlicher Callback-Endpunkt, ein Poll- oder Brückenprozess, ein Transport, der gar kein Chatkanal ist, oder eine Freigabe durch die Plattform —, denn „nicht unterstützt“ ohne Grund ist keine Tatsache, mit der ein Nutzer etwas anfangen kann.",
    "Achtzigdrei Skills sind jetzt in die Anwendung eingebaut, vorher waren es drei, und die App findet sie im Ressourcenverzeichnis statt in einer von Hand gepflegten Liste — ein installierter Skill ist damit ein angebotener Skill. Sie decken die Arbeit ab, für die das Produkt wirklich benutzt wird: Dokumente, die jemand Ihnen in die Hand drückt, Bilder und Ton, ein System lesen und herausfinden, warum es bricht, und ein Produkt pflegen, das nicht Sie geschrieben haben. Jeder trägt einen Herkunftshinweis, der in CI geprüft wird, statt übernommenen Text ohne genannte Herkunft.",
    "Eine Remote-Sitzung ist jetzt so vollständig wie eine lokale. Ihr Terminal läuft über das Relay, ihr Arbeitsbereich wird auf dem Host aufgelöst, dem die Dateien gehören, und die Verbindung kommt nach einem Abbruch von selbst zurück: die Sitzungen und Terminals, die beobachtet wurden, werden ab dem Cursor neu abonniert, den jeder Strom selbst hält, statt einen Rückstand abzuspielen, den der Desktop nie hatte. Auch Desktop-Werkzeuge werden in eine Remote-Sitzung weitergeleitet, mit einer bewussten Ablehnung: ein Plugin-Werkzeug, das Arbeitsbereich oder Dateisystem braucht, wird zurückgewiesen, weil die beiden Maschinen sich keines teilen, und der Grund erreicht den Client, statt verschluckt zu werden. Ein fehlgeschlagenes Werkzeug ist ein fehlgeschlagenes Werkzeug und nie ein fehlgeschlagener Turn.",
    "Wer auf eine Sitzung zugreifen darf, ist jetzt eine Tatsache, die der Host durchsetzt, keine Rolle, die ein Aufrufer behaupten kann. Sitzungen tragen einen Eigentümer, und eine sitzungsbezogene Operation wird genau einmal auf dem Pfad geprüft, den jeder Aufrufer teilt: zugelassen wird, wer die Owner-Rolle hält oder dieser Eigentümer ist; eine Sitzung ohne eingetragenen Eigentümer wird über die Owner-Rolle erreicht, sodass sich jede bestehende Sitzung genau wie zuvor verhält. Zwei echte Lücken wurden dabei reproduziert und geschlossen: Turn- und Freigabeoperationen lösten ihre Sitzung aus einem In-Memory-Index auf, der für jede beliebige id Zustand erfand, und ein Terminal-Reattach wurde gegen die Sitzung autorisiert, die der Aufrufer nannte, statt gegen die, zu der das Terminal gehört. Das Remote-Protokoll hat keine Operation, keinen Parameter und keinen Fehlercode dazugewonnen, und die zwei verbleibenden Reste sind als akzeptiert festgehalten, statt als geschlossen zu gelten.",
    "Die Einstellungen beschreiben dieselbe Maschine nicht mehr zweimal. Verbindungen und Remote-Hosts waren zwei Schichten derselben Sache — wo der Agent arbeiten darf, und ob unsere Host-Runtime dort läuft —, also gibt es jetzt eine Karte pro Maschine: ein Hinzufügen-Ablauf, ein Löschen, das benennt, was es entfernt hat, und der Live-Verbindungszustand in derselben Zeile. Cloud-Sync ist aus der Navigation verschwunden, ohne gelöscht zu werden. Die Messaging-Seite ist ihr eigenes Thema und meldet drei Dinge, die aus drei verschiedenen Gründen scheitern — aktiviert, braucht noch Einrichtung, Gateway läuft —, jedes aus gespeichertem Zustand abgeleitet statt aus den anderen gefolgert; genau das verhindert, dass ein Kanal gesund aussieht, weil zufällig die Schleife eines Nachbarn läuft.",
    ],
  },
  {
    version: "0.20.0",
    date: "2026-10-10",
    highlights: [
    "Ein Mediathek-Eintrag nennt jetzt den Anbieter, der ein Bild erzeugt hat, und nicht mehr nur das Modell. Denselben Modellnamen können mehrere Anbieter bedienen, deshalb konnte eine Zeile, die nur „gpt-image-1“ sagte, nicht verraten, aus welchem Abonnement das Bild vor Ihnen stammte, und ein erneuter Lauf war ein Ratespiel. Der Anbieter wird in dem Moment festgehalten, in dem die Anfrage angenommen wird — genau dann ist er tatsächlich bekannt: eine abgelehnte oder fehlgeschlagene Anfrage hält keinen Anbieter fest, weil zu diesem Zeitpunkt keiner aufgelöst wurde. Ältere Zeilen bleiben unberührt und zeigen weiterhin nur das Modell, genau wie zuvor.",
    "Bildzeilen beginnen jetzt mit einer kleinen Kopie des Bildes, statt die Datei in voller Größe zu dekodieren. Diese Kopie in dem Moment zu schreiben, in dem das Bild eintrifft, hält den Verlauf günstig: die Zeile lädt ein 64 Pixel kleines Bild statt eines mehreren Megabyte großen, und die Mediathek zu öffnen heißt nicht länger, jedes Bild in voller Größe zu dekodieren. Die Kopie schreibt derselbe Prozess, der das Bild schreibt, sie landet daneben innerhalb der Mediathek, wird mit ihm entfernt und ist reine Zierde — eine Zeile ohne Kopie fällt einfach auf das Bild selbst zurück.",
    "Eine Clip-Zeile zeigt jetzt ein Bild, und zwar eines aus dem Clip selbst. Ein fertiger Clip hatte gar keines, weil nichts ein Einzelbild auf die Platte legte — obwohl die App eines dekodieren kann, um ihn abzuspielen. Das Einzelbild wird jetzt aufgenommen, wenn der Lauf endet, und neben dem Clip innerhalb der Mediathek aufbewahrt; so verrät ein Blick in den Verlauf ohne Öffnen, welcher Clip welcher ist. Ein Clip ohne Einzelbild behält die schlichte Zeile, die er immer hatte — kein kaputtes Bild, kein Platzhalter.",
    ],
  },
  {
    version: "0.19.0",
    date: "2026-10-09",
    highlights: [
    "Ein Gesprächs-Prompt lässt sich einmal speichern und danach überall wiederverwenden. Jedes neue Gespräch mit derselben Persona neu zu tippen war die Reibung, deshalb trägt der Prompt-Editor jetzt ein Regal gespeicherter Prompts: den bearbeiteten Text benennen und später aus dem Regal auswählen, um den Editor zu füllen — im laufenden oder in einem neuen Gespräch. Das Regal ist bewusst kein zweiter Persona-Geltungsbereich: es legt Quelltext im vorhandenen Schlüssel-Wert-Speicher des Hosts ab, ein ausgewählter Eintrag füllt nur den Entwurf des Dialogs, der dann als Prompt dieses Gesprächs gespeichert wird, und nichts wird je von selbst auf ein Gespräch angewendet.",
    "Eine Neuinstallation folgt dem Systemthema, statt auf einem hellen Desktop dunkel zu öffnen. Ohne gespeicherte Vorgabe folgte die Oberfläche bereits dem Betriebssystem, doch das Standardeinstellungsobjekt des Hosts übergab „dark“, sodass der Rückfall nie griff und eine neue Installation dem Dunkel folgte. Die Vorgabe verlangt jetzt „system“, und das erste Bild liest die Vorgabe des Systems, statt Dunkel fest zu verdrahten; ein heller Desktop blitzt daher nicht mehr die dunkle Fläche auf, bevor etwas gespeichert wurde. Dunkel bleibt die Palette, um die herum die Oberfläche entworfen ist; eine Installation mit bereits gespeichertem Thema bleibt unberührt, was ein Standard eben bedeutet.",
    "Die Mediathek lässt sich verwalten, und ein fehlgeschlagener Render nennt jetzt den Grund. Jede Verlaufszeile trägt ein eigenes Entfernen-Element, der Kopf der Liste trägt Leeren und Ordner öffnen samt der Zahl der Einträge gegen die Obergrenze, und jedes Entfernen wird zweifach bestätigt und landet im Papierkorb des Betriebssystems, statt etwas zu löschen, wofür bezahlt wurde. Ein fehlgeschlagener oder abgebrochener Lauf hält seinen Fehlercode fest und liest sich als Satz statt als leere Zeile, Bildzeilen beginnen mit einem 32-Pixel-Vorschaubild ihres ersten gelungenen Ergebnisses, und keine Zeile verweist mehr auf eine Datei, die nie geschrieben wurde.",
    "Der Entwurf zum Erzeugen übersteht einen Seitenwechsel und einen Neustart. Prompt und Parameter sind die eigene Arbeit, und dieselbe Szene ein zweites Mal zu beschreiben, weil ein Seitenwechsel sie verworfen hat, war ein Verlust, den die App selbst gewählt hatte: der Zustand liegt jetzt im lokalen Speicher neben den übrigen reinen Oberflächenzuständen, ein blockierter oder beschädigter Eintrag liest sich als gar kein Entwurf, statt die Seite am Öffnen zu hindern, und die beiden Fähigkeiten halten getrennte Entwürfe, sodass ein Tab-Wechsel nie den Prompt der einen Seite in die andere trägt.",
    "Ein fertiges Video spielt auf der Seite, auf der es entstanden ist. Die Oberfläche kann keinen Dateipfad lesen, deshalb wird ihr die Mediathek über ein eingeschränktes Asset-Schema ausgeliefert: nur ein Pfad relativ zur Bibliothekswurzel überquert die Grenze, jede Anfrage wird Segment für Segment aufgelöst, wobei `.` und `..` vor dem Zusammenfügen abgelehnt werden, der echte Pfad wird nach dem Auffinden erneut geprüft, damit eine in der Bibliothek platzierte Verknüpfung nicht wieder hinauszeigt, und Byte-Bereiche werden beantwortet, damit Springen funktioniert. Skin- und Plugin-Assets behalten ihre eigenen Schemata.",
    ],
  },
  {
    version: "0.18.1",
    date: "2026-10-08",
    highlights: [
    "Die Seite der Medien-Werkbank wurde in die Seite selbst und die Teilansichten, die sie zusammensetzt, aufgeteilt, damit sie im Modulbudget des Repositorys bleibt. Aussehen und Verhalten sind unverändert.",
    "Die Spezifikationen für Videogenerierung und Medien-Werkbank haben jetzt ihre chinesischen Fassungen und stehen im Spezifikationsindex, der Dokumentations-Check ist damit wieder grün.",
    "Dies ist ein Patch auf 0.18.0, das mit einem fehlschlagenden Dokumentations-Check und einer über dem Budget liegenden Seite ausgeliefert wurde. Installer entstehen ab dieser Version.",
    ],
  },
  {
    version: "0.18.0",
    date: "2026-10-08",
    highlights: [
      "Die Medien-Werkbank erzeugt Bilder und Videos auf einer Seite, ohne dass ein Gespräch begonnen werden muss: Modell wählen, bis zu vier Ergebnisse anfordern, starten.",
      "Die Auflösung bietet eine intelligente Wahl, die gar keine Größe sendet — ein Anbieter kann also keine größere Stufe abrechnen als die gewählte. Seitenverhältnis und Auflösung sind unabhängig, beide können auf die Vorgabe des Anbieters zurückfallen.",
      "Jedes fertige Ergebnis landet in der Medienbibliothek der App: Der Verlauf übersteht einen Neustart, und das Material gehört Ihnen — in den Ergebnissen ansehen, Speichern unter…, oder im Ordner zeigen.",
      "Ein lokaler, OpenAI-kompatibler Server wird als lokal gekennzeichnet, und seine Modelle stehen für Bild und Video bereit. Video nimmt ein erstes und ein letztes Bild, bis zu vier Clips, bis zu 15 Sekunden und Auflösungen bis 4K.",
    ],
  },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Jeder Befehl, den das Eingabefeld aufrufen kann, wird gekennzeichnet — nicht mehr nur Fähigkeiten. Wer `/compact`, einen Plugin-Befehl oder einen Erweiterungsbefehl eintippte, sah im Entwurf nur gewöhnlichen Text und im Verlauf einen unbeschrifteten Chip, sodass ein Befehl, den der Agent ausführen würde, genauso aussah wie ein selbst geschriebener Satz. Entwurfs-Token, Verlaufs-Chip und die Zeile im `/`-Menü tragen jetzt dieselben drei Teile — ein lokalisiertes Typ-Abzeichen, den Titel des Befehls und das exakte `/name` — und jeder Typ hat seine eigene Farbnuance, sodass App-Befehl, Plugin-Befehl, Erweiterungsbefehl, Fähigkeit und Vorlage auf einen Blick zu unterscheiden sind. Eine einzige Beschriftungstabelle speist alle drei Oberflächen, damit derselbe Befehl nicht zwei Kennzeichnungen haben kann.",
          "Die mitgelieferten Fähigkeiten tragen unseren eigenen Namen: `pi-desktop/imagegen` und `pi-desktop/plugin-development` heißen jetzt `qianning/imagegen` und `qianning/plugin-development`. Die id einer Fähigkeit ist zugleich der Slash-Name und steht in bereits gesendeten Turns, daher lösen beide weiterhin auf — der Katalog listet nur den aktuellen, eine ältere id bleibt ein Nachschlage-Alias, und ein vor der Umbenennung gesendeter Turn wird weiterhin korrekt gekennzeichnet.",
          "Erstanbieter-Befehle werden in der Sprache der Oberfläche benannt, nicht mit den englischen Zeichenketten des Hosts: `/new`, `/compact`, `/agent-mode`, `/plan-mode` und `/goal-mode` zeigen einen lokalisierten Titel, und ihre Kategorie liest sich als lokalisiertes `Sitzung` / `Session`. Ein Titel, der nur den Befehlsnamen wiederholt, wird einmal gedruckt, und ein aufgeklappter Vorlagen-Text, dessen Inhalt Prompt-Text und kein Slash-Name ist, behält seinen einfachen umbrechenden Chip.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "Ein mitten im Satz aufgerufener Skill ist ein Skill. `继续/qn-novel-write` — ohne Leerzeichen vor dem Schrägstrich — sah aus wie gewöhnlicher Text, das Befehlsmenü öffnete sich nie, und der Beitrag ging als Prosa hinaus; Menü, Entwurf und die Auswertung beim Senden entschieden jeweils selbst, was als Befehl zählt. Jetzt beantwortet eine einzige Regel diese Frage überall: Ein Schrägstrich an beliebiger Stelle im Entwurf ist ein Befehl, chinesische und Vollbreite-Zeichen beenden das Wort davor, eine URL (`https://…`), ein Windows-Laufwerkspfad und ein `@path` bleiben gewöhnlicher Text, und ein längerer Skill-Name gewinnt weiterhin gegen ein kürzeres Präfix. Ein aufgerufener Skill wird im Entwurf als eigenes Token gezeichnet — lokalisiertes Abzeichen, Skill-Titel, exakt der `/name` — und nach dem Senden im Verlauf genauso gekennzeichnet.",
          "Das Beenden der App und die Frage beim Schließen eines Fensters öffnen kein natives Meldungsfenster mehr, das nichts mit dem Produkt zu tun hat. Beide Fragen richten sich jetzt an das laufende Fenster und werden mit der eigenen Dialogfläche des Produkts gezeichnet — abgerundete Karte, Marken-Schaltfläche zum Bestätigen, Abbrechen als sichere Voreinstellung — und der native Dialog bleibt der Rückfall, wann immer kein sichtbares Fenster antworten kann: kein Fenster, zerstörter Inhalt, eine automatisierte Sonde, ein verborgenes oder minimiertes Fenster, ein fehlgeschlagener Versand oder zwanzig Sekunden Stille; danach wird die Karte in der App zurückgezogen, damit eine bereits übernommene Frage nicht durch einen leeren Klick beantwortet wird. Nur das Hauptfenster darf eine Anfrage abschließen, damit eine veraltete Antwort die App nicht beenden kann.",
          "Eine Sitzung, die nur einen Teil einer seriellen Aufgabe delegiert hat, stellt sich nicht mehr selbst ab. Das Warten war bereits nicht blockierend, aber der Agent verhielt sich, als wäre es das: Er hielt an, bis der Delegierte Bericht erstattete, sodass ein lang laufender Subagent wie eine hängende Sitzung wirkte. Die Delegationsregeln verlangen jetzt, dass er den Rest der Anfrage weiter vorantreibt, nur dort wartet, wo sein nächster Schritt wirklich von diesem Bericht abhängt, und einen Subagenten über die Aufgabenliste prüft, statt auf ihn zu warten.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "Unter Windows weist sich ein Entwicklungsstart jetzt mit einer eigenen App-ID aus statt mit der der installierten App: Eine Quellcode-Kopie kann der installierten `QianNing Agent` damit nicht mehr die Taskleisten-Schaltfläche und das Symbol wegnehmen.",
          "Wartungsversion: Der Testläufer des Arbeitsbereichs führt die Suiten aller Pakete aus und meldet alle Fehler, statt beim ersten abzubrechen, und die Suiten für Prozess-Lebenszyklus und Streaming-Checkpoints warten auf tatsächlichen Zustand statt auf ein festes Zeitbudget — ein ausgelasteter Rechner meldet dadurch keine Fehler mehr, die es nicht gibt.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "Das Produkt heißt in jeder Sprache und jedem Gebietsschema `QianNing Agent`. `千凝` ist die Entwicklerin — die Person, deren Pseudonym `QianNing` lautet — und benennt zugleich zwei Funktionen, die ihre Namen behalten: den Desktop-Begleiter `千凝狐` / `QianNing Fox` und das Standardthema `千凝主题`.",
          "Der eingebaute Prompt stellt den Agenten jetzt als allgemeinen Agenten vor, der auf Ihrem eigenen Rechner läuft — Dateien lesen und schreiben, Befehle ausführen, Seiten abrufen, mit Dokumenten und Daten arbeiten — statt als Coding-Agenten, und nie als etwas, das in einer anderen Anwendung lebt.",
          "Ein neuer Abschnitt `## Scope` steht am Anfang des eingebauten Prompts, damit der Agent seinen Bereich nicht mehr auf das Programmieren verengt; `## Following the codebase` gilt nur noch, wenn die Arbeit tatsächlich eine Codebasis betrifft.",
          "`## Verification` verlangt die echte Sache — ausführen, das Geschriebene öffnen, das Ergebnis zurücklesen — statt einen Build oder einen Test als einzigen gültigen Beleg zu behandeln.",
          "Die READMEs und die chinesische Dokumentation nennen das Produkt durchgängig `QianNing Agent`, und die Abschnittsliste des eingebauten Prompts wurde von sechs auf sieben Abschnitte korrigiert.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "Der eingebaute Systemprompt ist jetzt in sechs benannte Abschnitte gegliedert — Arbeitsvereinbarung, Ton und Format, dem Codebase folgen, Werkzeugnutzung, Sicherheit und Verifikation — statt in einen flachen Regelblock: Antworten beginnen mit dem Ergebnis, Codestellen stehen als klickbares `path/to/file.ts:42`, und der Agent soll mit einem echten Befehl verifizieren statt aus einem Diff auf Erfolg zu schließen.",
          "Jede Sitzung trägt die Produktidentität, ob mit eingebauter oder eigener Persona: Schreibt der Agent auf Chinesisch, nutzt er 千凝 und transliteriert den lateinischen Namen nie; Code, Bezeichner, Kommentare und Commit-Nachrichten bleiben englisch.",
          "Die eigenen Fähigkeitswerkzeuge des Hosts erreichen jetzt das Modell: `Computer` und `Connection` werden vor jedem Prompt aus dem Katalog des Hosts gespiegelt, sodass der Schalter in den Einstellungen schon bei der nächsten Nachricht greift statt erst in der nächsten Sitzung; im Plan- und Goal-Modus bleiben sie ausschließlich lesend.",
          "Die Verbindungs-Karte in den Einstellungen hat eine Ziel-Zeile bekommen, die direkt zur Verbindungsseite springt, und der Schalter für den Agenten-Zugriff heißt jetzt so, wie er tatsächlich wirkt.",
          "Das Durchsuchen des Projektstamms funktioniert unter Windows wieder: die Prüfung auf den Wurzelpfad hatte ein `/` fest verdrahtet und lehnte dadurch jedes Unterverzeichnis ab; jetzt gelten die Trennzeichen- und Groß-/Kleinschreibungsregeln der Plattform.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Gespeicherte SSH-Ziele haben endlich einen richtigen Editor: die Seite scrollt wieder, der Dialog ist deckend, und die drei Zugangswege — die System-ssh-Konfiguration, eine Schlüsseldatei oder ein gespeichertes Passwort — stehen nebeneinander zur Wahl.",
          "Eine Schlüsseldatei wird über einen nativen Dialog gewählt, und der Editor zeigt nur ihren Namen: der gespeicherte Pfad erscheint nie auf dem Bildschirm, und ein Wert mit Schlüsselmaterial wird vor dem Speichern abgelehnt.",
          "Die Verbindungs-Standardwerte sind mit den Grenzen des Hosts vorbelegt (60 000 ms Timeout, 256 KiB Ausgabe, 64 KiB Stream); ein geleertes Feld fällt auf den Standard zurück, statt den Speichervorgang scheitern zu lassen.",
          "Delegationen zeigen ihr Gesicht: die Task-Zeile tickt die verstrichene Zeit hoch und nennt das Modell, auf dem sie läuft; über dem Composer listet ein Streifen jeden noch arbeitenden Subagenten auf — ein Klick auf eine Zeile springt zu deren Karte.",
          "Endet der Turn des Haupt-Agenten, während Subagenten noch arbeiten, werden ihre fertigen Berichte automatisch zugestellt und der Agent nimmt seine Arbeit wieder auf (resume-after-idle).",
        ],
      },
  {
    version: "0.16.2",
    date: "2026-10-05",
    highlights: [
      "Gespeicherte SSH-Ziele: die App auf einen Host richten, den Hostschlüssel sehen, bevor irgendetwas an ihn gesendet wird, und den Agent dort Befehle ausführen lassen — der Agent kann selbst nie eine Verbindung herstellen oder erweitern, und jeder Befehl, den er ausführt, wird in einem Prüfprotokoll festgehalten.",
      "Die Desktop-Steuerung ist standardmäßig ausgeschaltet: das Bildschirmlesen und das Bewegen des Zeigers bleiben nicht verfügbar, bis Sie beides in den Einstellungen einschalten, und jedes von beiden meldet seinen eigenen Fehlercode, wenn die Plattform es ablehnt.",
      "Die Nutzungsansicht liest Ihre Ausgaben nach Projekt, nach Kalenderzeitraum und danach, was als Nächstes erwartet wird, und das Budget eines Monats lässt sich jetzt im selben Dashboard begrenzen.",
      "Über MCP installierte Tools fragen jetzt vor der Ausführung um Freigabe, so wie es Shell- und Datei-Tools bereits tun.",
      "Im Chat-Verlauf verschiebt eine im Stream eintreffende Antwort das Layout nicht mehr, während sie gerendert wird, ein erneut gesendeter oder bearbeiteter Prompt gleicht sich mit dem bereits angezeigten ab, statt doppelt zu erscheinen, und Kopien einer Sitzung werden zu einem einzigen Eintrag zusammengefasst.",
    ],
  },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Menüs und Auswahlfelder, die sich aus einer Schaltfläche öffnen, wachsen jetzt aus dieser Schaltfläche heraus: die Einstellungsmenüs, das Projekt- und das Plugin-Menü sowie die Modell- und Denk-Auswahl des Eingabefelds skalieren aus der Ecke, die der auslösenden Schaltfläche am nächsten liegt — egal, wo sie auf dem Bildschirm steht.",
      "Ein Fingertipp lässt keinen Hover-Highlight mehr an sich hängen, und kompakte Bedienelemente senken sich beim Drücken leicht ab und federn beim Loslassen zurück.",
      "Wenn Ihr System reduzierte Bewegung verlangt, befolgt die App das jetzt überall: die letzten Schleifenanimationen — der Glanz des Maskottchens, Aufnahmepunkt und Spinner der Spracherkennung, ein Warnblinken, die Neulade-Ringe und ein Beschäftigt-Schalter — halten an, statt in jedem Frame neu zu zeichnen.",
      "Ein Schritt der Erststart-Checkliste setzt sein Häkchen jetzt mit einem kleinen Hof an seinen Platz, und eine fertige Checkliste blendet sich aus, statt zu verschwinden.",
      "Im dunklen Design liest sich die Modus-Pille des Eingabefelds nicht länger eine Stufe dunkler als die Symbolschaltfläche daneben.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "Im hellen Design ist der deaktivierte Senden-Knopf jetzt als deaktiviert erkennbar — bisher sah er exakt aus wie der aktive, sodass nicht zu erkennen war, ob eine Nachricht gesendet werden kann.",
      "Das Eingabefeld hebt sich jetzt an und vertieft seinen Schatten, während Sie darin tippen — in hellem wie dunklem Design; dieser fokussierte Zustand hatte nie den Bildschirm erreicht.",
      "Die Modus-Pille und die Symbolschaltflächen der Eingabeleiste werden beim Überfahren heller, in beiden Designs, statt ihre Ruhefarbe zu behalten.",
      "Die Nutzungsdiagramme geben jeder Reihe eine eigene Farbe und der Legende die Summe und den Anteil jedes Zeitraums, sodass Eingabe, Ausgabe und Cache auf einen Blick statt nur über die Linienstärke zu unterscheiden sind.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "Die Heute-Ansicht der Nutzungsseite zeigt den Tag jetzt stundenweise statt als einzelnen Punkt: eine Kurve über Ihre aktiven Stunden mit Achsenwerten, Spitzenmarkierung und einer Anzeige, die dem Zeiger folgt, dazu die genauen Zahlen des jeweiligen Zeitraums.",
      "Hat ein Zeitraum nur einen einzigen Balken zu zeichnen, wird dessen Zusammensetzung gezeigt statt eines leeren Rahmens mit einem Punkt — Eingabe, Ausgabe, Cache-Schreiben und Cache-Lesen, jeweils mit Anzahl und Anteil.",
      "Eine Antwort, die abbricht, weil das Ausgabelimit des Modells mit Reasoning gefüllt wurde, sagt das jetzt und nennt dieses Limit — statt einen erneuten Versuch vorzuschlagen, der am Ergebnis nichts ändern kann.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "macOS-Builds können wieder nach Updates suchen: Die Veröffentlichung enthält jetzt die eine `latest-mac.yml`, die electron-updater auf jedem Mac anfragt und die frühere Releases ausließen.",
      "Ein Mac, der noch auf 0.15.14 läuft, muss diese Version einmal von Hand installieren; danach kommen Updates in der App an, wie bereits unter Windows und Linux.",
      "Der Hinweis zu Updates in den Einstellungen erscheint jetzt nur noch in Entwicklungs-Builds und erklärt, dass es nichts zu prüfen gibt, statt den Eindruck zu erwecken, die veröffentlichte App hätte Updates abgeschaltet.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "In installierten Builds funktioniert die Software-Aktualisierung wieder: Die App prüft im Hintergrund die GitHub-Releases dieses Repositories, lädt die nächste Version herunter und installiert sie beim Neustart.",
      "Portable-, ZIP- und deb-Installationen melden weiterhin nur und öffnen die Release-Seite; die Update-Methode in den Einstellungen wählt zwischen Herunterladen-und-Installieren und nur Prüfen.",
    ],
  },

  {
    "version": "0.15.13",
    "date": "2026-10-03",
    "highlights": [
      "„Verbindung testen“ prüft jetzt dieselbe Route, die ein echter Turn nutzt – ein Anbieter, dessen Modellliste lädt, dessen Chat-Anfragen aber abgelehnt werden, meldet nicht länger grün.",
      "Antwortet ein CDN oder WAF vor dem Anbieter mit seiner eigenen Sperrseite, wird jetzt eine Edge-Sperre gemeldet, statt den API-Schlüssel zu beschuldigen.",
    ],
  },

  {
    "version": "0.15.12",
    "date": "2026-10-02",
    "highlights": [
      "Ein fehlgeschlagener oder abgebrochener Zug behält den bereits gestreamten Text, die Überlegungen und die Werkzeugschritte, statt leer zusammenzuklappen, und seine Kopfzeile liest sich als unterbrochen.",
      "Der Wiederholungsstatus zeigt während der Wartezeit die verbleibende Dauer und meldet danach den laufenden Versuch, statt bei \"in 0 s\" stehen zu bleiben.",
    ],
  },

  {
    "version": "0.15.11",
    "date": "2026-10-02",
    "highlights": [
      "Links in deinen eigenen Nachrichten lassen sich jetzt markieren und kopieren.",
      "Das Fenster kann auf 800×560 verkleinert werden und wird stets auf die Bildschirmgröße begrenzt, auch bei hoher Anzeigeskalierung.",
      "Dateipfade im Chatverlauf werden jetzt vollständig aufgelöst, und ein fehlendes Read/Write/Edit-Ziel meldet einen klaren \"Datei nicht gefunden\"-Fehler.",
    ],
  },

  {
    "version": "0.15.10",
    "date": "2026-09-28",
    "highlights": [
      "Marketplace-Plugins werden jetzt in zufälliger statt alphabetischer Reihenfolge angezeigt.",
      "Die Modellauswahl im Eingabefeld ist jetzt ein zweispaltiger Browser mit Favoriten, zuletzt verwendeten Modellen, Fähigkeitsfiltern und anbieterübergreifender Suche.",
      "Speichere jeden Entwurf als Schnell-Prompt, füge ihn mit einem Klick über dem Eingabefeld wieder ein und exportiere oder importiere deine Prompt-Sammlung zum Teilen.",
      "Fasse ein langes Gespräch zusammen und starte daraus einen neuen Chat – die Zusammenfassung wird zur Durchsicht in das neue Eingabefeld vorausgefüllt, und die Zusammenfassung eines Projektgesprächs bleibt in diesem Projekt.",
    ],
  },

  {
    "version": "0.15.9",
    "date": "2026-09-27",
    "highlights": [
      "Entfernt veraltete Hilfsdateien für den ersten Start aus macOS-DMG- und ZIP-Paketen.",
    ],
  },

  {
    "version": "0.15.6",
    "date": "2026-09-23",
    "highlights": [
      "Native Suche direkt in bestehenden DeepSeek-, xAI- und OpenAI-Diensten aktivieren, ohne gespeicherte Verbindungen zu ändern.",
      "Unterstützung für GPT-6 Astra, Sol und Luna in den OpenAI- und ChatGPT/Codex-Modellkatalogen.",
    ],
  },

  {
    "version": "0.15.5",
    "date": "2026-09-23",
    "highlights": [
      "Unterstützung für GPT-6 Astra, Sol und Luna in den OpenAI- und ChatGPT/Codex-Modellkatalogen.",
    ],
  },

  {
    "version": "0.15.2",
    "date": "2026-09-21",
    "highlights": [
      "Bilder im Chat generieren und bearbeiten, ein Bildmodell wählen und mit dem integrierten imagegen-Skill Stapel erstellen.",
      "Werkzeugaktivitäten folgen der Gesprächsbreite; lange Aktivitätsnamen werden sauber begrenzt.",
      "Dateianhänge aus dem Einfügen bleiben erhalten, auch wenn der Vorgang nach einem Sitzungswechsel endet.",
      "Das ausgewählte Standardmodell bleibt beim Bearbeiten von Anbietern erhalten und fällt sicher zurück, wenn es entfernt wird.",
      "Verschachtelte Denk- und Werkzeugaktivitäten lassen sich leichter lesen, navigieren und wiederherstellen.",
      "Composer-Layouts, Reasoning-Steuerung und die Theme-Konsistenz im Arbeitsbereich wurden verbessert.",
      "Optionale Einstellung, Netzwerk- und vorübergehende Anbieterfehler bis zum Erfolg zu wiederholen.",
    ],
  },

  {
    "version": "0.15.1",
    "date": "2026-09-19",
    "highlights": [
      "Remote-Hosts lassen sich in den Einstellungen per SSH koppeln und verwalten, inklusive Passwort-Login, Installation und erneuter Verbindung beim Start.",
      "Prompt-Enhancement (Vorlage, Modell und Reasoning) wird in der KI-Einstellungskarte konfiguriert.",
      "Ausgewählte Modelle lassen sich per Drag-and-Drop umordnen; eine Stufe „Thinking weglassen“ sendet keine Anbieter-Überschreibung.",
      "Die Seitenleiste lässt sich vergrößern oder einklappen; ein Doppelklick stellt die Standardbreite von Seitenleiste oder Panel wieder her.",
      "Projekte werden in einem gruppierten Archiv mit Inspektor verwaltet; der Import hat pro Art eine eigene Werkbank.",
      "Skills und MCP-Server anderer Agent-Tools lassen sich scannen und gesammelt importieren.",
      "Das macOS-Menüleisten-Extra bleibt auf einem nativen Statusitem, mit begrenzten Tray-Sitzungs-Shortcuts.",
      "Offizielle macOS-Builds sind signiert und notariell beglaubigt und unterstützen In-App-Updates.",
      "Die signierte macOS-DMG ist eine Zwei-Symbol-Installation; der Hinweis für unsignierte Starts bleibt nur im ZIP.",
      "Review öffnet sich nur auf ausdrückliche Aktion; das Öffnen einer Sitzung landet bei der neuesten Runde.",
      "Eine blockierte Sendewarteschlange wird wiederhergestellt, gefälschte Steering-Origins werden ignoriert.",
    ],
  },

  {
    "version": "0.15.0",
    "date": "2026-09-17",
    "highlights": [
      "Warteschlangen-Prompts lassen sich umordnen, bearbeiten, sperren und als Nächstes senden.",
      "Beim Erstellen eines Projekts lässt sich ein Git-Repository klonen.",
      "Die Inhaltsbreite der Unterhaltung lässt sich in der Chat-Spalte ziehen.",
      "Fehler bei der Skill-Markt-Installation zeigen einen Retry statt eines toten Buttons.",
      "Von Plugins deklarierte Anbieter erscheinen als native Zeilen, inklusive API-Keys und vertrauenswürdiger Custom-Agents.",
      "Plugins können Echtzeitverbindungen, globale Shortcuts, Fähigkeitsrechte und einen offiziellen Kanal mit Backups nutzen.",
      "Plugins können Theme-Variablen, Theme-Assets und ein transparentes schwebendes Widget registrieren.",
      "Ein Projekt wird zusammen mit seinen eigenen Sitzungen gelöscht, nach einer zweiten Bestätigung.",
      "Subagenten erhalten eine geordnete Modell-Fallback-Liste; abgeschlossene laufen in derselben Task-Karte weiter; mitgelieferte Builtins lassen sich in den Einstellungen schalten.",
      "Dateiverweise in Tool-Zeilen öffnen die passende Ansicht; das Aufklappen hält die Leseposition; Plan-Freigabe-Hover ist undurchsichtig.",
    ],
  },

  {
    "version": "0.14.9",
    "date": "2026-09-17",
    "highlights": [
      "Warteschlangen-Prompts lassen sich umordnen, bearbeiten, sperren und als Nächstes senden.",
      "Beim Erstellen eines Projekts lässt sich ein Git-Repository klonen.",
      "Die Inhaltsbreite der Unterhaltung lässt sich in der Chat-Spalte ziehen.",
      "Fehler bei der Skill-Markt-Installation zeigen einen Retry statt eines toten Buttons.",
      "Von Plugins deklarierte Anbieter erscheinen als native Zeilen, inklusive API-Keys und vertrauenswürdiger Custom-Agents.",
      "Plugins können Echtzeitverbindungen, globale Shortcuts, Fähigkeitsrechte und einen offiziellen Kanal mit Backups nutzen.",
      "Plugins können Theme-Variablen, Theme-Assets und ein transparentes schwebendes Widget registrieren.",
      "Ein Projekt wird zusammen mit seinen eigenen Sitzungen gelöscht, nach einer zweiten Bestätigung.",
      "Subagenten erhalten eine geordnete Modell-Fallback-Liste; mitgelieferte Builtins lassen sich in den Einstellungen schalten.",
      "Dateiverweise in Tool-Zeilen öffnen die passende Ansicht; das Aufklappen hält die Leseposition; Plan-Freigabe-Hover ist undurchsichtig.",
    ],
  },


  {
    "version": "0.14.8",
    "date": "2026-09-14",
    "highlights": [
      "Durchsuchen und installieren Sie MCP-Server aus der offiziellen Registry und benutzerdefinierten Quellen im MCP-Markt.",
      "Durchsuchen und installieren Sie Skills aus kuratierten und GitHub-Quellen im Skill-Markt, mit öffentlichem HTTPS und Größenbegrenzung.",
      "Liefert die Dateiansicht als mitgeliefertes File-Manager-Plugin; gebündelte Plugins können Marktplatz-Updates behalten.",
      "Fügt einen Vorschau-Modus für das Arbeitspanel hinzu, hebt die Chat-Spalte auf mindestens 450px und priorisiert MainChat im Dreispalten-Layout.",
      "Findet unabhängige Sitzungen, sendet host-eigene Kollaborationsnachrichten und öffnet Kollaborationslinks.",
      "Subagenten können Eltern-Tools erben, mitgelieferte Builtins erscheinen in den Einstellungen, ein UI-Designer-Builtin kommt hinzu, und das Erstellen zeigt einen eigenen Status.",
      "Steuert einen laufenden Turn mit Alt+Enter und öffnet eingefügte Textdateien im Composer zum Bearbeiten.",
      "Gestaltet die Projekterstellung neu: Mehrordner-Arbeitsbereiche, projekteigene Memory und visueller Memory-Editor.",
      "Installiert deklarierte Abhängigkeiten und Skills aus importierten pi-Paketen hinter einer host-eigenen Sicherheitsgrenze.",
      "Fügt Vorgabe-Chips für Kontextfenster und Max-Output hinzu, zeigt Read-Zeilenbereiche auf Tool-Chips und hält den Kontext nach fehlgeschlagener Kompaktierung wiederherstellbar.",
    ],
  },
  {
    "version": "0.14.6",
    "date": "2026-09-10",
    "highlights": [
      "Warnt, wenn diese Version älter ist als Ihre lokalen Daten oder die Intel-Version auf Apple Silicon läuft, statt stumm zu scheitern.",
      "Fügt eine lokale MCP-Desktop-Steuerebene hinzu; geprüfte Plugins steuern den Desktop nur nach nativer Zustimmung.",
      "Fügt Subagent-Vorlagen, eine anbietergebundene Modellauswahl und die effektive Denkstufe auf Delegationskarten hinzu.",
      "Konfigurierte Modelle mit Alias versehen, Modell-IDs kopieren und das modell-eigene Wire-API vor dem Anbieterstil bevorzugen.",
      "Ersetzt textuelles Edit-Matching durch zeilenverankerte Operationen mit fehlerspezifischen Wiederherstellungshinweisen.",
      "Wiederholt Anbieteranfragen bis zu zehnmal mit sichtbarem Countdown und setzt autonome Fortschrittsrunden fort.",
      "Neu gestalteter macOS-Installer, portable Windows-Exe und Linux-RPM-Paket, GNOME-Tray- und Dock-Symbole wiederhergestellt.",
      "Konversations-IDs kopieren und Sitzungsordner aus der Seitenleiste öffnen, mit lokalisierten Tooltips für Symbolaktionen.",
      "Zeigt Live-Prozessstatus und ruhige Intervalle in der Aktivitätszeile und fügt einen fixierten Arbeitsbereich-Umschalter hinzu.",
      "Erzwingt Ignore-Regeln im Arbeitsbereich, löst hängende Symlinks auf und prüft Plugin-Netzwerkausgang bei jeder Umleitung neu.",
      "Beachtet Proxy-Bypass-Regeln, behält eingefügte Private-Use-Glyphen und lädt Dateivorschauen ohne den Editor zu blockieren.",
    ],
  },
  {
    "version": "0.14.5",
    "date": "2026-09-09",
    "highlights": [
      "Kennzeichnen Sie jedes macOS-DMG und jede ZIP-Datei mit der nativen arm64- oder x64-Architektur."
    ]
  },
  {
    "version": "0.14.4",
    "date": "2026-09-09",
    "highlights": [
      "Fügen Sie begrenzte Bereichslesevorgänge für große Dateien und an echte Zieh-und-Ablegen-Gesten gebundene Dateifreigaben für Plugins hinzu.",
      "Verlangen Sie für macOS-Signierung und Notarisierung eine ausdrückliche Aktivierung und liefern Sie Hinweise zum Öffnen vertrauenswürdiger unsignierter Builds."
    ]
  },
  {
    "version": "0.14.3",
    "date": "2026-09-09",
    "highlights": [
      "Kennzeichnen Sie Intel-macOS-Downloads eindeutig, damit die Architektur des Installationsprogramms klar erkennbar ist."
    ]
  },
  {
    "version": "0.14.2",
    "date": "2026-09-08",
    "highlights": [
      "Fügen Sie einen Kontextverbrauch-Inspektor hinzu, der dem ausgewählten Modell folgt und Hinweise zur Komprimierung anzeigt.",
      "Verbessern Sie die Anbieter- und Modelleinstellungen mit durchsuchbarer Auswahl, Sammelaktionen und klareren Abruffehlern.",
      "Fassen Sie Sitzungstitel automatisch zusammen und erlauben Sie dauerhafte Projektnamen.",
      "Überarbeiten Sie das Subagent-Seitenpanel mit Live-Status, kompakten Aufgabenblasen, Modellinformationen und Navigation zur neuesten Ausgabe.",
      "Senden Sie native Benachrichtigungen für interaktive Fragen und Freigaben, während normale Abschlüsse aus dem Posteingang fernbleiben.",
      "Fügen Sie eine koreanische Oberflächenlokalisierung hinzu und verbessern Sie lokalisierte Einstellungen, Zwischenablageverlauf und sichere Links.",
    ]
  },
  {
    "version": "0.14.1",
    "date": "2026-09-08",
    "highlights": [
      "Ermöglichen Sie die Vererbung des Elternmodells für Subagenten, wenn kein Delegationsmodell konfiguriert ist.",
      "Verhindern Sie, dass zurückgegebene IDs des Elternmodells fälschlich als nicht verfügbare Delegationsmodelle abgelehnt werden.",
    ]
  },
  {
    "version": "0.14.0",
    "date": "2026-09-08",
    "highlights": [
      "Konfigurieren Sie ausgehende HTTP-Proxys pro Anbieter, einschließlich Validierung und klarer Behandlung nicht unterstützter SOCKS4-Anmeldedaten.",
      "Importieren Sie Anbieterprofile und Modellkonfigurationen aus CC Switch und lokalen Agentenspeichern.",
      "Fügen Sie benutzerdefinierte Anbieter-Header und User-Agent-Einstellungen sowie ein MiniMax-Voreinstellung hinzu, mit klareren Fehlern beim Abruf von Modellen.",
      "Hängen Sie Dateien über den einheitlichen Dateiauswahldialog an, mit Kopien im Sitzungsspeicher und Unterstützung für Inline-Bilder.",
      "Fügen Sie die Benutzeroberflächen für traditionelles Chinesisch, Deutsch, Spanisch und Französisch sowie durchsuchbare Erscheinungsbild- und Anbietereinstellungen hinzu.",
      "Passen Sie Leseschriftgrößen, Typografie und Symbole einheitlich an und zeigen Sie das ausgewählte Subagent-Modell in Delegationskarten an.",
    ]
  },
  {
    "version": "0.13.11",
    "date": "2026-09-07",
    "highlights": [
      "Ermöglichen Sie Plugins, Modelle aufzulisten, den Sitzungskontext während der Übertragung zu lesen und hosteigene Vervollständigungen anzufordern, ohne Anmeldeinformationen zu erhalten."
    ]
  },
  {
    "version": "0.13.10",
    "date": "2026-09-07",
    "highlights": [
      "Bestätigen Sie vor dem Beenden (Befehl+Q, Taskleiste oder Menü), um versehentlichen Datenverlust zu verhindern."
    ]
  },
  {
    "version": "0.13.9",
    "date": "2026-09-06",
    "highlights": [
      "Versionssprung für die Release-Infrastruktur."
    ]
  },
  {
    "version": "0.13.8",
    "date": "2026-09-06",
    "highlights": [
      "Suchen Sie nach Projektdateien, einschließlich Bildern, zeigen Sie eine Vorschau an und öffnen Sie sie dann mit der Standard-App auf einer speziellen Viewer-Seite.",
      "Führen Sie den Work-Panel-Browser als gebündeltes Plugin aus, mit der gleichen Isolation wie andere Plugin-Ansichten.",
      "Behalten Sie die @-Datei-Chips nach der Eingabetaste bei und aktivieren Sie den Modus-Chip während der Planung.",
      "Öffnen Sie nur http(s)- und Mailto-Links aus Chat, Plugins und Vorschauen."
    ]
  },
  {
    "version": "0.13.7",
    "date": "2026-09-06",
    "highlights": [
      "Behalten Sie abgeschlossene KI-Antworten nach dem Neustart bei, anstatt nur die Benutzernachrichten anzuzeigen.",
      "Lassen Sie Hintergrund-Subagenten laufen, bis Sie sie stoppen oder der übergeordnete Agent sie stoppt.",
      "Lassen Sie den Agenten ein Bash-Timeout von bis zu sechs Stunden wählen, damit lange Jobs nicht nach 60 Sekunden beendet werden."
    ]
  },
  {
    "version": "0.13.6",
    "date": "2026-09-06",
    "highlights": [
      "Passen Sie die Größe der Benutzernachrichten in eingefügte Dateien an ihren Inhalt an, anstatt sie über den gesamten Thread zu verteilen."
    ]
  },
  {
    "version": "0.13.5",
    "date": "2026-09-06",
    "highlights": [
      "Entfernen Sie den A2A-Broker und die Peer-to-Peer-Konversationstools.",
      "Behebung von Agent-Laufzeittests, die nach der A2A-Entfernung fehlschlugen."
    ]
  },
  {
    "version": "0.13.4",
    "date": "2026-09-05",
    "highlights": [
      "Fügen Sie Türkisch und eine durchsuchbare Sprachauswahl unter Einstellungen → Allgemein hinzu.",
      "Machen Sie das Thema zu einer durchsuchbaren Auswahl-ähnlichen Sprache, einschließlich Plugin-Themen.",
      "Reduzieren Sie die Liste der Add-Provider-Dienste, fügen Sie Xiaomi, Zhipu und Z.AI hinzu und machen Sie den Dienst durchsuchbar.",
      "Melden Sie ein Problem über Einstellungen → Informationen, wobei Version und Betriebssystem bereits ausgefüllt sind.",
      "Streamen Sie die Gesprächsrunden weiterhin in chronologischer Reihenfolge, wenn das Live-Transkript zusammengeführt wird."
    ]
  },
  {
    "version": "0.13.3",
    "date": "2026-09-05",
    "highlights": [
      "Neue Aufgabe sofort an einem leeren Ziel öffnen, ohne dass das vorherige Transkript auf dem Bildschirm bleibt.",
      "Behandeln Sie ein gefülltes Lesefenster als vollständig und behalten Sie den abgeschnittenen Chip für tatsächliche Schnitte.",
      "Behalten Sie spätere Konversationsrunden bei, wenn Sie die Neugenerierungsvariante wechseln, anstatt ein veraltetes Archiv wiederherzustellen."
    ]
  },
  {
    "version": "0.13.2",
    "date": "2026-09-05",
    "highlights": [
      "Behalten Sie nicht gesendete Composer-Entwürfe, einschließlich Dateichips, bei, wenn die Eingabe erneut bereitgestellt oder das Fenster ausgeblendet wird.",
      "Starten Sie neue Sitzungen auf der Standard-Denkebene der Modellbindung, anstatt immer die stärkste zu verwenden.",
      "Erweiterte Subagentenausführungen werden bis zur neuesten Ausgabe gescrollt, mit einem Steuerelement „Zur neuesten Version springen“, nachdem Sie nach oben gescrollt haben.",
      "Halten Sie das Denkebenenmenü verfügbar, wenn Sie eine Ebene während einer laufenden Runde fixieren.",
      "Halten Sie die Add-Provider-Felder in einem schmalen Fenster vollständig sichtbar und fokussiert.",
      "Passen Sie den macOS-Startup-Splash an das Seitenleistenglas an, damit im Fenster kein undurchsichtiges Panel mehr blinkt."
    ]
  },
  {
    "version": "0.13.1",
    "date": "2026-09-05",
    "highlights": [
      "Fügen Sie atomare Anhangschips in der Composer-Eingabezeile mit einer Standardhöhe von drei Zeilen ein.",
      "Checkpoint-Streaming-Antworten, damit sie Quit, Sidecar-Verlust und Stop überstehen, ohne das Transkript neu zu schreiben.",
      "Erfolgreiche Abschlüsse im Benachrichtigungseingang ausblenden.",
      "Entfernen Sie Einlaufränder und Trennlinien und zeigen Sie Bildlaufleisten nur beim Schweben oder beim Scrollen an.",
      "Spielen Sie helle und dunkle GIF-Maskottchen auf dem leeren Startbildschirm ab."
    ]
  },
  {
    "version": "0.13.0",
    "date": "2026-09-04",
    "highlights": [
      "Fügen Sie in den Sitzungszeilen der Seitenleiste eine umfangreiche Hover-Karte hinzu, die Arbeitsbereich, Zweig und Aktualisierungszeit anzeigt.",
      "Schalten Sie die macOS-Seitenleiste auf das Lebendigkeitsmaterial unter dem Fenster um, um eine größere Glastiefe zu erzielen.",
      "Entfernen Sie die Dock-Naht der macOS-Seitenleiste, um eine randlose Glaskante zu erhalten.",
      "Spielen Sie themenspezifische winkende Maskottchen mit acht Bildern auf dem leeren Startbildschirm.",
      "Behebung eines Absturzes der Seitenleiste beim ersten Rendern, der durch eine vorwärtsreferenzierte Variable verursacht wurde."
    ]
  },
  {
    "version": "0.12.4",
    "date": "2026-09-04",
    "highlights": [
      "Behalten Sie das rechte Arbeitsfeld im Anwendungsfenster, damit MainChat wie die linke Seitenleiste umfließt.",
      "Ändern Sie die Größe des Arbeitsfelds von seiner inneren Trennlinie aus mit Zeiger- oder Tastatursteuerungen unter Beibehaltung der Fenstergrenzen.",
      "Deduplizieren Sie seitenweise gelesene Transkripte während des Sitzungswechsels für eine reibungslosere Navigation.",
      "Fügen Sie eine native macOS-Oberflächenbehandlung für die Seitenleiste hinzu, ohne das Layoutverhalten der Seitenleiste zu ändern."
    ]
  },
  {
    "version": "0.12.3",
    "date": "2026-09-03",
    "highlights": [
      "Zeigt die Kontextverwendung im veröffentlichten Kontextfenster des ausgewählten Modells an.",
      "Sorgen Sie dafür, dass modellspezifische Kontextgrenzen über die Anbietereinstellungen, den Composer und die Laufzeit hinweg konsistent bleiben.",
      "Halten Sie die kontextbezogene Führung des Composer beim Modellwechsel und während aktiver Runden stabil."
    ]
  },
  {
    "version": "0.12.2",
    "date": "2026-09-03",
    "highlights": [
      "Problem behoben, bei dem die Benutzernachrichtenzeile angezeigt wurde, bevor der Host-Roundtrip abgeschlossen war.",
      "Löschen Sie die Entwurfsaufforderung vor dem Senden, um veraltete Inhalte zu verhindern.",
      "Legen Sie lange Transkripte für eine reibungslosere Wiedergabe unter einen Skelettschleier."
    ]
  },
  {
    "version": "0.12.1",
    "date": "2026-09-03",
    "highlights": [
      "Halten Sie die für die Subagentendelegierung aktivierten Modelle verfügbar, nachdem Sie die Anbietereinstellungen gespeichert und die App neu gestartet haben.",
      "Halten Sie Live-Antworten sichtbar, wenn Sie Sitzungen erneut öffnen."
    ]
  },
  {
    "version": "0.12.0",
    "date": "2026-09-02",
    "highlights": [
      "Koordinieren Sie gleichzeitige Subagenten über das Agent2Agent (A2A)-Protokoll: Erkennen Sie laufende Peers als Agentenkarten, tauschen Sie dauerhafte Aufgaben und eingegebene Nachrichten aus und streamen Sie Aufgabenaktualisierungen – ersetzen Sie die bisherige prozessinterne Peer-Nachrichtenübermittlung."
    ]
  },
  {
    "version": "0.11.4",
    "date": "2026-09-01",
    "highlights": [
      "Veröffentlichen Sie native macOS Intel DMG- und ZIP-Installationsprogramme neben Apple Silicon-Builds.",
      "Halten Sie die macOS-Updater-Feeds in beiden nativen Architekturen einheitlich."
    ]
  },
  {
    "version": "0.11.3",
    "date": "2026-08-31",
    "highlights": [
      "Weisen Sie jedem Subagenten sein eigenes Modell aus einem Delegationskatalog zu oder lassen Sie ihn die Auswahl der übergeordneten Konversation erben.",
      "Ermöglichen Sie gleichzeitigen Subagenten, sich gegenseitig Nachrichten mit themengefilterten Peer-Messaging-Threads zu senden.",
      "Führen Sie strukturierte Diskussionsrunden durch, bei denen mehrere Subagenten rundenübergreifend ein Thema diskutieren und das Ergebnis zusammenfassen.",
      "Halten Sie die Steuerelemente für die Modellkonfiguration – Delegierungs-Kontrollkästchen, benutzerdefinierter Modellabschnitt und Schriftgrößen – in allen Bereichen harmonisiert.",
      "Ersetzen Sie den Delegierungshinweistext durch einen übersichtlicheren Symbol-Tooltip."
    ]
  },
  {
    "version": "0.11.2",
    "date": "2026-08-31",
    "highlights": [
      "Wechseln Sie zwischen den letzten Konversationen, ohne dass der Chatbereich blinkt: Jede Konversation behält ihren eigenen Bereich und wird genau dort wieder angezeigt, wo Sie sie verlassen haben, einschließlich der Bildlaufposition.",
      "Kehren Sie zu einer Konversation zurück, in der Sie nach oben gescrollt haben, und landen Sie wieder an dieser Stelle, während eine zum ersten Mal geöffnete Sitzung immer noch an der neuesten Stelle beginnt.",
      "Lesen Sie die aktuelle Konversation weiter, während eine neue geladen wird, anstatt zuzusehen, wie das Transkript dunkler wird.",
      "Wiederholen Sie eine bearbeitete Eingabeaufforderung, auch wenn Sie den Text unverändert gelassen haben.",
      "Arbeiten Sie nach einer automatischen Kontextkomprimierung weiter an der aktuellen Aufgabe, anstatt dass der Agent eine ältere Anfrage aufnimmt."
    ]
  },
  {
    "version": "0.11.0",
    "date": "2026-08-30",
    "highlights": [
      "Richten Sie einen Anbieter in einer entdeckungsgesteuerten Form ein, der den KI-Dienst nach seinen eigenen Modellen fragt, bevor er auf den gebündelten Katalog zurückgreift.",
      "Wählen Sie ein Modell aus einer durchsuchbaren Liste aus, die Fähigkeitsabzeichen und Kontextgröße anzeigt und aus dem Katalog models.dev stammt.",
      "Überschreiben Sie Anhangfunktionen und die Standard-Denkebene pro Modellbindung und sehen Sie nur die Denkebenen, die ein Modell veröffentlicht.",
      "Lesen Sie eine einzelne Subagentendelegation als eigene Karte mit Lebenszykluszeilen und scrollen Sie durch einen erweiterten Delegatenlauf, anstatt das Transkript zu strecken.",
      "Halten Sie die Konversationsübersicht erreichbar, während der Verlauf noch geladen wird, und sehen Sie ein Gerüst statt einer leeren Liste, während die Sitzungen geladen werden.",
      "Fügen Sie einen großen Textblock in den Composer ein und lassen Sie ihn in eine Sitzungsdatei überlaufen, wobei die Eingabe vom Reflow-Pfad ferngehalten wird.",
      "Behalten Sie ein Fenster dort bei, wo Sie es beim Ziehen über Anzeigen abgelegt haben, und behalten Sie den Titelleistenbereich auf macOS-Zielseiten bei.",
      "Verlieren Sie weniger Durchgänge durch abgelehnte Datei- und Suchtoolaufrufe und durch ein in Millisekunden angegebenes Befehls-Timeout."
    ]
  },
  {
    "version": "0.10.9",
    "date": "2026-08-28",
    "highlights": [
      "Verwalten Sie Skills, Subagenten und MCP-Server über eine Capability Workbench in den Einstellungen, mit Ebenenfiltern, Suche und bestätigter Entfernung.",
      "Sorgen Sie dafür, dass die Funktions-Workbench und das obere Einstellungsband in beiden Themes lesbar sind, mit der korrekten Symbolleiste und den Steuerelementen für den leeren Zustand.",
      "Halten Sie lange Gespräche reaktionsfähig, während Sie scrollen, Sitzungen wechseln und mit der Maus über die Minikarte fahren, ohne dass das Transkript an Ort und Stelle springt.",
      "Laden Sie jede von älteren Builds geschriebene Transkriptzeile, anstatt eine vergangene Sitzung als leer anzuzeigen.",
      "Schneiden Sie das Transkript an der Nachricht aus, die Sie beim erneuten Generieren oder erneuten Senden einer Bearbeitung ausgewählt haben, und listen Sie eine gegabelte Sitzung immer in der Seitenleiste auf.",
      "Beurteilen Sie die Aktivität des Subagenten anhand jeder Antwort, begrenzen Sie die Runden jedes integrierten Subagenten und melden Sie eine abgelaufene Wartezeit als noch aktiv statt als fehlgeschlagen.",
      "Wiederholen Sie einen vorübergehenden Anbieterausfall bis zu viermal mit 1/2/4/8 Sekunden Wartezeit auf einem gemeinsamen Budget pro Runde und melden Sie den tatsächlichen Versuch mitten im Stream."
    ]
  },
  {
    "version": "0.10.8",
    "date": "2026-08-26",
    "highlights": [
      "Halten Sie die nativen Windows-Fenstersteuerelemente von Panel-Aktionen in der rahmenlosen Shell isoliert.",
      "Geben Sie temporären Chats isolierte Scratch-Arbeitsbereiche, damit ihre Dateien von der Projektarbeit getrennt bleiben.",
      "Verbesserung der Wiederherstellungsaufforderung im Befehlsstarter mit einem klareren Bot-Modellsymbol.",
      "Blenden Sie die Bildlaufleisten der Seitenleiste beim Schweben ein, während sie im Ruhezustand still bleiben."
    ]
  },
  {
    "version": "0.10.7",
    "date": "2026-08-25",
    "highlights": [
      "Behalten Sie die Composer-Sende- und Stoppsteuerung in einem stabilen Steckplatz, damit Zugluft und Laufdrehungen aufeinander abgestimmt bleiben.",
      "Die Eingabeaufforderungserweiterung bleibt über den Befehlsstarter verfügbar, ohne dass ein eigenständiges Symbolleistensymbol erforderlich ist.",
      "Machen Sie die Bildlaufleisten der Seitenleiste im Ruhezustand leiser und sorgen Sie dafür, dass sie während der Navigation erkennbar bleiben."
    ]
  },
  {
    "version": "0.10.6",
    "date": "2026-08-25",
    "highlights": [
      "Denkfähigkeiten für genau das im Composer ausgewählte Modell anzeigen, auch bevor eine neue Sitzung erstellt wird.",
      "Starten Sie neue Sitzungen auf der stärksten veröffentlichten Ebene des ausgewählten Argumentationsmodells."
    ]
  },
  {
    "version": "0.10.5",
    "date": "2026-08-25",
    "highlights": [
      "Halten Sie Windows-Fenstersteuerelemente von Panel-Aktionen in der rahmenlosen Shell isoliert.",
      "Öffnen Sie Windows-Projektordner und -dateien zuverlässig, einschließlich Pfaden mit dem Präfix mit erweiterter Länge.",
      "Bearbeiten Sie CRLF-Dateien, ohne ihren ursprünglichen Zeilenendestil zu ändern."
    ]
  },
  {
    "version": "0.10.4",
    "date": "2026-08-25",
    "highlights": [
      "Zeigt nur konfigurierte Anbietermodelle in der Konversationsauswahl an, während gespeicherte Modelle verfügbar bleiben, wenn die Erkennung nicht verfügbar ist.",
      "Halten Sie das rahmenlose Fenstersteuerungsband undurchsichtig, damit der Seiteninhalt niemals durch native Steuerelemente angezeigt wird.",
      "Halten Sie die Chat-Breite stabil, während das Arbeitsfenster geöffnet ist, und stellen Sie die Grenzen des Nur-Chat-Fensters wieder her, nachdem es ausgeblendet wurde."
    ]
  },
  {
    "version": "0.10.3",
    "date": "2026-08-25",
    "highlights": [
      "Verbessern Sie die Verbesserung der einmaligen Eingabeaufforderung, sodass der aktuelle Entwurf und die Dateiverweise erhalten bleiben.",
      "Halten Sie die Sende- und Stoppaktionen des Composers auf den sichtbaren Entwurf und die laufende Sitzung ausgerichtet.",
      "Behalten Sie Hintergrunddelegierungsmetadaten über TaskWait-Runden und Renderer-Neuladungen hinweg bei.",
      "Halten Sie den Verlauf und das Transkript der gespaltenen Sitzungen sofort nach der Verzweigung verfügbar."
    ]
  },
  {
    "version": "0.10.2",
    "date": "2026-08-24",
    "highlights": [
      "Halten Sie Chat-Inhalte und den Composer bequem zentriert, wenn die Seitenleiste minimiert ist.",
      "Bereiten Sie große Bildanhänge vor, ohne die gesamte Datei in den Speicher zu laden, auch bei der Wiedergabe des Verlaufs."
    ]
  },
  {
    "version": "0.10.1",
    "date": "2026-08-24",
    "highlights": [
      "Stellen Sie Eingabeaufforderungen in die Warteschlange, die während einer aktiven Ausführung gesendet werden, und stellen Sie sie der Reihe nach bereit, ohne dass der aktuelle Entwurf verloren geht.",
      "Bindet Hintergrund-Subagenten mit Leerlauf- und Gesamtzeitüberschreitungen und zeigt an, wenn ein Delegat eine Zeitüberschreitung aufweist.",
      "Laden Sie lange Sitzungsverläufe auf begrenzten Seiten und rufen Sie frühere Nachrichten ab, während Sie nach oben scrollen."
    ]
  },
  {
    "version": "0.10.0",
    "date": "2026-08-21",
    "highlights": [
      "Konfigurieren Sie mehrere Modelle pro Anbieter und wechseln Sie direkt im Composer zwischen ihnen.",
      "Verwalten Sie Agentenfunktionen in einem neu gestalteten Einstellungsstudio mit klareren Bereichsblöcken und Menüs.",
      "Den Verlauf der Host-Zwischenablage für Plugins als neue Funktion verfügbar machen.",
      "Halten Sie leere Sitzungen dauerhaft, damit sie nach dem Neustart angezeigt und wiederverwendet werden können.",
      "Erleichtern Sie die Verwendung der Modellauswahl durch eine klarere Anbieterhierarchie und gleichmäßiges Scrollen.",
      "Geben Sie immer die Gesamtzeilenanzahl in den Leseergebnissen an, damit große Dateien zuverlässig ausgelagert werden können.",
      "Stellen Sie ratenbegrenzte Streams bei Wiederholungsversuchen zuverlässiger wieder her.",
      "Zeigen Sie ausgewählte Dateien im Dateimanager an, wenn Sie sie über das Bedienfeld „Dateien“ öffnen."
    ]
  },
  {
    "version": "0.9.1",
    "date": "2026-08-20",
    "highlights": [
      "Machen Sie angeheftete Projektsymbole deutlich, damit sie in der Seitenleiste leichter zu erkennen sind.",
      "Verhindern Sie, dass die Aktivität des Subagenten nach Abschluss des Vorgangs beim Ausführen hängenbleibt.",
      "Passen Sie Plugin-Seiten und -Bedienfelder besser an den Rest des App-Chroms an.",
      "Reduzieren Sie die Eingabe- und Sendelatenz im Composer.",
      "Sorgen Sie dafür, dass lange Transkripte reibungsloser scrollen, und vermeiden Sie Blitze beim Wechseln der Sitzungen.",
      "Stellen Sie die leere Hilfslinie und das unten ausgerichtete Composer-Layout wieder her."
    ]
  },
  {
    "version": "0.9.0",
    "date": "2026-08-20",
    "highlights": [
      "Durchsuchen Sie Projektdateien im gebündelten Dateifenster und öffnen Sie sie mit der Standard-App des Betriebssystems.",
      "Fügen Sie dem Arbeitsfenster isolierte, von Plugins beigesteuerte Ansichten hinzu und sorgen Sie dafür, dass die Herkunft des Marktplatzes und der Status der zurückgezogenen Version sichtbar bleiben.",
      "Entfernen Sie das integrierte interaktive Terminal, während Sie die Bash-Ausgabe in der Konversation und die interaktiven Shells im externen Terminal beibehalten.",
      "Ratenbegrenzungen des Wiederholungsanbieters ohne doppelte Assistentenmeldungen vorhanden, dann „Weiter“ anbieten, wenn das Wiederholungsbudget erschöpft ist.",
      "Verwenden Sie eine kompakte Kontextzusammenfassung, um die Modell-, Tool-, Cache- und Komprimierungsnutzung auf einen Blick zu sehen.",
      "Bringen Sie die fünf Kernsitzungsbefehle durch lokalisierte Slash-Befehlshinweise im Composer bei.",
      "Halten Sie die Home- und Konversationskomponisten auf dem Laufenden, während ihre Begrüßungs- und Befehlshinweise reibungslos rotieren."
    ]
  },
  {
    "version": "0.8.1",
    "date": "2026-08-19",
    "highlights": [
      "Melden Sie sich bei mehreren Anbieterkonten an und wählen Sie das für jeden Anbieter verwendete Konto aus.",
      "Nutzen Sie die Fähigkeiten jedes Modells, um zu entscheiden, wann Bildanhänge unterstützt werden.",
      "Wählen Sie den Argumentationsaufwand direkt vom Composer für Modelle aus, die ihn offenlegen.",
      "Behalten Sie eine QianNing Agent-Instanz pro Datenverzeichnis bei, um widersprüchliche Sitzungen zu vermeiden.",
      "Organisieren Sie Einstellungen in übersichtlicheren Gruppen und vereinfachen Sie die Verwaltung von Anbieterkonten.",
      "Halten Sie die integrierten Subagenten an den Berechtigungsmodus der übergeordneten Konversation angepasst."
    ]
  },
  {
    "version": "0.8.0",
    "date": "2026-08-17",
    "highlights": [
      "Delegieren Sie Hintergrund-Subagenten und warten Sie auf deren Ergebnisse, ohne die Konversation zu blockieren.",
      "Erhöhen Sie die Obergrenze des laufenden Subagenten auf 10 und wenden Sie den Berechtigungsbereich jedes Agenten auf delegierte Arbeit an.",
      "Fügen Sie integrierte Explorer- und Fixer-Subagenten für allgemeine Hintergrundaufgaben hinzu.",
      "Fragen Sie einmal, ob das Schließen des Fensters in die Taskleiste minimiert oder beendet werden soll, und merken Sie sich dann die Auswahl.",
      "Lassen Sie Plugin-Panels der App-Sprache und dem Farbmodus folgen.",
      "Wiederholen Sie Fehler bei der Ratenbegrenzung in der Mitte des Streams im selben Zug, anstatt die Antwort zu stoppen.",
      "Genehmigte Planläufe nach einer Sidecar-Unterbrechung wiederherstellen.",
      "Verhindern Sie, dass Seitenwagen-Unfallwarnungen ein Fenster zerbrechen, das bereits verschwunden ist."
    ]
  },
  {
    "version": "0.7.0",
    "date": "2026-08-15",
    "highlights": [
      "Beschränken Sie den Zugriff auf Plugin-Dateien auf den deklarierten Dateibereich jedes Plugins und senden Sie gelöschte Dateien zur einfachen Wiederherstellung in den Papierkorb.",
      "Zeigt den deklarierten Dateibereich jedes Plugins neben seinen Berechtigungen an.",
      "Beschränken Sie Plugin-Netzwerkanfragen auf die deklarierte Domänen-Zulassungsliste jedes Plugins.",
      "Leiten Sie unbekannte Plugin-Panel-Kanäle an das Plugin weiter, damit tiefere Integrationen weiterhin funktionieren.",
      "Verhindern Sie, dass die Seitenleiste beim Ein- und Ausblenden flackert.",
      "Machen Sie Agentenbearbeitungen zeilenverankert, sodass eine unterbrochene Bearbeitung ordnungsgemäß wiederhergestellt wird, anstatt die Runde stillschweigend zu beenden.",
      "Harmonisierung der Hierarchie der Kartentypografie für eine einheitlichere Benutzeroberfläche.",
      "Aktualisieren Sie die Desktop-Shell und die Agent-Laufzeit auf die neuesten Electron- und Pi-Versionen."
    ]
  },
  {
    "version": "0.6.0",
    "date": "2026-08-14",
    "highlights": [
      "Öffnen Sie den Kontextnutzungsinspektor per Klick, um Token- und Cache-Statistiken anzuzeigen.",
      "Schalten Sie die Sichtbarkeit des Arbeitsbereichs mit einer neuen Tastenkombination um.",
      "Halten Sie Entwürfe neuer Aufgaben aus dem Verlauf fern, bis die erste Nachricht gesendet wird.",
      "Fügen Sie eine benutzerdefinierte globale Schriftartenauswahl mit gebündelten OFL-Schriftarten für personalisierte Typografie hinzu.",
      "Merken Sie sich kürzlich verwendete Plugins im Launcher für einen schnelleren Zugriff.",
      "Kopiersitzungspfad zum Kontextmenü für den Entwicklermodus hinzufügen.",
      "Behebung von Problemen mit dem Abschneiden der Schriftartenauswahl und dem Zurücksetzen der Systemstandards.",
      "Lassen Sie macOS QianNing Agent nach dem Schließen des Fensters im Dock und drücken Sie Cmd+Tab.",
      "Chat-Transkript angeheftet halten, wenn Composer nach dem Senden ausgeblendet wird.",
      "Geben Sie dem Arbeitspanel einen echten leeren Zustand mit klarerer Führung."
    ]
  },
  {
    "version": "0.5.11",
    "date": "2026-08-13",
    "highlights": [
      "Fügen Sie Offline-Verfügbarkeit und Metadatenaktualisierung für den Plugin-Marktplatz hinzu.",
      "Zwischenspeichern von Composer-Entwürfen pro Konversation für eine schnellere Sitzungswiederherstellung.",
      "Plugin-Panel-Titel lokalisieren und Panel-Fenster-Chrom anpassen.",
      "Maskottchen-Schlüsselfarbe auf dunklen Oberflächen korrigieren.",
      "Reduzieren Sie die Latenz der macOS-Launcher-Verknüpfung für schnellere Interaktionen."
    ]
  },
  {
    "version": "0.5.10",
    "date": "2026-08-13",
    "highlights": [
      "Verfeinern Sie die Fensterchrome und sicheren Bereiche des Plug-in-Panels, damit der Plug-in-Inhalt von nativen Steuerelementen ferngehalten wird.",
      "Polieren Sie die Seitenhierarchie der Plugins und reduzieren Sie die Übersichtskopie für einen klareren Erweiterungsworkflow.",
      "Verwenden Sie das richtige macOS-Tray-Vorlagensymbol für ein klareres Erscheinungsbild der Menüleiste."
    ]
  },
  {
    "version": "0.5.9",
    "date": "2026-08-13",
    "highlights": [
      "Sorgen Sie dafür, dass der Zielmodus die automatische Berechtigungsbehandlung verwendet, um einen konsistenteren Arbeitsablauf zu gewährleisten.",
      "Wärmen Sie den globalen Plugin-Launcher vor, damit er schneller geöffnet wird, auch wenn eine andere App fokussiert ist.",
      "Geben Sie Plugin-Panels natives Fenster-Chrom mit zuverlässigen Steuerelementen zum Minimieren, Maximieren und Schließen.",
      "Aktualisieren Sie die zweisprachige Dokumentationsseite mit vollständigen Anleitungen und Spezifikationen in Englisch und vereinfachtem Chinesisch."
    ]
  },
  {
    "version": "0.5.8",
    "date": "2026-08-12",
    "highlights": [
      "Stellen Sie den globalen Plugin-Starter „Alt+Leertaste“ von Windows wieder her, auch wenn eine andere App fokussiert ist.",
      "Halten Sie QianNing Agent in der Taskleiste verfügbar, wenn es unter macOS, Windows und Linux minimiert ist.",
      "Verbessern Sie die Lesbarkeit des nativen Auswahlmenüs in hellen und dunklen Designs."
    ]
  },
  {
    "version": "0.5.7",
    "date": "2026-08-12",
    "highlights": [
      "Fügen Sie Asktool-Fragen mit Einzelauswahl-, Mehrfachauswahl-, benutzerdefinierten Antwort-, Überspringen- und Ablehnungsabläufen hinzu.",
      "Halten Sie den Fortschritt mehrerer Fragen mit den Indikatoren für beantwortete, unbeantwortete und übersprungene Fragen sichtbar.",
      "Platzieren Sie interaktive Fragen auf derselben Composer-Genehmigungsoberfläche wie Plan- und Zielgenehmigungen.",
      "Vereinfachen Sie Genehmigungskarten und merken Sie sich den ausgewählten Genehmigungsmodus für die nächste Anfrage."
    ]
  },
  {
    "version": "0.5.6",
    "date": "2026-08-11",
    "highlights": [
      "Öffnen Sie installierte Plugins über einen globalen Tastatur-Launcher, ohne den aktuellen Arbeitsbereich zu verlassen.",
      "Reduzieren Sie erweiterte Denk-, Tool- und Subagentendetails, um lange Gespräche lesbar zu halten.",
      "Halten Sie die Aufgabenkonfiguration während aktiver Runden verfügbar und zeigen Sie Durchsatzstatistiken nach dem Stoppen an.",
      "Verfeinern Sie die Eckhierarchie auf der gesamten Benutzeroberfläche für eine klarere visuelle Gruppierung."
    ]
  },
  {
    "version": "0.5.5",
    "date": "2026-08-11",
    "highlights": [
      "Visualisieren Sie parallele Subagenten und ihre Aufgabenbeziehungen direkt im Gespräch.",
      "Halten Sie eingefügte Dateiverweise kompakt und stellen Sie ihre Chips wieder her, nachdem Sie eine Runde angehalten haben.",
      "Halten Sie die Modussteuerung während der Sitzungserstellung verfügbar und das Transkript nach dem Senden angeheftet.",
      "Führen Sie eine reibungslosere Wiederherstellung durch, wenn native Tools einen falschen Dateipfad erhalten.",
      "Polnische Seitenleisten-Fußzeilenaktionen und umschlossene Links in Benutzernachrichten."
    ]
  },
  {
    "version": "0.5.4",
    "date": "2026-08-08",
    "highlights": [
      "Verfeinern Sie das leere Maskottchen mit langsameren Posenänderungen im Leerlauf und kontinuierlicher Wiedergabe beim Schweben."
    ]
  },
  {
    "version": "0.5.0",
    "date": "2026-08-07",
    "highlights": [
      "Führen Sie begrenzte Subagenten hinter einem Aufgabentool aus, mit benutzerdefinierten Agenten, angehefteten Modellen, Attribution und Sitzungspersistenz.",
      "Verwalten Sie Subagenten aus Erweiterungen mit Neuladen der Registrierung und einem klareren schreibgeschützten Status.",
      "Bereiten Sie Kontextprüfpunkte während der Leerlaufzeit vor und installieren Sie sie, während der Transkriptverlauf erhalten bleibt und Komprimierungszeilen und Warnungen angezeigt werden.",
      "Fügen Sie den Zielmodus als zweiten Vertragsmodus hinzu und behalten Sie eingefügte Dateiverweise über Modusbefehle bei.",
      "Stellen Sie Subagent- und Host-gestützte Panels wieder her, wenn der Host die Verbindung wiederherstellt, mit leiserer routinemäßiger Teardown-Diagnose.",
      "Polnische Arbeitspanel- und Erweiterungsoberflächen mit klareren Metadaten, Steuerelementen und Kontrast zu dunklen Themen."
    ]
  },
  {
    "version": "0.4.3",
    "date": "2026-08-05",
    "highlights": [
      "Vervollständigen Sie den Agent-Only-Plan-Workflow mit dauerhaften Markdown-Prüfpunkten, Genehmigung und Ausführung in der Warteschlange.",
      "Fügen Sie projektbezogene MCP-Server und Skills mit einer Erweiterungsbereichssteuerung hinzu.",
      "Verschärfen Sie externe Pfadberechtigungen und native Suchbereiche über Arbeitsbereiche hinweg.",
      "Plangenehmigungsoberflächen schließen, nachdem Auflösungs- und Modusbefehle die aktive Sitzung wechseln.",
      "Lange Konversationen werden automatisch komprimiert: Das Transkript speichert jede Nachricht, markiert, wo jede Komprimierung stattgefunden hat, und warnt Sie, damit Sie entscheiden können, ob Sie eine neue Sitzung starten möchten."
    ]
  },
  {
    "version": "0.4.2",
    "date": "2026-08-03",
    "highlights": [
      "Zeigt die Kontext-Cache-Trefferrate im Chat-Transkript-Header für bessere Transparenz an."
    ]
  },
  {
    "version": "0.4.1",
    "date": "2026-08-02",
    "highlights": [
      "GitHub-Versionen aktualisieren und Links zum kanonischen QianNing Agent-Repository automatisch aktualisieren.",
      "Aktualisieren Sie die Projekt-, Plugin- und Release-Dokumentation, um den QianNing Agent-Repository-Namen zu verwenden."
    ]
  },
  {
    "version": "0.4.0",
    "date": "2026-08-01",
    "highlights": [
      "Plugins können jetzt Fähigkeiten, Themen, MCP-Server, residente Dienste und einen Inter-Plugin-Nachrichtenbus beitragen.",
      "Das Plugin-SDK deklariert alle neuen Funktionstypen, damit Autoren sie über das Manifest aktivieren können.",
      "Der Host-Kern validiert Funktionsbeiträge und leitet automatisch Berechtigungen pro Plugin ab.",
      "Die Eingabeaufforderung des Agentensystems umfasst jetzt vom Plugin deklarierte Fähigkeiten für Tool-bezogene Konversationen.",
      "Plugins-Seite neu gestaltet mit Vorlagenauswahl, Hot-Reload beim Speichern und Autorentools.",
      "Beim Erstellen eines Plugins aus einer Vorlage wird jetzt der Scaffolded-Ordner als Projekt geöffnet.",
      "Einheitliches Kopfzeilenmenü des Arbeitspanels mit übersichtlicheren Steuerelementen und Kontextaktionen.",
      "Stile, aufgeteilt in Partialtypen pro Oberfläche; Duplikat und totes CSS entfernt."
    ]
  },
  {
    "version": "0.3.0",
    "date": "2026-07-31",
    "highlights": [
      "Das Projektarchiv „Einstellungen“ zeigt jetzt gruppierte Abschnitte (Angeheftet/Alle/Archiviert) mit Anzahl pro Abschnitt, Live-Suche und Sortierkontrollen an.",
      "Die Breite des Arbeitspanel-Docks ist schmaler für bessere Layout-Proportionen.",
      "Das Design des Schalters auf der Schiene im Lichtdesign wurde korrigiert."
    ]
  },
  {
    "version": "0.2.11",
    "date": "2026-07-31",
    "highlights": [
      "Die globale Suche findet jetzt Chats, Seiten, Einstellungen und integrierte oder Plugin-Befehle an einem Ort.",
      "Darstellungssteuerelemente verwenden jetzt Design- und Sprachvorschaukarten, wobei die automatische Sprache korrekt dem Gebietsschema des Betriebssystems folgt.",
      "Die Einstellungen verfügen jetzt über spezielle KI- und Verknüpfungsabschnitte für eine klarere Navigation.",
      "Der Agent lädt jetzt mehrschichtige Projektanweisungen für AGENTS.md/CLAUDE.md mit Editoren für globale und projektbezogene AGENTS.md.",
      "Das Projektarchiv durchsucht jetzt Sitzungstitel und zeigt die neueste Aktivität, die Anzahl der Sitzungen, Zeitstempel und den erweiterbaren Verlauf an.",
      "Behebung eines Desktop-Startfehlers, der durch die Sandbox-Preload-Regression verursacht wurde.",
      "Reduzieren Sie den überwachten Footprint der entpackten macOS-App um etwa 55 % und behalten Sie dabei die Offline-Syntaxhervorhebung und die native Terminalunterstützung bei."
    ]
  },
  {
    "version": "0.2.10",
    "date": "2026-07-30",
    "highlights": [
      "Fügen Sie eine obere Konversationsleiste im Codex/WorkBuddy-Stil mit verbesserten Steuerelementen hinzu.",
      "Aktualisieren Sie das Chat-Transkript und den Markdown-Prosa-Stil für eine bessere Lesbarkeit.",
      "Vereinheitlichen Sie die Kopfzeile des Arbeitspanels mit dem Kontextmenü und animieren Sie das Zusammenklappen der Seitenleiste.",
      "Kombinieren Sie Tool-Launcher in einem Erstellungs-Dropdown für eine übersichtlichere Benutzeroberfläche.",
      "Docken Sie das Arbeitsfeld im festen Fenster an, anstatt es zu erweitern.",
      "Polnische Steuerelemente in der oberen Leiste: Deduplizierung umschalten, Steuerelemente schützen, macOS-Ausrichtung."
    ]
  },
  {
    "version": "0.2.8",
    "date": "2026-07-29",
    "highlights": [
      "Update-Eingabeaufforderungen und -Einstellungen öffnen jetzt vollständige lokalisierte Versionshinweise.",
      "Animationen zum Erweitern und Reduzieren des Arbeitspanels wirken flüssiger.",
      "Lange Gespräche verdichten übergroße Werkzeug-Ergebnisstapel zuverlässiger."
    ]
  },
  {
    "version": "0.2.7",
    "date": "2026-07-28",
    "highlights": [
      "Markdown-Antworten können Bilder, Audio und Video inline rendern.",
      "Remote-Bilder werden mit aktualisierter Inhaltssicherheitsrichtlinie angezeigt.",
      "Medien-Markup wird bereinigt, sodass nur sichere Tags zulässig sind."
    ]
  },
  {
    "version": "0.2.6",
    "date": "2026-07-28",
    "highlights": [
      "Turn-Boundary-Kontextkontrollpunkte verdichten lange Chats, ohne den Verlauf zu verbergen.",
      "Reibungsloser Gesprächswechsel mit zwischengespeicherten Transkripten und einem stabilen Rahmen.",
      "Angedockte Werkzeuge behalten eine feste Breite, sodass der Chat neben dem Arbeitsfenster lesbar bleibt.",
      "Das Projektmenü kann den Ordner in Ihrem Systemdateimanager öffnen.",
      "Composer-Eingabeaufforderungszeilen zeigen kein führendes Markensymbol mehr an."
    ]
  },
  {
    "version": "0.2.5",
    "date": "2026-07-28",
    "highlights": [
      "Die Navigation im Arbeitspanel wurde mit einer übersichtlicheren Werkzeugleiste neu gestaltet.",
      "Die Größenänderung des Fensters erfolgt bereichsabhängig, sodass das Layout vorhersehbar bleibt.",
      "Streaming-Renderings sind für eine schnellere Interaktion isoliert.",
      "Bei neuen Argumentationssitzungen wird standardmäßig auf maximales Denken zurückgegriffen, sofern verfügbar.",
      "Das Transkript bleibt nach dem Senden an die letzte Nachricht angeheftet."
    ]
  },
  {
    "version": "0.2.4",
    "date": "2026-07-28",
    "highlights": [
      "Composer-Chips sorgen dafür, dass Unterlängen vollständig sichtbar sind.",
      "Aktualisiertes Pi-AI für neuere Claude-Modelle einschließlich Opus 5-Unterstützung."
    ]
  },
  {
    "version": "0.2.3",
    "date": "2026-07-28",
    "highlights": [
      "Shell-Kopie länderübergreifend in einfacher Benutzersprache neu geschrieben.",
      "Auswahl, CJK-Beschriftungen und Politur der Hover-Bewegung.",
      "Arbeitsplatte und Einstellungen Lichtoberflächen verfeinert.",
      "Vorabversionsinstallationen entdecken jetzt neuere stabile GitHub-Versionen."
    ]
  },
  {
    "version": "0.2.2",
    "date": "2026-07-27",
    "highlights": [
      "Plugin-Marktplatz mit offiziellem Remote-Katalog und Detailfenstern.",
      "Isolierte Plugin-Panels und geschlossene Hochrisiko-APIs.",
      "Klicken Sie mit der rechten Maustaste auf Abschnittssymbolleisten, um Projekte oder Sitzungen zu erstellen.",
      "Startup-Splash, sanftere Bewegung und i18n-Politur.",
      "Die obere Navigation des Arbeitspanels unterstützt Rechtsklick zum Öffnen von Werkzeugen."
    ]
  },
  {
    "version": "0.2.1",
    "date": "2026-07-27",
    "highlights": [
      "Arbeitspanel-Tools bleiben pro Konversation erhalten.",
      "Der Überprüfungseintrag ist auf die Sitzung beschränkt, in der die Änderungen vorgenommen wurden."
    ]
  },
  {
    "version": "0.2.0",
    "date": "2026-07-27",
    "highlights": [
      "Seitenleiste trennt Projekte und Sitzungen mit klarerem Aufgabenstatus.",
      "Forken oder Antworten des Assistenten bearbeiten; Symbolleisten für Nachrichten, die nur aus Symbolen bestehen.",
      "Eintrag zur Arbeitsbereichsüberprüfung nach erfolgreichen Dateibearbeitungen.",
      "Tastaturkürzelzuordnungen und Entwicklermodus für DevTools.",
      "Der Pi-Modellkatalog ist die Autorität für Anbietermodelle.",
      "Die Denkkontrolle steht im Composer neben dem Modus."
    ]
  },
  {
    "version": "0.1.1",
    "date": "2026-07-26",
    "highlights": [
      "Erste öffentliche Veröffentlichung: Local-First-KI-Coding-Agent-Desktop-Client.",
      "Chat- und Agent-Modi mit Streaming, Denkebenen und Modellverwaltung.",
      "Workspace-Tools mit Permission Gating, Terminal, Browser und Git-Review.",
      "Rust-Hostkern für Speicher, Geheimnisse, Sitzungen und Benachrichtigungen.",
      "Plugin-Grundlage plus duale Englisch-/简体中文-Benutzeroberfläche.",
      "Update prüft anhand von GitHub-Releases (in der App, sofern unterstützt)."
    ]
  }
];

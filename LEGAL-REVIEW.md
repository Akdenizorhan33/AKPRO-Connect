# Connect – rechtliche Bestandsaufnahme und Umsetzungsplan

Stand: 18.12.2026  
Zweck: interne Arbeitsgrundlage. **Dieses Dokument ist keine Rechtsberatung und keine Freigabe für einen öffentlichen oder kommerziellen Start.**

## 1. Kurzbefund aus dem aktuellen `index.html`

Bereits vorhanden:
- Menüeinträge und Footer-Links zu Impressum, Datenschutz und AGB.
- Registrierungs-Checkboxen für AGB und Kenntnisnahme der Datenschutzhinweise.
- Supabase-Authentifizierung und Datenzugriffe auf Profile, Nachrichten, Feed-Beiträge, Likes und Kommentare.
- Video-Upload in den Supabase-Storage-Bucket `feed-media`; öffentliche Medien-URLs werden erzeugt.
- Lokaler Browser-Speicher wird für Feed-Daten verwendet (`localStorage`).

Noch nicht als funktionsfähig nachgewiesen:
- vollständige, betreiberbezogene Rechtstexte;
- dokumentierte Einwilligungs-/Versionsnachweise für AGB und Datenschutz;
- Cookie-/Speicher-Einwilligungsmanagement (im aktuellen `index.html` kein direkter `document.cookie`-Zugriff gefunden; das ersetzt keinen vollständigen Laufzeit-/Netzwerk-Audit);
- Meldung rechtswidriger Inhalte, Moderations- und Beschwerdeverfahren;
- durchgängiger Kontolöschungs- und Datenexportprozess;
- vollständige Informationen zu Coins, Geschenken, Preisen, Rückerstattung und etwaigen Auszahlungen.

## 2. Impressum – vor Veröffentlichung zwingend vervollständigen

Nach § 5 DDG müssen die einschlägigen Anbieterinformationen leicht erkennbar, unmittelbar erreichbar und ständig verfügbar sein. Vor Freigabe sind anhand der tatsächlichen Betreiberstruktur zu klären und einzutragen:
- vollständiger bürgerlicher Name bzw. vollständige Firma;
- ladungsfähige Anschrift;
- Rechtsform und Vertretungsberechtigte, falls einschlägig;
- erreichbare E-Mail-Adresse und weitere erforderliche Kontaktmöglichkeit;
- Register und Registernummer, falls vorhanden;
- zuständige Aufsichtsbehörde, falls für die konkrete Tätigkeit erforderlich;
- Umsatzsteuer-ID oder Wirtschafts-ID **nur, wenn eine solche Nummer tatsächlich zugeteilt wurde und anzugeben ist**.

**Wichtig:** Eine persönliche Steuer-Identifikationsnummer (11-stellig) oder normale Steuernummer ist keine Umsatzsteuer-Identifikationsnummer. Eine deutsche USt-IdNr. hat das Format `DE` plus neun Ziffern. Keine Nummer darf geraten oder als Ersatz eingetragen werden.

Quelle: https://www.gesetze-im-internet.de/ddg/__5.html

## 3. Datenschutzhinweise – Datenfluss-Matrix erstellen

Die Datenschutzerklärung darf erst finalisiert werden, wenn reale Datenflüsse, Zwecke, Rechtsgrundlagen, Empfänger, Speicherfristen und Drittlandtransfers geprüft sind.

Aus dem aktuellen Frontend ergeben sich mindestens diese Prüfbereiche:
- Registrierung/Login und Authentifizierungsdaten über Supabase Auth;
- Profilangaben und Profilbilder;
- Nachrichten/Chats;
- Feed-Beiträge, Likes, Kommentare und Video-Metadaten;
- Video-Dateien im Storage und öffentlich erzeugte Medien-URLs;
- lokale Feed-Speicherung im Browser;
- technische Protokoll- und Geräteinformationen, soweit sie von Hosting/CDN/Backend verarbeitet werden;
- Einbindung von Supabase JS und TUS über jsDelivr.

Für jeden Bereich dokumentieren:
1. Datenkategorien und betroffene Personen;
2. konkreter Zweck;
3. Rechtsgrundlage nach Art. 6 DSGVO;
4. Empfänger/Auftragsverarbeiter und Vertrag nach Art. 28 DSGVO;
5. Speicher- und Löschfrist;
6. Speicherort und mögliche Drittlandübermittlung samt Garantien;
7. technische und organisatorische Schutzmaßnahmen.

Zusätzlich sind die Rechte aus Art. 15–22 DSGVO, Beschwerderecht, Widerruf (soweit Einwilligung), Pflicht zur Bereitstellung der Daten und Kontakt des Verantwortlichen verständlich zu erläutern.

Quelle: https://eur-lex.europa.eu/eli/reg/2016/679/oj

## 4. Cookies, Local Storage und Endgerätezugriffe

Im aktuellen `index.html` wurde kein direkter `document.cookie`-Zugriff gefunden. Es gibt jedoch einen Local-Storage-Zugriff für Feed-Daten und Supabase kann Authentifizierungsdaten im Browser speichern. Deshalb muss die tatsächlich ausgelieferte Seite einschließlich aller Skripte und Requests geprüft werden.

Vor Umsetzung eines Banners:
- alle Cookies, Local-Storage-/Session-Storage-Einträge und sonstigen Endgerätezugriffe inventarisieren;
- technisch notwendige Zugriffe von optionalen Analyse-/Marketingzugriffen trennen;
- optionale Zugriffe vor Einwilligung blockieren;
- Ablehnen genauso einfach wie Annehmen ermöglichen;
- Einwilligungen widerrufbar und nachweisbar gestalten.

Rechtsgrundlage für Endgerätezugriffe: § 25 TDDDG; Ausnahmen gelten nur im gesetzlich vorgesehenen Umfang.

Quelle: https://www.gesetze-im-internet.de/ttdsg/__25.html

## 5. Nutzerinhalte und Digital Services Act

Connect ermöglicht nutzergenerierte Videos, Kommentare und Nachrichten. Vor öffentlichem Betrieb ist die konkrete DSA-Einordnung anhand des tatsächlichen Dienstes und Betreiberstatus zu prüfen. Insbesondere vorbereiten:
- leicht erreichbare elektronische Kontaktstelle;
- gut sichtbarer Meldeweg für mutmaßlich rechtswidrige Inhalte;
- strukturierter Eingang, Prüfung und dokumentierte Entscheidung zu Meldungen;
- Begründung von Einschränkungen/Entfernungen, soweit vorgeschrieben;
- klare Moderationsregeln und Beschwerdeweg;
- Schutz vor Missbrauch, Spam und wiederholten Rechtsverletzungen.

Ein bloßer „Melden“-Button ohne tatsächlich erreichbaren, überwachten Bearbeitungsprozess genügt nicht. Vorhandensein eines solchen Prozesses ist im aktuellen Frontend nicht nachgewiesen.

Quelle: https://eur-lex.europa.eu/eli/reg/2022/2065/oj

## 6. AGB, Coins und Geschenke

Vor Aktivierung von Käufen oder bezahlten Geschenken müssen Produkt- und Zahlungsmodell eindeutig festgelegt werden:
- Wer verkauft an wen und wer ist Zahlungsempfänger?
- Sind Coins entgeltlich gekauft, kostenlos verdient oder beides?
- Können Coins übertragen, eingelöst oder ausgezahlt werden?
- Welche Preise, Steuern, Zahlungsanbieter und Gebühren gelten?
- Was passiert bei Fehlbuchung, Rückerstattung, Kontosperre oder Kontolöschung?
- Welche Widerrufs-/Erlöschensregeln gelten bei digitalen Leistungen und wie wird eine erforderliche ausdrückliche Zustimmung eingeholt?
- Gibt es Creator-Auszahlungen oder nur virtuelle Geschenke?

Keine Zahlungs- oder Auszahlungsfunktion als verfügbar darstellen, solange Zahlungsanbieter, Vertragsmodell und rechtliche Informationen nicht geklärt und technisch getestet sind.

## 7. Minderjährige, Sicherheit und Moderation

Vor Freigabe sind Mindestalter, Altersprüfung/Altersgestaltung, Kontakt- und Nachrichtenfunktionen, öffentliche Profile, Video-Uploads, Meldungen, Blockieren, Moderation und Eskalationswege zu definieren. Die einschlägigen Anforderungen des Jugendmedienschutzes und gegebenenfalls weitere Plattformpflichten müssen für das konkrete Angebot fachlich geprüft werden.

## 8. Technische Umsetzung – sichere Reihenfolge

1. Betreiberidentität und Kontaktweg verbindlich festlegen.
2. Datenfluss- und Dienstleisterinventar (Supabase, CDN, Storage, Zahlungsdienste) erstellen.
3. Impressum und Datenschutzerklärung mit echten Angaben fertigstellen.
4. AGB passend zum tatsächlichen Funktionsumfang und Coin-Modell erstellen.
5. Melde-, Moderations-, Beschwerde- und Kontolöschprozesse serverseitig implementieren und testen.
6. Speicher-/Cookie-Audit durchführen und nur erforderliche Einwilligungsdialoge einbauen.
7. Testprotokoll, Versionsstand und Nachweise der Nutzerentscheidungen dokumentieren.
8. Vor kommerziellem Start anwaltliche Prüfung der finalen Texte und Abläufe einholen.

## 9. Freigabestatus

**NICHT FREIGEGEBEN für öffentlichen kommerziellen Betrieb.**  
Die vorhandenen Rechtstext-Seiten enthalten Platzhalter und dürfen nicht als fertige Rechtstexte verstanden werden. Betreiberangaben, Datenschutzdetails, Moderation/Meldungen, Kontolöschung sowie das konkrete Coin-/Zahlungsmodell sind noch offen.

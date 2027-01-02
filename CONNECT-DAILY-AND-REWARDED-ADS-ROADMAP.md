# Connect – Daily & Rewarded Ads Roadmap

Stand: 2. Januar 2027
Status: Planung und verbindliche Startwerte; noch keine Live-Integration.

## 1. Was der Nutzer selbst anmelden muss

### A. Daily (Audio-/Video-Infrastruktur)
1. Ein Daily-Konto unter https://www.daily.co/ anlegen.
2. Im Daily-Dashboard den Bereich Developers öffnen und den Domain API Key abrufen.
3. Den API Key NICHT in GitHub, HTML/JavaScript oder Chat einfügen. Er wird später als Supabase Edge Function Secret (DAILY_API_KEY) hinterlegt.
4. Vor Livebetrieb die Daily-Nutzungsbedingungen und Abrechnung prüfen. Daily zeigt die Nutzung in participant-minutes an.

Daily-Dokumentation:
- REST API / API Key: https://docs.daily.co/docs/rest-api/index
- Meeting Tokens: https://docs.daily.co/docs/guides/privacy-and-security/meeting-tokens
- Preise: https://www.daily.co/pricing/video-sdk/

Wichtig: 10.000 kostenlose Participant-Minuten pro Monat laut aktueller Daily-Preisseite. Eine Participant-Minute ist eine Minute für eine teilnehmende Person. Ein 2-Minuten-Gespräch mit zwei Personen verbraucht 4 Participant-Minuten. Nach dem Gratisvolumen nennt Daily derzeit 0,004 USD je weiterer Participant-Minute. Vor Aktivierung erneut kontrollieren.

### B. Rewarded Ads für die Connect-Webseite
Da Connect derzeit als Web-App läuft, zuerst Google Ad Manager Rewarded Ads für Web prüfen/anmelden:
https://admanager.google.com/

Google-Dokumentation:
- Rewarded Ads für Web: https://support.google.com/admanager/answer/9116812
- Regeln für Anzeigen mit Belohnungen: https://support.google.com/admanager/answer/7496282

Vorgehen:
1. Publisher-/Ad-Manager-Konto einrichten bzw. Zugang beantragen.
2. Connect als Website/Publisher-Inventar einrichten und erforderliche Publisher-/Website-Prüfung abschließen.
3. Nach Freischaltung einen Rewarded-Ad-Werbeblock für Web einrichten.
4. Erst wenn Google Werbeinventar liefert und die Integration getestet ist, die Funktion für Mitglieder aktivieren.

AdMob ist primär für mobile Apps gedacht; für die bestehende Browser-Web-App ist Google Ad Manager Rewarded Ads for Web der passendere erste Prüfpfad.

Google Ad Manager unterstützt freiwillige Rewarded Ads auf Desktop-, Mobil- und Tablet-Webseiten. Die Webseite muss den Opt-in-Ablauf und die Belohnung selbst steuern. Die Werbeabschluss-/Reward-Events müssen in Connect serverseitig gegen Missbrauch abgesichert werden. Die konkreten Google-Produktanforderungen und Kontofreigaben sind vor Start zu prüfen.

## 2. Was technisch im Connect-Projekt umgesetzt werden muss

### Daily Integration
- Supabase Edge Function für authentifizierte Call-Erstellung und Daily Room API.
- API Key ausschließlich als Supabase Secret.
- Private Räume und zeitlich begrenzte, nutzerspezifische Meeting Tokens.
- Anruf erst nach Zustimmung beider Personen; kein Join ohne gültige Berechtigung.
- Call-Start, Call-Ende, Abbruch, Reconnect und tatsächliche Teilnehmerdauer zuverlässig erfassen.
- Serverautoritative Ermittlung der Teilnehmerminuten.
- Monatliches Ressourcenbudget und harte Sperre bei erschöpftem Daily-Kontingent; keine Werbung darf diese Sperre umgehen.
- Zwei-Testkonten-Tests vor Veröffentlichung.

### Rewarded Ads / Gratisminuten
- Werbeabschluss nicht aus einem Browser-Callback allein vertrauen.
- Serverseitige Bestätigung bzw. signierte Verifikation entsprechend dem unterstützten Google-Ad-Manager-Web-Mechanismus.
- Idempotenz: dieselbe Anzeige darf nie zweimal gutgeschrieben werden.
- Monatliches Nutzerkontingent und Reward-Ledger in Supabase, nur serverseitig beschreibbar.
- Keine Minute gutschreiben, wenn keine Anzeige verfügbar ist, die Anzeige abgebrochen wird oder der Abschluss nicht verifiziert ist.

## 3. Vereinbarte Startregeln
- 1 vollständig und verlässlich bestätigtes Rewarded Ad = 1 zusätzliche Gratisminute für den Nutzer.
- Maximal 2 Rewarded Ads pro Nutzer und Kalendermonat.
- Nach Verbrauch des kostenlosen Kontingents: „Dein kostenloses Kontingent ist für diesen Monat aufgebraucht. Bitte versuche es nächsten Monat wieder.“
- Einmal pro Nutzer und Kalendermonat 10 CC als Dankeschön, serverseitig im bestehenden Coin-Wallet und Transaktionsjournal verbuchen. Erst nach bestätigter Gutschrift anzeigen.
- Das Geschenk ist keine zusätzliche Anrufminute und darf keine erschöpften Provider-Ressourcen umgehen.
- Bezahlter Videoanruf: 10 CC = 0,10 EUR pro Minute und Teilnehmer. Beide Teilnehmer zahlen individuell. Abrechnung erst nach tatsächlich verbundenem Anruf und vertrauenswürdig erfasster Dauer.
- Startwerte später anhand tatsächlicher Kosten, Werbeauslastung und Nutzung anpassen.

## 4. Messwerte vor Optimierung
Monatlich auswerten:
- Daily participant-minutes und Providerkosten.
- Anzahl Anrufe, Dauer und Abbrüche.
- Rewarded-Ad-Anfragen, verfügbare Anzeigen, bestätigte Abschlüsse und Ertrag.
- gewährte Gratisminuten und 10-CC-Geschenke.
- bezahlte Gesprächsminuten und Coins pro Teilnehmer.
- Verhältnis Werbeerlös zu Providerkosten.

## 5. Aktueller Ist-Stand
- Call-Anfragen und Annehmen/Ablehnen sind vorhanden.
- Eine angenommene Anfrage startet derzeit noch keinen echten Audio-/Videoanruf.
- Daily ist noch nicht angebunden.
- Rewarded-Ad-Anbieter ist noch nicht angebunden.
- Es werden durch diese Planung keine Anrufminuten oder Werbeprämien live vergeben und keine neuen Anrufkosten ausgelöst.
- Nächste praktische Nutzeraktion: Daily-Konto eröffnen; danach gemeinsam die sichere Secret-Einrichtung vorbereiten. Anschließend Publisher-Zugang/Prüfung für Google Ad Manager Rewarded Ads Web angehen.

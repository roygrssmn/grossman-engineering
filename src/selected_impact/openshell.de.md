## Warum ich die Umgebung aufgebaut habe

Ich wollte OpenShell ausprobieren und Coding-Agenten einen klarer begrenzten Arbeitsbereich geben. Sie sollten Code bearbeiten und Werkzeuge ausführen können, ohne weitreichenden Zugriff auf meine Entwicklungsumgebung zu erhalten.

Ich wollte lokal so arbeiten, wie ich es auch in einer Teamumgebung erwarten würde: mit klaren Berechtigungen, wiederholbarer Einrichtung und dokumentierter Wiederherstellung. Echte Schlüssel und die Gateway-Administration sollten außerhalb des Arbeitsbereichs der Agenten bleiben.

## Was ich aufgebaut habe

Der Workflow nutzt einen Checkout pro Repository innerhalb von OpenShell. Codex, VS Code und Jupyter arbeiten mit denselben Projektdateien. Echte Anwendungsschlüssel und die Gateway-Administration bleiben auf dem Mac-Host. Ich habe Konfigurationsbeispiele, Startskripte, Betriebsanleitungen und Schritte zur Wiederherstellung ergänzt.

[![OpenShell-Umgebung: Coding-Agenten nutzen einen Checkout in der VM; Zugangsdaten und Administration bleiben auf dem Host.](/diagrams/openshell-workspace.de.svg) Diagramm in voller Größe öffnen](/diagrams/openshell-workspace.de.svg)

*Die lokale Architektur: ein Checkout pro Repository innerhalb von OpenShell, mit Zugangsdaten und Administration auf dem Host. Die Farben kennzeichnen die vorgesehenen Zugriffsgrenzen.*

## Was ich geprüft habe

VS Code öffnete meine Dateien, aber das Terminal startete nicht. Hinter dem `forkpty`-Fehler steckten zwei gesperrte Gerätepfade: `/dev/ptmx` und `/dev/pts`. Ich gab genau diese Pfade frei, sicherte meine Arbeit, erstellte die VM neu und spielte die Sicherung zurück. Danach prüfte ich, ob das Terminal funktionierte und meine Git-Historie sowie die nicht committeten Änderungen noch da waren.

Als Praxistest für Jupyter verwendete ich das Taxi-Notebook. Alle 18 Zellen liefen in der Projektumgebung, einschließlich Modelltraining und lokaler MLflow-Registrierung, ohne den Notebook-Code zu ändern.

Für die Hilfsskripte habe ich außerdem Tests für fehlgeschlagene Starts, zurückgebliebene Prozesse und das Laden der Konfiguration ergänzt. Die Tests nutzen simulierte Dienste und Einstellungen. VS Code und Jupyter habe ich direkt in der laufenden Umgebung geprüft.

## Warum ich das wichtig finde

Ich sehe Entwicklungsumgebungen mit Sandboxing als eine zunehmend wichtige Grundlage für Coding-Agenten.

> ### Projektkontext
>
> * **Umfang:** Lokale Entwicklung auf einem Apple-Silicon-Mac mit nativem OpenShell 0.1.10
> * **Mein Beitrag:** Workflow-Design, Integration, Konfigurationsbeispiele, Hilfsskripte, Tests und Betriebsdokumentation
> * **Beispiele:** Demo Radar, DemoLogic und Jupyter-Notebooks
> * **Grenzen:** Die dokumentierten Zugriffsgrenzen beschreiben das vorgesehene Konzept, keine Sicherheitsgarantie. Der Leitfaden hält [geprüfte Abläufe und bekannte Einschränkungen](https://github.com/roygrssmn/openshell-dev-guide/blob/main/INSTALL.md#known-limits) fest.

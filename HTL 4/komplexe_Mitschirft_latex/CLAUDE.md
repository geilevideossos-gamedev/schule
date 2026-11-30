# Mitschriften und Lernzusammenfassungen (KSN, MTRS)

Pro Fach ein Ordner (`KSN_4/`, `MTRS_4/`) mit `Vorlage/`, `Traskkripte/` (Whisper-Transkripte, erzeugt mit `transkribieren.py`), Folien bzw. PDFs (`Input-Slides/` bzw. `Input-PDF/`), Abgaben (`Input-Aufgaben/`), `Mitschrift/` (`Mitschrift_<Fach>_<N>.tex`) und `Lernzusammenfassung/` (`Lernzusammenfassung_<Fach>.tex`). Neue Dateien immer aus `Vorlage/` erzeugen. Kompilieren im jeweiligen Ordner mit `latexmk -pdf -interaction=nonstopmode -file-line-error <datei>.tex`, bis es ohne Fehler und ohne Overfull-Warnungen durchläuft.

## Regeln für Mitschriften

1. **Das Transkript bestimmt den Inhalt.** Aufbau und Umfang richten sich danach, worüber die Lehrperson gesprochen hat und wie lange und wie betont. Was sie ausführlich erklärt oder wiederholt, bekommt viel Platz. Was sie nur streift, bekommt eine Zeile.
2. **Folien sind nur Hilfsmittel.** Formeln, Schreibweisen und Skizzen anhand der Folien korrekt übernehmen. Folien geben aber weder die Gliederung noch den Umfang vor.
3. **Nicht besprochener Folieninhalt wird nicht ausgearbeitet.** Am Ende jeder Mitschrift steht der Abschnitt `\section*{Nur auf den Folien, nicht besprochen}` mit einer Zeile pro Punkt (Thema, Foliennummer). Diese Punkte kommen in der Lernzusammenfassung in Kapitel 0 in die Liste „Nachfragen, ob testrelevant“.
4. **Mathe nur, wenn vorgerechnet oder erklärt.** Herleitungen, die die Lehrperson übersprungen hat, weglassen. Verwendete Formeln mit Einheiten angeben (`formelbox` mit `groessen`).
5. **Betonungen als Testhinweis.** „Das ist wichtig“, „das kommt“, „merkt euch“, „das sollt ihr erklären können“ und Wiederholungen werden mit `\testhinweis[Kurztitel]{...}` markiert.
6. **Keine Zeitstempel**, nirgends (auch nicht in `\unklar{...}`; die Stelle über das Thema beschreiben).
7. **Überschriften nach Thema benennen.** Keine Foliennummern und keine Zeit- oder Folienbereiche in Überschriften. Foliennummern höchstens als kurzer Verweis im Text, wenn man dort etwas nachschlagen sollte.
8. **Lernstoff statt Gesprächsprotokoll.** Kein „dann sagt er“, kein „danach geht es um“. Knapp und sachlich. Statt eines Ablaufs steht oben die Box `schwerpunkte`: worüber am längsten gesprochen und was betont wurde, nach Gewicht.

## Weitere Konventionen

- Einheit ohne Aufnahme: oben in den Informationen vermerken. Quellen sind die Wiederholung am Anfang der nächsten Einheit und die Folien dazwischen. Was nur von Folien stammt, mit `\nurfolie` („nur Folie, Gewichtung unbekannt“) kennzeichnen.
- Whisper-Verhörer sinngemäß korrigieren (z. B. „Clear-Faktor“ = Klirrfaktor). Unverständliches mit `\unklar{...}`, eigene Ergänzungen mit `\ergaenzung{...}`, echte Widersprüche zwischen Unterricht und Folien mit `\nachfragen{...}`. Widersprüche zwischen Folie und Fachliteratur als `\ergaenzung` auflösen.
- Übungsphasen, Gespräche in der Klasse und Erkennungsfehler („Vielen Dank fürs Zuschauen“) weglassen.
- Eigene Abgaben werden in der Mitschrift kurz beschrieben, die Bewertung mit `\richtig`, `\teilweise`, `\falsch` steht in der Lernzusammenfassung, Kapitel 4.

## Lernzusammenfassung

- Kapitel 0 bis 5 laut Vorlage: 0 Testhinweise (alle `\testhinweis` gesammelt, Kurzliste, „Nachfragen, ob testrelevant“, offene Fragen), 1 großes Bild, 2 Themen im Detail, 3 Zum Auswendiglernen, 4 Üben, 5 Update-Verlauf.
- Gewichtung wie in den Mitschriften: Betontes steht vorne und ausführlich. In Kapitel 2 verweist `\siehetest` auf Kapitel 0 statt die Testhinweise zu wiederholen.
- Kapitel 3 enthält nur Formeln, die im Unterricht verwendet wurden, mit Einheiten.
- Zusatzübungen nur zu besprochenem Stoff, im Stil der Unterrichtsbeispiele.
- Jede Änderung im Update-Verlauf eintragen.

## Technik

- LaTeX-Dateien nicht per Bash-Heredoc schreiben, dabei gehen `\\` verloren. Write/Edit verwenden oder ein Python-Skript, das mit Write angelegt wurde.
- Vor einem Neuaufbau die bestehenden Dateien nach `<Fach>/_backup_<JJJJ-MM-TT>/` sichern.

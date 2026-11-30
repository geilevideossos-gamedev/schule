import json
from pathlib import Path

DATEI = Path(__file__).with_name("notizen.json")


def laden():
    try:
        with open(DATEI, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []
    except json.JSONDecodeError:
        print("Datei beschädigt, starte mit leerer Liste.")
        return []


def speichern(notizen):
    with open(DATEI, "w", encoding="utf-8") as f:
        json.dump(notizen, f, ensure_ascii=False, indent=2)


def zahl_abfragen(text, minimum, maximum):
    while True:
        try:
            zahl = int(input(text))
            if not minimum <= zahl <= maximum:
                raise ValueError(f"muss zwischen {minimum} und {maximum} liegen")
            return zahl
        except ValueError as fehler:
            print(f"Ungültig: {fehler}")


def main():
    notizen = laden()
    print(f"{len(notizen)} Notizen geladen.")

    while True:
        print("\n1 Anzeigen  2 Hinzufügen  3 Löschen  4 Beenden")
        wahl = zahl_abfragen("Auswahl: ", 1, 4)

        if wahl == 1:
            if not notizen:
                print("Keine Notizen.")
            for nummer, notiz in enumerate(notizen, start=1):
                print(f"{nummer}. {notiz}")
        elif wahl == 2:
            text = input("Notiz: ").strip()
            if text:
                notizen.append(text)
                speichern(notizen)
        elif wahl == 3:
            if not notizen:
                print("Nichts zu löschen.")
                continue
            nummer = zahl_abfragen("Nummer: ", 1, len(notizen))
            geloescht = notizen.pop(nummer - 1)
            speichern(notizen)
            print(f"Gelöscht: {geloescht}")
        else:
            break


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nAbgebrochen.")
    finally:
        print("Programm beendet.")

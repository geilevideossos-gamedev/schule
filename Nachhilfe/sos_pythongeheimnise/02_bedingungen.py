punkte = float(input("Erreichte Punkte: "))
maximum = float(input("Maximale Punkte: "))

if maximum <= 0 or punkte < 0 or punkte > maximum:
    print("Ungültige Eingabe.")
else:
    prozent = punkte / maximum * 100

    if prozent >= 87.5:
        note = 1
    elif prozent >= 75:
        note = 2
    elif prozent >= 62.5:
        note = 3
    elif prozent >= 50:
        note = 4
    else:
        note = 5

    if note == 1:
        text = "Sehr gut"
    elif note == 2:
        text = "Gut"
    elif note == 3:
        text = "Befriedigend"
    elif note == 4:
        text = "Genügend"
    else:
        text = "Nicht genügend"

    print(round(prozent, 1), "% -> Note", note, "(" + text + ")")

    if note == 4 and prozent < 55:
        print("Knapp positiv.")
    elif note == 5 and not prozent < 45:
        print("Knapp negativ.")

    status = "positiv" if note < 5 else "negativ"
    print("Die Arbeit ist", status)

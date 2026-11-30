messwerte = []

print("Gib Messwerte ein (leere Eingabe beendet):")
while True:
    eingabe = input("> ").strip()
    if eingabe == "":
        break
    messwerte.append(float(eingabe.replace(",", ".")))

if len(messwerte) == 0:
    print("Keine Werte eingegeben.")
else:
    durchschnitt = sum(messwerte) / len(messwerte)
    sortiert = sorted(messwerte)

    print(f"\nAnzahl:       {len(messwerte)}")
    print(f"Minimum:      {min(messwerte)}")
    print(f"Maximum:      {max(messwerte)}")
    print(f"Durchschnitt: {durchschnitt:.2f}")
    print(f"Sortiert:     {sortiert}")
    print(f"3 kleinste:   {sortiert[:3]}")
    print(f"3 größte:     {sortiert[-3:]}")
    print(f"Rückwärts:    {messwerte[::-1]}")

    ueber_schnitt = [w for w in messwerte if w > durchschnitt]
    gerundet = [round(w) for w in messwerte]
    print(f"Über Schnitt: {ueber_schnitt}")
    print(f"Gerundet:     {gerundet}")

    print()
    for nummer, wert in enumerate(messwerte, start=1):
        print(f"Messung {nummer}: {wert:7.2f} {'#' * min(int(wert), 50)}")

    alias = messwerte
    kopie = messwerte.copy()
    alias.append(999)
    print(f"\nNach alias.append(999): Original hat {len(messwerte)} Werte, Kopie hat {len(kopie)}")

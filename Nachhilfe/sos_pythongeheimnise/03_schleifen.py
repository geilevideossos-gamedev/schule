import random

geheim = random.randint(1, 100)
versuche = 0

print("Ich denke an eine Zahl zwischen 1 und 100.")

while True:
    eingabe = input("Dein Tipp (q zum Aufgeben): ")

    if eingabe == "q":
        print("Schade, die Zahl war", geheim)
        break

    if not eingabe.isdigit():
        print("Bitte eine Zahl eingeben.")
        continue

    tipp = int(eingabe)
    versuche += 1

    if tipp < geheim:
        print("Zu klein.")
    elif tipp > geheim:
        print("Zu groß.")
    else:
        print("Richtig! Du hast", versuche, "Versuche gebraucht.")
        break











print("\nEinmaleins von 7:")
for i in range(1, 11):
    print(i, "x 7 =", i * 7)

print("\nGerade Zahlen bis 20:", end=" ")
for i in range(0, 21, 2):
    print(i, end=" ")
print()

print("\nStern-Quadrat:")
for x in range(1, 6):
    for y in range(1, 6):
        print("*", end=" ")
    print()






















"""
print("\nStern-Quadrat:")
for x in range(1, 6):
    for y in range(1, 6):
        print("*")
    print()
"""


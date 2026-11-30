print("Aufgabe 1:")
n = 1
while n < 10:
    print(n)
    n = n + 1

print("\nAufgabe 1a) 9 bis 1 rückwärts:")
n = 9
while n > 0:
    print(n)
    n = n - 1

print("\nAufgabe 1b) Komplizierte Schleife:")
n = 1
while n < 6:
    m = 1
    while m < n:
        print(m)
        m = m + 1
    n = n + 1

print("\nAufgabe 1c) Nichtquadratzahlen von 1 bis 81:")
k = 1
while k < 9:
    z = k * k + 1
    while z < (k + 1) * (k + 1):
        print(z)
        z = z + 1
    k = k + 1

print("\nAufgabe 2a) Alle Hasennamen:")
H = ["Baukel", "Hoppel", "Klopfer", "Schnuffel", "Lotti", "Felix", "Nina", "Rudi", "Pünktchen", "Flocke"]
i = 0
while i < len(H):
    print(H[i])
    i = i + 1

print("\nAufgabe 2b) Hasennamen von H bis Q:")
i = 0
while i < len(H):
    if H[i][0] >= "H" and H[i][0] <= "Q":
        print(H[i])
    i = i + 1

print("\nAufgabe 3) Ratespiel:")
print("Denk dir eine Zahl zwischen 0 und 100.")
unten = 0
oben = 100
fragen = 0
while unten < oben:
    x = (unten + oben) // 2
    print("Ist deine Zahl größer als", x, "?")
    antwort = input("ja/nein: ")
    if antwort == "ja":
        unten = x + 1
    elif antwort == "nein":
        oben = x
    else:
        print("Bitte nur ja oder nein eingeben.")
        continue
    fragen = fragen + 1
print("Deine Zahl ist", unten, "- ich habe", fragen, "Fragen gebraucht.")

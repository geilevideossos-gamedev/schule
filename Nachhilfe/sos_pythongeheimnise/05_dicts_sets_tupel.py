text = input("Gib einen Satz ein: ")

woerter = text.lower().replace(",", "").replace(".", "").replace("!", "").replace("?", "").split()

if not woerter:
    print("Kein Text eingegeben.")
else:
    haeufigkeit = {}
    for wort in woerter:
        haeufigkeit[wort] = haeufigkeit.get(wort, 0) + 1

    print("\nWorthäufigkeit:")
    for wort, anzahl in sorted(haeufigkeit.items(), key=lambda paar: paar[1], reverse=True):
        print(f"  {wort:12} {anzahl}")

    einzigartig = set(woerter)
    vokale = set("aeiouäöü")
    buchstaben = set(text.lower())
    print(f"\nVorkommende Vokale: {sorted(vokale & buchstaben)}")
    print(f"Fehlende Vokale:    {sorted(vokale - buchstaben)}")

    statistik = (len(woerter), len(einzigartig), max(woerter, key=len))
    gesamt, verschieden, laengstes = statistik
    print(f"{gesamt} Wörter, {verschieden} verschiedene, längstes: {laengstes}")

kontakte = {
    "Anna": {"telefon": "0664 1234567", "stadt": "Graz"},
    "Ben": {"telefon": "0676 7654321", "stadt": "Wien"},
}
kontakte["Clara"] = {"telefon": "0650 1112223", "stadt": "Linz"}
kontakte["Ben"]["stadt"] = "Salzburg"

print("\nKontakte:")
for name, daten in kontakte.items():
    print(f"  {name:6} {daten['telefon']:14} {daten['stadt']}")

suche = "Dora"
print(f"\n{suche} vorhanden: {suche in kontakte}")
print(f"Städte: {sorted({d['stadt'] for d in kontakte.values()})}")

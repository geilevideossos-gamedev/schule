class Bankkonto:
    def __init__(self, inhaber, kontostand=0):
        self.inhaber = inhaber
        self.kontostand = kontostand
        self.buchungen = []

    def einzahlen(self, betrag):
        if betrag <= 0:
            raise ValueError("Betrag muss positiv sein.")
        self.kontostand += betrag
        self.buchungen.append(("Einzahlung", betrag))

    def abheben(self, betrag):
        if betrag <= 0:
            raise ValueError("Betrag muss positiv sein.")
        if betrag > self.kontostand:
            raise ValueError("Nicht genug Guthaben.")
        self.kontostand -= betrag
        self.buchungen.append(("Abhebung", -betrag))

    def ueberweisen(self, ziel, betrag):
        self.abheben(betrag)
        ziel.einzahlen(betrag)

    def auszug(self):
        print(f"\nKontoauszug {self.inhaber}")
        for art, betrag in self.buchungen:
            print(f"  {art:12} {betrag:+10.2f} €")
        print(f"  {'Stand':12} {self.kontostand:10.2f} €")


anna = Bankkonto("Anna", 100)
ben = Bankkonto("Ben")

anna.einzahlen(50)
anna.ueberweisen(ben, 80)
ben.abheben(30)

try:
    ben.abheben(1000)
except ValueError as fehler:
    print(f"Fehler bei Ben: {fehler}")

anna.auszug()
ben.auszug()

print(f"\nanna und ben sind verschiedene Objekte: {anna is not ben}")
print(f"Typ von anna: {type(anna).__name__}")
print(f"Attribute von anna: {vars(anna)}")

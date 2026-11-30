class Widerstand:
    FARBEN = {
        "schwarz": 0, "braun": 1, "rot": 2, "orange": 3, "gelb": 4,
        "grün": 5, "blau": 6, "violett": 7, "grau": 8, "weiß": 9,
    }
    anzahl = 0

    def __init__(self, ohm):
        self.ohm = ohm
        Widerstand.anzahl += 1

    @property
    def ohm(self):
        return self._ohm

    @ohm.setter
    def ohm(self, wert):
        if wert <= 0:
            raise ValueError("Widerstand muss größer als 0 sein.")
        self._ohm = wert

    @classmethod
    def aus_farbcode(cls, ring1, ring2, ring3):
        wert = (cls.FARBEN[ring1] * 10 + cls.FARBEN[ring2]) * 10 ** cls.FARBEN[ring3]
        return cls(wert)

    @staticmethod
    def formatieren(ohm):
        for grenze, praefix in ((1e6, "M"), (1e3, "k")):
            if ohm >= grenze:
                return f"{ohm / grenze:.4g} {praefix}Ω"
        return f"{ohm:.4g} Ω"

    def __str__(self):
        return self.formatieren(self.ohm)

    def __repr__(self):
        return f"Widerstand({self.ohm!r})"

    def __add__(self, anderer):
        return Widerstand(self.ohm + anderer.ohm)

    def __or__(self, anderer):
        return Widerstand(self.ohm * anderer.ohm / (self.ohm + anderer.ohm))

    def __eq__(self, anderer):
        return isinstance(anderer, Widerstand) and abs(self.ohm - anderer.ohm) < 1e-9

    def __lt__(self, anderer):
        return self.ohm < anderer.ohm


r1 = Widerstand(1000)
r2 = Widerstand(2200)
r3 = Widerstand.aus_farbcode("gelb", "violett", "rot")

print(f"r1 = {r1}, r2 = {r2}, r3 = {r3}")
print(f"repr von r3: {r3!r}")
print(f"Reihe    r1 + r2       = {r1 + r2}")
print(f"Parallel r1 | r2       = {r1 | r2}")
print(f"Gemischt (r1 + r2) | r3 = {(r1 + r2) | r3}")
print(f"r1 == Widerstand(1000): {r1 == Widerstand(1000)}")
print(f"Sortiert: {sorted([r2, r3, r1])}")
print(f"Formatieren ohne Objekt: {Widerstand.formatieren(3_300_000)}")

try:
    r1.ohm = -5
except ValueError as fehler:
    print(f"Fehler: {fehler}")

print(f"Es wurden insgesamt {Widerstand.anzahl} Widerstand-Objekte erzeugt.")

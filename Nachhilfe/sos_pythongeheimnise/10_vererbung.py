import random
from abc import ABC, abstractmethod
from dataclasses import dataclass, field


@dataclass
class Gegenstand:
    name: str
    bonus: int


@dataclass
class Inventar:
    gegenstaende: list[Gegenstand] = field(default_factory=list)

    def hinzufuegen(self, gegenstand):
        self.gegenstaende.append(gegenstand)

    def gesamtbonus(self):
        return sum(g.bonus for g in self.gegenstaende)


class Charakter(ABC):
    def __init__(self, name, leben, staerke):
        self.name = name
        self.leben = leben
        self.max_leben = leben
        self.staerke = staerke
        self.inventar = Inventar()

    @property
    def lebt(self):
        return self.leben > 0

    def schaden_nehmen(self, schaden):
        self.leben = max(0, self.leben - schaden)

    @abstractmethod
    def angreifen(self, ziel):
        ...

    def __str__(self):
        return f"{self.name} ({type(self).__name__}) {self.leben}/{self.max_leben} HP"


class Krieger(Charakter):
    def __init__(self, name):
        super().__init__(name, leben=120, staerke=12)
        self.ruestung = 3

    def schaden_nehmen(self, schaden):
        super().schaden_nehmen(max(0, schaden - self.ruestung))

    def angreifen(self, ziel):
        schaden = self.staerke + self.inventar.gesamtbonus() + random.randint(0, 5)
        print(f"{self.name} schlägt mit dem Schwert zu: {schaden} Schaden")
        ziel.schaden_nehmen(schaden)


class Magier(Charakter):
    def __init__(self, name):
        super().__init__(name, leben=80, staerke=6)
        self.mana = 30

    def angreifen(self, ziel):
        if self.mana >= 10:
            self.mana -= 10
            schaden = self.staerke * 3 + self.inventar.gesamtbonus()
            print(f"{self.name} wirkt einen Feuerball: {schaden} Schaden (Mana {self.mana})")
        else:
            self.mana += 5
            schaden = self.staerke
            print(f"{self.name} hat kein Mana und schlägt mit dem Stab: {schaden} Schaden")
        ziel.schaden_nehmen(schaden)


class Heiler(Magier):
    def __init__(self, name):
        super().__init__(name)
        self.heilungen = 2

    def angreifen(self, ziel):
        if self.heilungen > 0 and self.leben < self.max_leben // 2:
            self.heilungen -= 1
            geheilt = min(25, self.max_leben - self.leben)
            self.leben += geheilt
            print(f"{self.name} heilt sich um {geheilt} HP ({self.heilungen} übrig)")
        else:
            super().angreifen(ziel)


def kampf(a, b):
    runde = 1
    while a.lebt and b.lebt:
        print(f"\n--- Runde {runde} ---")
        a.angreifen(b)
        if b.lebt:
            b.angreifen(a)
        print(a)
        print(b)
        runde += 1
    sieger = a if a.lebt else b
    print(f"\n{sieger.name} gewinnt!")
    return sieger


def main():
    krieger = Krieger("Brakus")
    heiler = Heiler("Lyra")
    krieger.inventar.hinzufuegen(Gegenstand("Eisenschwert", 4))
    heiler.inventar.hinzufuegen(Gegenstand("Kristallstab", 6))

    try:
        Charakter("Niemand", 1, 1)
    except TypeError as fehler:
        print(f"Abstrakte Klasse: {fehler}")

    for held in (krieger, heiler):
        print(f"{held} | Charakter: {isinstance(held, Charakter)} | Magier: {isinstance(held, Magier)}")

    print(f"Methodenreihenfolge Heiler: {[k.__name__ for k in Heiler.__mro__]}")
    print(f"Inventar Lyra: {heiler.inventar}")

    kampf(krieger, heiler)


if __name__ == "__main__":
    main()

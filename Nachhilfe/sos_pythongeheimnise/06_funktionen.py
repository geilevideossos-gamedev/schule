def begruessen(name, gruss="Hallo"):
    return f"{gruss}, {name}!"


def celsius_zu_fahrenheit(celsius):
    return celsius * 9 / 5 + 32


def statistik(*zahlen):
    if not zahlen:
        return None, None, None
    return min(zahlen), max(zahlen), sum(zahlen) / len(zahlen)


def ist_primzahl(n):
    if n < 2:
        return False
    for teiler in range(2, int(n ** 0.5) + 1):
        if n % teiler == 0:
            return False
    return True


def fakultaet(n):
    if n <= 1:
        return 1
    return n * fakultaet(n - 1)


def addiere(a, b):
    return a + b


def rechne(a, b, operation):
    return operation(a, b)


def main():
    name = input("Name: ")
    print(begruessen(name))
    print(begruessen(name, gruss="Servus"))

    for c in (-10, 0, 25, 100):
        print(f"{c:5} °C = {celsius_zu_fahrenheit(c):6.1f} °F")

    kleinste, groesste, schnitt = statistik(4, 8, 15, 16, 23, 42)
    print(f"Min {kleinste}, Max {groesste}, Schnitt {schnitt:.2f}")

    primzahlen = [n for n in range(50) if ist_primzahl(n)]
    print(f"Primzahlen unter 50: {primzahlen}")

    print(f"10! = {fakultaet(10)}")

    print(f"rechne(3, 4, addiere) = {rechne(3, 4, addiere)}")
    print(f"rechne(3, 4, lambda)  = {rechne(3, 4, lambda a, b: a * b)}")


if __name__ == "__main__":
    main()

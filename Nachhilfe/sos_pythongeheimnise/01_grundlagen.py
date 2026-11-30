name = input("Wie heißt du? ")
alter = int(input("Wie alt bist du? "))
groesse = float(input("Wie groß bist du in Metern? "))

tage = alter * 365
in_zehn_jahren = alter + 10
ist_volljaehrig = alter >= 18

print("Hallo", name , "penis")
print(f"Du bist ungefähr {tage} Tage alt.")
print(f"In 10 Jahren bist du {in_zehn_jahren}.")
print(f"Größe in cm: {groesse * 100:.0f}")
print(f"Volljährig: {ist_volljaehrig}")

print(type(name), type(alter), type(groesse), type(ist_volljaehrig))
print(f"{name} hat {len(name)} Buchstaben, in Großbuchstaben: {name.upper()}")
print(f"19 / 5 = {19 / 5}, 19 // 5 = {19 // 5}, 19 % 5 = {19 % 5}, 2 ** 10 = {2 ** 10}")


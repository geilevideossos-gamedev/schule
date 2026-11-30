/**
 * Vererbung: Keyword - extends
 * a) Wir machen eine Klasse Mensch mit Vorname, Nachname, Geburstdatum
 * b) Klasse Student erweitert Mensch um Studienrichtung, Matrikelnummer
 * c) Klasse Arbeiter erweiter Mensch um Beruf, Einkommen
 * d) geheime Aufgabe kommt noch....
 * Grundsätzlich sollst du jetzt die Parent Klasse erzeugen und dann die child Klassen
 * (java spezifisch es gibt keine Mehrfach vererbung, das heißt eine Klasse kann nicht mehr als eine Klasse erweitern. (Interfaces)
 */

public class Main {
    public static void main(String[] args) {
        Mensch mensch = new Mensch("Hans", "Müller", "15.03.1980");
        Student student = new Student("Max", "Weber", "10.07.2003", "Informatik", "231234567");
        Arbeiter arbeiter = new Arbeiter("Anna", "Schmidt", "22.05.1990", "Programmierer", 3500.50);

        System.out.println("Vererbungs-Beispiele ");
        System.out.println(mensch);
        System.out.println(student);
        System.out.println(arbeiter);
    }
}



}import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        /*
         * Konsoleneingabe ohn Datentypenüberprüfung
         * mittels Scanner Klasse
         */
        //eingabe eines Int wertes und eingabe eines int Werts: (eingabe[eingabe soll nicht in der nächste zeile sein])
        Scanner scanner = new Scanner(System.in);

        // validate integer input
        System.out.print("Bitte geben Sie eine ganze Zahl ein: ");
        int ganzeZahl;
        while (true) {
            if (scanner.hasNextInt()) {
                ganzeZahl = scanner.nextInt();
                break;
            } else {
                System.out.println("Das ist keine gültige ganze Zahl. Bitte erneut eingeben.");
                scanner.next(); // konsumiert den ivaliden token
                System.out.print("Bitte geben Sie eine ganze Zahl ein: ");
            }
        }
        System.out.println("Sie haben die Zahl " + ganzeZahl + " eingegeben.");

        // validate double input
        System.out.print("Bitte geben Sie eine Kommazahl ein: ");
        double kommazahl;
        while (true) {
            if (scanner.hasNextDouble()) {
                kommazahl = scanner.nextDouble();
                break;
            } else {
                System.out.println("Das ist keine gültige Kommazahl. Bite erneut eingeben (z.B. 3,14).");
                scanner.next(); // konsumiert den ivaliden token
                System.out.print("Bite geben Sie eine Kommazahl ein: ");
            }
        }
        System.out.println("Sie haben die Zahl " + kommazahl + " eingegeben.");

        scanner.close();
    }
}

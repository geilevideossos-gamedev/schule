import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String eingabe;

        while (true) {
            System.out.print("Geben Sie einen Wert ein (oder 'exit' zum Beenden): ");
            eingabe = scanner.nextLine();

            if (eingabe.equalsIgnoreCase("exit")) {
                break; // Programm beenden
            }

            // Überprüfung auf Inte
            if (eingabe.matches("-?\\d+")) {
                System.out.println("Eingegebener Wert ist ein Integer: " + eingabe);
            }
            // Überprüfung auf Double (mit Komma oder Punkt)
            else if (eingabe.matches("-?\\d+[.,]\\d+")) {
                System.out.println("Eingegebener Wert ist ein Double: " + eingabe.replace(',', '.'));
            }
            // Überprüfung auf Character
            else if (eingabe.length() == 1) {
                System.out.println("Eingegebener Wert ist ein Character: " + eingabe);
            }
            // Ansonsten String
            else {
                System.out.println("Eingegebener Wert ist ein String: " + eingabe);
            }
        }

        scanner.close();
    }
}
//rechteck berechnen umfang und fläche
public class Main {
    /**
     * Dieses Programm berechnet die Fläche und den Umfang eines Rechtecks basierend auf den vorgebenen Längen- und Breitenwerten im Code.
     * @param args
     */
    public static void main(String[] args) {
        demoOldRechteck();
        demoNewRechteck();
    }

    // Demonstration mit Default-Konstruktor und Settern
    public static void demoOldRechteck() {
        Rechteck rechteck = new Rechteck();
        rechteck.setBreite(25.4);
        rechteck.setLaenge(4.5);

        System.out.println("Demo Old Rechteck:");
        System.out.println("Laenge ist: " + rechteck.getLaenge());
        System.out.println("Breite ist: " + rechteck.getBreite());
        System.out.println("Fläche ist: " + rechteck.berechneFlaeche());
        System.out.println("Umfang ist: " + rechteck.berechneUmfang());
        System.out.println();
    }

    // Demonstration mit parametriertem Konstruktor
    public static void demoNewRechteck() {
        Rechteck rechteckNeu = new Rechteck(3.5, 6.4);

        System.out.println("Demo New Rechteck:");
        System.out.println("Laenge ist: " + rechteckNeu.getLaenge());
        System.out.println("Breite ist: " + rechteckNeu.getBreite());
        System.out.println("Fläche ist: " + rechteckNeu.berechneFlaeche());
        System.out.println("Umfang ist: " + rechteckNeu.berechneUmfang());
        System.out.println();
    }
}

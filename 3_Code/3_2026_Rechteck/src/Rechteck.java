public class Rechteck {
    private double laenge;
    private double breite;

    /**
     * Default-Konstruktor der Klasse Rechteck
     */
    public Rechteck() {
        this.laenge = 0.0;
        this.breite = 0.0;
    }

    /**
     * Konstruktor der klasse Rechteck
     */
    public Rechteck(double laenge, double breite) {
        this.laenge = laenge;
        this.breite = breite;
    }

    // Methoden zur Berechnung
    public double berechneUmfang() {
        return 2 * (laenge + breite);
    }

    public double berechneFlaeche() {
        return laenge * breite;
    }

    // Getter und Setter
    public double getLaenge() {
        return laenge;
    }

    public void setLaenge(double laenge) {
        if (laenge > 0) {
            this.laenge = laenge;
        }
    }

    public double getBreite() {
        return breite;
    }

    public void setBreite(double breite) {
        // nur den Wert übernehmen, wenn er positiv ist (gültig ist)
        if (breite > 0) {
            this.breite = breite; // this ist die aktuelle Klasse
            // man kann auf alle Klassenvariablen und methoden zugreifen
        }
    }
}

public class Main {

    public static void main(String[] args) {
        //Objekt der Klasse GUI erzeugen
        GUI gui = new GUI();

        System.out.println("Betriebssystem           = " +System.getProperty("os.name"));
        System.out.println("Architektur              = " +System.getProperty("os.arch"));
        System.out.println("Verzeichnistrenner       = " +System.getProperty("file.separator"));
        System.out.println("Benutzerverzeichnis      = " +System.getProperty("user.home"));
        System.out.println("Land                     = " +System.getProperty("user.country.format", System.getProperty("user.country")));
        System.out.println("Sprache                  = " +System.getProperty("user.language"));
        System.out.println("Java Hersteller          = " +System.getProperty("java.specification.vendor"));
        System.out.println("Datum                    = " +System.getProperty("java.version.date"));
        System.out.println("Name                     = " +System.getProperty("java.runtime.name"));
        System.out.println("Version                  = " +System.getProperty("java.runtime.version"));
        System.out.println("Home                     = " +System.getProperty("java.home"));
    }
}

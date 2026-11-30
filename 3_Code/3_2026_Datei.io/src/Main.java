import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        dateiLesenGanz();
    }

    //die ganze Datei auf einmal einlesen!
    static void dateiLesenGanz() {
        //wir befinden uns im Projektordner, also müssen wir den Pfad angeben
        //wenn man ins src Verzeichnis will und test.txt öffnen will "src/test.txt"
        String filePath = ".\\src\\test.txt"; //generisch
        try {
            String dateiinhalt = Files.readString(Path.of(filePath)); //pathof generisch
            System.out.println(dateiinhalt);
        } catch (IOException e) {
            System.out.println("Error: Fehler beim Lesen der Datei.");
        }
    }

    //die Datei zeilenweise einlesen!
    static void dateiLesenZeilenweise() {
        //TODO
    }

    //die Datei zeichenweise einlesen!
    static void dateiLesenZeichenweise() {
        //TODO
    }
}
import javax.net.ssl.HttpsURLConnection;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;

//json

import org.json.JSONException;
import org.json.JSONObject;


/**
 * Programm: CocktailDB ... Abfrage der https://www.thecocktaildb.com API
 * (a) Liste der Cocktails nach Alphabet abfragen (ComboBox)
 * (b) Durch Anwahl sollen die Zutaten erscheinen (Liste)
 * (c) Herstellungsbeschreibung auf Deutsch (TextArea)
 * (d) Liste der Cocktails nach einer bestimmten Zutat (ComboBox)
 *     Ob (a) oder (d) gilt, wird durch einen RadioButton bestimmt
 * -----------------------------
 * (z) Nice to have: Bilder des Cocktails
 * Test: https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita
 * Test: nach erstem BUchstaben:
 * https://www.thecocktaildb.com/api/json/v1/1/search.php?f=m
 */

public class Main {
    static public void main() {
        //Objeckt anlegen und anzeigen
        GUICocktail guiCocktail = new GUICocktail();
        Cocktail cocktail = new Cocktail();
    }
}

import org.json.JSONException;
import org.json.JSONObject;

import javax.net.ssl.HttpsURLConnection;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.MalformedURLException;
import java.net.URL;
import java.util.ArrayList;

public class Cocktail {
    //Classenvariablen fpr die Cocktails
    private String name;
    private String alkoholisch;
    private String zubereitung;
    private String glas;
    private String ersterBuchstabe;

    //

    private ArrayList<String> namelist = new ArrayList<>();

    //

    public Cocktail(){
        //init der Variablen
        ersterBuchstabe = "a";
        namesListe_befuellen();
    }

    private void namesListe_befuellen(){
        // Test API
        try {
            URL url = new URL("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=" + ersterBuchstabe);
            //öffnen einer https Verbindung
            HttpsURLConnection cocktailDB = (HttpsURLConnection) url.openConnection();
            //lese Stream öffnen
            BufferedReader in = new BufferedReader(new InputStreamReader(cocktailDB.getInputStream()));
            String eineZeile;
            //einlesen einer Zeile
            eineZeile = in.readLine();
            //den String dem zum Parsen übergeben
            JSONObject json = new JSONObject(eineZeile);
            //lies alle COcktail-Namen aus
            int anzahlDerCocktails = json.getJSONArray("drinks").length();
            System.out.println(anzahlDerCocktails);
            for(int i = 0; i < anzahlDerCocktails; i++){
                System.out.println(json.getJSONArray("drinks").getJSONObject(i).getString("strDrink"));
                System.out.println(json.getJSONArray("drinks").getJSONObject(i).getString("strAlcoholic"));
            }
            //lies die Anzahl alles Cocktail -Namen aus
            System.out.println(eineZeile);
            //lese Stream schließen
        } catch (MalformedURLException e){
            System.out.println("Error: URL Objekt");
        } catch (IOException e){
            System.out.println("Error: HTTP Adresse");
        }catch (JSONException e) {
            System.out.println("Error: JSON Objekt");
        }
    }
}

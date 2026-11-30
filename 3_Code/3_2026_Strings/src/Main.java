public class Main {
    public static void main(String[] args) {
        /*
        nicht primitiver Datentyp String
        */
        String text1 = new String( "Hello");
        String text2 = new String( "Hello");
        String text3 = text1;
        String text4 = new String( "hello");

        //Vergleiche die ersten zwei Texte mit einader und wenn sie gleichist soll gleich aus geben werden wenn nicht dann ausgeben nicht gleich
        if(text1 == text2)
        {
            System.out.println("text1 ist gleich text2");
        } else {
            System.out.println("text1 ist NICHT gleich text2");
        }

        if(text2 == text3){
            System.out.println("text2 ist gleich text3");
        } else {
            System.out.println("text2 ist NICHT gleich text3");
        }

        if(text1 == text4){
            System.out.println("text1 ist gleich text4");
        } else {
            System.out.println("text1 ist NICHT gleich text4");
        }

        //richtiger Textvergleich geht mit der Methode equals
        if(text1.equals(text2)){
            System.out.println("text1 ist gleich text2");
        } else {
            System.out.println("text1 ist NICHT gleich text2");
        }

        //zusammenfügen von Text mit + überladenen Operator
        System.out.println(text1 + " " + text4);

        //text4 in groß ausgeben ohne schleiefen
        System.out.println(text4.toUpperCase());
        //text1 in klein ausgeben ohne schleiefen
        System.out.println(text1.toLowerCase());
        //buchstabe an erster stele ausgeben und der letzten stele ausgeben von text1
        System.out.println("erstes zeichen ist: " + text1.charAt(0));
        System.out.println("letztes zeichen ist: " + text1.charAt(text1.length() - 1));
        // an welcher stele steht das e bei text 1
        System.out.println("das e steht an der stelle: " + text1.indexOf('e'));
        // das letze vorkommen von l bei text1
        System.out.println("das letzte vorkommen von l ist an der stelle: " + text1.lastIndexOf('l'));

        String text5 = "Hello World";
        //nur das word World von text5 ausgeben
        System.out.println(text5.substring(6, 11));
        String text6 = "Say Hello World for me MR.World. The World ist cooked.";
        //einmal noch das es immer World geht egal wie lang der text6 ist
        System.out.println(text6.substring(text6.indexOf("World"), text6.indexOf("World") + "World".length())); //nicht notwendig es geht leichter
        //einfacher
        System.out.println(text6.substring(text6.indexOf("World"), text6.indexOf("World") + 5));
        //in text5 alle kleine l durch kleine m ersetzen
        String text7 = text5.replace('l', 'm');
        System.out.println(text7);
        //csv ist super
        String csv = "Geilevideossos;Geilevideossos;Geilevideossos@example.com;geheim";
        //alles aus der csv einzelent untereinander ausgeben (variante 1)
        String[] parts = csv.split(";");
        for(String part : parts){
            System.out.println(part);}

        //zeilen abstand
        System.out.println();

        //alles aus der csv einzelent untereinander ausgeben (variante 2[hässlich])
        String vorname = csv.substring(csv.indexOf(";") + 1, csv.indexOf(";", csv.indexOf(";") + 1));
        String email = csv.substring(csv.indexOf(";", csv.indexOf(";") + 1) + 1, csv.indexOf(";", csv.indexOf(";", csv.indexOf(";") + 1) + 1));
        String ort = csv.substring(csv.indexOf(";", csv.indexOf(";", csv.indexOf(";") + 1) + 1) + 1);
        System.out.println("Vorname: " + vorname);
        System.out.println("Email: " + email);
        System.out.println("Ort: " + ort);




    }
}

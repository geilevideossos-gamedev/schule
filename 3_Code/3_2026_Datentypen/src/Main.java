
public class Main {
    public static void main(String[] args) {
        /**
         *  println > printf in java
         */
        System.out.printf("Hello World!\n");
        System.out.println("Hello World!");
        //primitive data types
        boolean boowerty = true; //1 bit (true or false)
        char uniCode = 'A';      //16 bit (Unterstützt verschiedene Zeichen)
        byte bytery = 12;       //8 bit
        short sWert = 32;    //16 bit
        int iWert = 64; //32 bit
        long lWert = 64; //64 bit
        //--------------------------------
        float fWert = 3.14f; //32 bit (f am Ende)
        double dWert = 3.14; //64 bit

        //nicht primitive data types
        String text = "Hello World"; //String ist eine Klasse
        //Arrays
        int zahlen1[];
        int []zahlen2; //standard
        int[] zahlen3[];

        /*
        Operatoren
        ============================
        ++, -- (Inkrement, Dekrement)
        +, -, *, /, % (Modulo)
        <<, >>, >>> (shift Operatoren)
        <, >, <=, >=, ==, != (Vergleichsoperatoren)
        ! (not[öfter in java])
        &, |, ^ (bit weise and, or, xor)
        &&, ||, == (logische and, or, gleich)
        ?: (ternärer Operator[if])
        =, +=, -=, *=, /=, %= (Zuweisungsoperatoren)
         */

        //das Java if..then..else Statement
        int a = 4;
        int b = 5;
        int min = 0;

        //suche den kleineren Wert (kassisches if..then..else)
        if (a < b) {
            min = a;
        } else {
            min = b;
        }

        //suche den kleineren Wert (ternärer Operator)
        min = (a < b) ? a : b;

        //die Zeile ersetzt das obere if..then..else (cool oder?)

        System.out.printf("min=%d\n", min);
        System.out.println("min=" + min+"cm");



    }
}

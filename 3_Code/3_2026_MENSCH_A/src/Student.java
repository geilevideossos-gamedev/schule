public class Student extends Mensch {
    private String studienrichtung;
    private String matrikelnummer;

    public Student(String vorname, String nachname, String geburtsdatum) {
        super(vorname, nachname, geburtsdatum);
        matrikelnummer = "";
        studienrichtung = "";
    }

    public Student(String vorname, String nachname, String geburtsdatum,
                   String studienrichtung, String matrikelnummer) {
        super(vorname, nachname, geburtsdatum);
        this.studienrichtung = studienrichtung;
        this.matrikelnummer = matrikelnummer;
    }


    public String getStudienrichtung() {
        return studienrichtung;
    }

    public String getMatrikelnummer() {
        return matrikelnummer;
    }

    public void setStudienrichtung(String studienrichtung) {
        this.studienrichtung = studienrichtung;
    }

    @Override
    public String toString() {
        return "Student{" +
                "vorname='" + getVorname() + '\'' +
                ", nachname='" + getNachname() + '\'' +
                ", alter=" + getAlter() +
                ", geburtsdatum='" + getGeburtsdatum() + '\'' +
                ", studienrichtung='" + studienrichtung + '\'' +
                ", matrikelnummer='" + matrikelnummer + '\'' +
                '}';
    }
}


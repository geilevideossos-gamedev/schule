public class Arbeiter extends Mensch {
    private String beruf;
    private double einkommen;

    public Arbeiter(String vorname, String nachname, String geburtsdatum,
                    String beruf, double einkommen) {
        super(vorname, nachname, geburtsdatum);
        this.beruf = beruf;
        this.einkommen = einkommen;
    }

    public String getBeruf() {
        return beruf;
    }

    public double getEinkommen() {
        return einkommen;
    }

    public void setEinkommen(double einkommen) {
        this.einkommen = einkommen;
    }

    // ...existing code...

    @Override
    public String toString() {
        return "Arbeiter{" +
                "vorname='" + getVorname() + '\'' +
                ", nachname='" + getNachname() + '\'' +
                ", alter=" + getAlter() +
                ", geburtsdatum='" + getGeburtsdatum() + '\'' +
                ", beruf='" + beruf + '\'' +
                ", einkommen=" + einkommen +
                '}';
    }
}

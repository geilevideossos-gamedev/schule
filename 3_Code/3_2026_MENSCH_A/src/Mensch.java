import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Mensch {
    private String vorname;
    private String nachname;
    private String geburtsdatum;

    public Mensch(String vorname, String nachname, String geburtsdatum) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.geburtsdatum = geburtsdatum;
    }

    public String getVorname() {
        return vorname;
    }

    public String getNachname() {
        return nachname;
    }

    public int getAlter() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd.MM.yyyy");
        LocalDate geburt = LocalDate.parse(geburtsdatum, formatter);
        LocalDate heute = LocalDate.now();
        return (int) ChronoUnit.YEARS.between(geburt, heute);
    }

    public String getGeburtsdatum() {
        return geburtsdatum;
    }

    @Override
    public String toString() {
        return "Mensch{" +
                "vorname='" + vorname + '\'' +
                ", nachname='" + nachname + '\'' +
                ", alter=" + getAlter() +
                ", geburtsdatum='" + geburtsdatum + '\'' +
                '}';
    }
}


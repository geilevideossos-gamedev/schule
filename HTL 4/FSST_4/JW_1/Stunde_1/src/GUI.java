import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class GUI extends JFrame {
    private JPanel panelMain;
    private JButton beendenButton;
    private JTextArea TextAnzeigeSettings;

    /**
     * Konstruktor: baut das Fenster aus GUI.form auf
     */
    public GUI() {
        setTitle("System-Settings");
        add(panelMain); // panel ins frame
        setDefaultCloseOperation(EXIT_ON_CLOSE); //fenster schließen needemt aic hdas programm
        TextAnzeigeSettings.setText(liesSystemSettings()); // Settings in die Textarea schreiben
        setLocation(350, 250);
        setUndecorated(true);
        getRootPane().setWindowDecorationStyle(JRootPane.FRAME);
        pack(); //kleinst mögliche größe reduzieren
        setVisible(true);

        beendenButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                System.exit(0); // Beenden des programms
            }
        });
    }
    private String liesSystemSettings(){
        String settings;

        settings="Betriebssystem           = " +System.getProperty("os.name") + "\n";
        settings+="Architektur              = " +System.getProperty("os.arch") + "\n";
        settings+="Verzeichnistrenner       = " +System.getProperty("file.separator") + "\n";
        settings+="Benutzerverzeichnis      = " +System.getProperty("user.home") + "\n";
        settings+="Land                     = " +System.getProperty("user.country.format", System.getProperty("user.country")) + "\n";
        settings+="Sprache                  = " +System.getProperty("user.language") + "\n";
        settings+="Java Hersteller          = " +System.getProperty("java.specification.vendor") + "\n";
        settings+="Datum                    = " +System.getProperty("java.version.date") + "\n";
        settings+="Name                     = " +System.getProperty("java.runtime.name") + "\n";
        settings+="Version                  = " +System.getProperty("java.runtime.version") + "\n";
        settings+="Home                     = " +System.getProperty("java.home") + "\n";

        return settings;
    }
}

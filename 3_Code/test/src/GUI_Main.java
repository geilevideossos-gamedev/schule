import javax.swing.*;

public class GUI_Main extends JFrame {
    private JPanel panel1;
    private JTextArea textArea1;
    private JButton beendenButton;
    private JButton okButton;
    private JList list1;

    public GUI_Main() {
        // Programm beim Schließen des JFrames beenden
        setDefaultCloseOperation(WindowConstants.EXIT_ON_CLOSE);
        // die "Zeichenfläche" dem JFrame hinzufügen
        add(panel1);
        // Bildschirm Position (linke obere Ecke des JFrames)
        setLocation(300, 250);
        // Programm Titel setzen
        setTitle("Erste GUI v1.0");
        // Fonts in die Liste laden (falls Methode existiert)
        // fillFontList();
        // auf optimale im Designer definierte Größe setzen
        pack();
        // JFrame anzeigen
        setVisible(true);

        beendenButton.addActionListener(e -> System.exit(0));
    }
}

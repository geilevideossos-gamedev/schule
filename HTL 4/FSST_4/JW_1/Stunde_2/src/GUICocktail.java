import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class GUICocktail extends JFrame{
    private JPanel panelMain;
    private JButton buttonBeenden;
    private JRadioButton radioButtonName;
    private JRadioButton radioButtonInhalt;
    private JList listCocktails;
    private JTextArea textAreaCocktails;

    public GUICocktail() {
        //das JPanel dem JFrame zuordenen
        add(panelMain);
        //Position des JFarmes
        setLocation(400,200);
        //Fenster schließen beendet die Software
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        // größe des fensters dem inhalt anpassen
        pack();
        //JFrame anzeigen
        setVisible(true);

        //Oberfläche bedignungen mittel Listener
        buttonBeenden.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                //Program beenden
                System.exit(0);
            }
        });
    }
}

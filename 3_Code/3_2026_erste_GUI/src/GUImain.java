import javax.swing.*;
import javax.swing.event.ChangeEvent;
import javax.swing.event.ChangeListener;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.util.ArrayList;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;

public class GUImain extends JFrame {
    private JButton buttonBeenden;
    private JPanel panelMain;
    private JTextArea textArea1;
    private JTextField textFieldWert;
    private JSlider sliderWert;
    private JButton buttonOk;
    private JSlider sliderTextsize;
    private JList list1;
    private JLabel labelFont;
    private JLabel labelWert;
    private JLabel Rot;
    private JLabel Gruen;
    private JLabel Blau;
    private JTextField textRot;
    private JTextField textBlau;
    private JTextField textGruen;

    // Methode zum Farben anpassen
    private void farbenanpassen() { //variante alla alesandro
        try {
            int rot = textRot.getText().isEmpty() ? 0 : Integer.parseInt(textRot.getText());
            int gruen = textGruen.getText().isEmpty() ? 0 : Integer.parseInt(textGruen.getText());
            int blau = textBlau.getText().isEmpty() ? 0 : Integer.parseInt(textBlau.getText());

            rot = Math.max(0, Math.min(255, rot));
            gruen = Math.max(0, Math.min(255, gruen));
            blau = Math.max(0, Math.min(255, blau));

            // Farbe auf die TextArea anwenden
            textArea1.setForeground(new Color(rot, gruen, blau));
        } catch (NumberFormatException ex) {
            System.out.println("Bitte nur ganze Zahlen (0-255) eingeben!");
        }
    }

    // Methode um Schriftart und Größe vom Label auf die TextArea zu übertragen
    private void schriftAufTextAreaUebernehmen() {
        textArea1.setFont(labelFont.getFont());
    }

    //Default Constructor
    public GUImain() {
        setTitle("Bedienoberfläche des Todessterns");
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLocation(200, 300);
        add(panelMain);
        pack();
        setVisible(true);

        //lade alle Systemschriftarten in ein String array und weise es der JList zu
        Font[] fonts = GraphicsEnvironment.getLocalGraphicsEnvironment().getAllFonts();
        ArrayList<String> fontNames = new ArrayList<>();
        for (Font font : fonts) {
            fontNames.add(font.getName());
        }
        fontNames.add("Mojangles");
        list1.setListData(fontNames.toArray(new String[0]));

        //Listener
        buttonBeenden.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                System.out.println("Button " + buttonBeenden.getText() + " wurde gedrückt");
                System.exit(0);
            }
        });
        buttonOk.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                textFieldWert.setText(labelWert.getText());
            }
        });
        sliderWert.addChangeListener(new ChangeListener() {
            @Override
            public void stateChanged(ChangeEvent e) {
                labelWert.setText(String.valueOf(sliderWert.getValue()));
            }
        });
        sliderTextsize.addChangeListener(new ChangeListener() {
            @Override
            public void stateChanged(ChangeEvent e) {
                String fontName = labelFont.getFont().getFontName();
                int size = sliderTextsize.getValue();
                labelFont.setFont(new Font(fontName, Font.PLAIN, size));
                // Schrift auch auf TextArea übernehmen
                schriftAufTextAreaUebernehmen();
            }
        });
        list1.addMouseListener(new MouseAdapter() {
            @Override
            public void mouseClicked(MouseEvent e) {
                if (e.getClickCount() == 2) {
                    if (e.getButton() == MouseEvent.BUTTON1) {
                        int index = list1.locationToIndex(e.getPoint());
                        if (index >= 0) {
                            String selected = (String) list1.getModel().getElementAt(index);
                            labelFont.setText(selected);
                            int size = sliderTextsize.getValue();
                            labelFont.setFont(new Font(selected, Font.PLAIN, size));
                            // Schrift auch auf TextArea übernehmen
                            schriftAufTextAreaUebernehmen();
                        }
                    }
                }
            }
        });

        // Farb-Listener: bei Enter in einem der drei Textfelder Farbe anpassen
        textRot.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                farbenanpassen();
            }
        });
        textGruen.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                farbenanpassen();
            }
        });
        textBlau.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                farbenanpassen();
            }
        });
    }
}
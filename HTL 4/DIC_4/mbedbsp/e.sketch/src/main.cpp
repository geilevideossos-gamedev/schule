#include "mbed.h"
#include "C12832_lcd.h"
#include "MMA7660.h"

// Hardware-Objekte gemäss Pin-Definitionen des mbed Application Boards
C12832_LCD lcd("lcd");          // LCD-Display initialisieren[cite: 3]
MMA7660 MMA(p28, p27);          // Beschleunigungssensor (SDA, SCL)[cite: 1]
AnalogIn pot1(p19);             // Potentiometer 1 (zum Löschen)[cite: 1]
AnalogIn pot2(p20);             // Potentiometer 2 (für Pinselgröße)[cite: 1]

int main() {
    // Startbildschirm vorbereiten
    lcd.cls();
    lcd.locate(0, 0);
    lcd.printf("Etch-a-Sketch mit Pinsel!");
    ThisThread::sleep_for(1000ms);
    lcd.cls();

    // Startposition in der Mitte des Displays (128 x 32 Pixel)
    float x = 64.0;
    float y = 16.0;

    // Letzten Potentiometer-Wert speichern, um das Löschen zu erkennen
    float last_pot1 = pot1.read();

    while (true) {
        // 1. Potentiometer 1 auslesen: Wenn gedreht, Bildschirm löschen
        float current_pot1 = pot1.read();
        if (fabs(current_pot1 - last_pot1) > 0.05) { // 5% Toleranzschwelle
            lcd.cls();
            x = 64.0;
            y = 16.0;
            last_pot1 = current_pot1;
        }

        // 2. Potentiometer 2 auslesen, um die Pinselgröße zu bestimmen (Radius 0 bis 4 Pixel)
        int brush_size = (int)(pot2.read() * 4.0); 

        // 3. Lagesensor (Beschleunigung) auslesen
        float ax = MMA.x();
        float ay = MMA.y();

        // 4. Position anpassen
        x -= ax * 1.5; 
        y += ay * 1.5; 

        // 5. Display-Grenzen einhalten (128x32 Pixel)
        if (x < 0)   x = 0;
        if (x > 127) x = 127;
        if (y < 0)   y = 0;
        if (y > 31)  y = 31;

        // 6. Pinsel zeichnen (sauber ohne Textartefakte)
        if (brush_size == 0) {
            lcd.pixel((int)x, (int)y, 1);
        } else {
            lcd.fillrect((int)x - brush_size, (int)y - brush_size, 
                         (int)x + brush_size, (int)y + brush_size, 1);
        }
        
        lcd.copy_to_lcd(); // Puffer auf das echte Display übertragen[cite: 3]

        // Kleine Pause für eine flüssige Framerate (ca. 20 FPS)
        ThisThread::sleep_for(50ms);
    }
}
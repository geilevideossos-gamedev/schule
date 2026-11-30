#include "mbed.h"
#include "C12832_lcd.h"
#include "MMA7660.h"
#include "SlidingWindow.h"


C12832_LCD lcd;
MMA7660 lage(p28, p27);
DigitalOut led1(LED1);
AnalogIn poti(p19);

Fenster fensterX;

int main()
{
    fensterInit(fensterX, 10);
    lcd.cls();

    if (lage.testConnection()) {
        led1 = 1;
    } else {
        lcd.locate(0, 0);
        lcd.printf("Sensor nicht gefunden!");
        while (1) {
        }
    }

    lcd.set_auto_up(0);

    while (1) {

        int groesse = 1 + (int)(poti.read() * (FENSTER_MAX - 1) + 0.5f);
        fensterSetGroesse(fensterX, groesse);

        float x = lage.x();
        float xMittel = fensterNeuerWert(fensterX, x);

        if (x > 1) x = 1;
        if (x < -1) x = -1;
        if (xMittel > 1) xMittel = 1;
        if (xMittel < -1) xMittel = -1;

        int posRoh = 6 + (x + 1) * 50;
        int posMittel = 6 + (xMittel + 1) * 50;

        lcd.fillrect(0, 0, 127, 31, 0);

        lcd.line(0, 15, 112, 15, 1);
        lcd.line(55, 0, 55, 31, 1);
        lcd.line(112, 0, 112, 31, 1);

        lcd.fillcircle(posRoh, 7, 6, 1);
        lcd.circle(posMittel, 24, 6, 1);

        lcd.locate(113, 12);
        lcd.printf("%d", fensterX.groesse);

        lcd.copy_to_lcd();

        ThisThread::sleep_for(50ms);
    }
}

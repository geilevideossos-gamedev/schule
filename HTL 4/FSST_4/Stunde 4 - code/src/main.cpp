#include "mbed.h"
#include "C12832_lcd.h"
#include "Menu.h"

C12832_LCD lcd;

char* items[] = {"Sinus", "White noise", "Rechteck", "Sensor 1", "Sensor 2"};

int main()
{
    int anzahl = sizeof(items) / sizeof(items[0]);
    Menu menu( lcd, items, anzahl );

    while (true) {
        int auswahl = menu.run();

        lcd.cls();
        lcd.locate( 0, 0 );
        lcd.printf( "Auswahl: %s", items[auswahl] );
        ThisThread::sleep_for( 2s );
    }
}

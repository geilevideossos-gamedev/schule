#include "Menu.h"

Menu::Menu( C12832_LCD& display, char** eintraege, int anzahl )
    : lcd( display ), hoch( p15, PullDown ), runter( p12, PullDown ), mitte( p14, PullDown )
{
    this->eintraege = eintraege;
    this->anzahl = anzahl;
    cursor = 0;
    oben = 0;
    zeilenhoehe = lcd.font[2];
    zeilen = lcd.height() / zeilenhoehe;
}

int Menu::run()
{
    draw();

    while (true) {
        int auswahl = update();
        if (auswahl != -1) {
            return auswahl;
        }
        ThisThread::sleep_for( 10ms );
    }
}

void Menu::draw()
{
    lcd.set_auto_up( 0 );
    lcd.cls();

    for (int i = 0; i < zeilen; i++) {
        int nummer = oben + i;
        if (nummer >= anzahl) {
            break;
        }

        lcd.locate( 0, i * zeilenhoehe );
        if (nummer == cursor) {
            lcd.printf( "> %s", eintraege[nummer] );
        } else {
            lcd.printf( "  %s", eintraege[nummer] );
        }
    }

    if (anzahl > zeilen) {
        int laenge = zeilen / anzahl * 32;
        int start = oben * 32 / anzahl;
        lcd.line( 127, 0, 127, 31, 1 );
        lcd.fillrect( 125, start, 127, start + laenge, 1 );
    }

    lcd.copy_to_lcd();
    lcd.set_auto_up( 1 );
}

int Menu::update()
{
    static int altHoch = 0;
    static int altRunter = 0;
    static int altMitte = 0;

    int jetztHoch = hoch.read();
    int jetztRunter = runter.read();
    int jetztMitte = mitte.read();
    int ergebnis = -1;

    if (jetztHoch == 1 && altHoch == 0 && cursor > 0) {
        cursor--;
        if (cursor < oben) {
            oben--;
        }
        draw();
    }

    if (jetztRunter == 1 && altRunter == 0 && cursor < anzahl - 1) {
        cursor++;
        if (cursor >= oben + zeilen) {
            oben++;
        }
        draw();
    }

    if (jetztMitte == 1 && altMitte == 0) {
        ergebnis = cursor;
    }

    if (jetztHoch != altHoch || jetztRunter != altRunter || jetztMitte != altMitte) {
        ThisThread::sleep_for( 50ms );
    }

    altHoch = jetztHoch;
    altRunter = jetztRunter;
    altMitte = jetztMitte;

    return ergebnis;
}

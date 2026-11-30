#pragma once
#include "mbed.h"
#include "C12832_lcd.h"

class Menu {

public:
    Menu( C12832_LCD& display, char** eintraege, int anzahl );
    int run();
    void draw();
    int update();

private:
    C12832_LCD& lcd;
    char** eintraege;
    int anzahl;
    int cursor;
    int oben;
    int zeilen;
    int zeilenhoehe;
    DigitalIn hoch;
    DigitalIn runter;
    DigitalIn mitte;
};

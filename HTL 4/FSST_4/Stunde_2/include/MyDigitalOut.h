#pragma once
#include "mbed.h"

class MyDigitalOut: public DigitalOut {

public:                     //acess specifer
    MyDigitalOut( PinName pin );
    void blink( int anzahl );
private:
    Ticker ticker;
    int zaehler;
    void umschalten();
};

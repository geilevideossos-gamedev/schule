#ifndef LED_H
#define LED_H

#include "mbed.h"

class Led {
public:
    Led(PinName pin);
    void umschalten();
    void blinken(EventQueue &queue, std::chrono::milliseconds takt);

private:
    DigitalOut ausgang;
};

#endif

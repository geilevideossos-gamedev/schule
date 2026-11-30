#ifndef TASTER_H
#define TASTER_H

#include "mbed.h"

class Taster {
public:
    Taster(PinName pin, EventQueue &queue, Callback<void()> aktion);

private:
    void flankeRauf();
    void flankeRunter();
    void gedrueckt();
    void losgelassen();

    InterruptIn eingang;
    EventQueue &queue;
    Timer t;
    std::chrono::microseconds letzteFlanke;
    Callback<void()> aktion;
};

#endif

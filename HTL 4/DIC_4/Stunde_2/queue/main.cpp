#include "mbed.h"

DigitalOut led1(LED1);
DigitalOut led2(LED2);
InterruptIn taster(p14, PullDown);

EventQueue queue;
Timer t;

std::chrono::microseconds letzteFlanke = 0us;

void blinken()
{
    led1 = !led1;
}

void gedrueckt()
{
    auto jetzt = t.elapsed_time();
    if (jetzt - letzteFlanke >= 20ms) {
        led2 = !led2;
    }
    letzteFlanke = jetzt;
}

void losgelassen()
{
    letzteFlanke = t.elapsed_time();
}

void flankeRauf()
{
    queue.call(gedrueckt);
}

void flankeRunter()
{
    queue.call(losgelassen);
}

int main()
{
    t.start();

    queue.call_every(300ms, blinken);
    taster.rise(&flankeRauf);
    taster.fall(&flankeRunter);

    queue.dispatch_forever();
}

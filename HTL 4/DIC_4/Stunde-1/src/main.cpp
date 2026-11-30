#include "mbed.h"

DigitalOut led1(LED1);
DigitalOut led2(LED2);
DigitalIn taster(p14, PullDown);

int main()
{
    Timer t;
    t.start();

    auto blinkZeit = t.elapsed_time();
    auto prellZeit = t.elapsed_time();

    int alt = taster;
    int stabil = alt;

    while (true) {
        auto jetzt = t.elapsed_time();

        if (jetzt - blinkZeit >= 300ms) {
            blinkZeit = jetzt;
            led1 = !led1;
        }

        int neu = taster;
        if (neu != alt) {
            alt = neu;
            prellZeit = jetzt;
        }

        if (jetzt - prellZeit >= 20ms && neu != stabil) {
            stabil = neu;
            if (stabil == 1) {
                led2 = !led2;
            }
        }
    }
}

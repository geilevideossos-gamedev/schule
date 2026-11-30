#include "mbed.h"

DigitalOut led1(LED1);
DigitalOut led2(LED2);
InterruptIn taster(p14, PullDown);

Ticker blinker;
Timeout prellTimer;

int stabil = 0;

void blinken()
{
    led1 = !led1;
}

void pruefen()
{
    int neu = taster.read();
    if (neu != stabil) {
        stabil = neu;
        if (stabil == 1) {
            led2 = !led2;
        }
    }
}

void flanke()
{
    prellTimer.attach(&pruefen, 20ms);
}

int main()
{
    stabil = taster.read();

    blinker.attach(&blinken, 300ms);
    taster.rise(&flanke);
    taster.fall(&flanke);

    while (true) {
        sleep();
    }
}

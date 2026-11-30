#include "mbed.h"
#include "Led.h"
#include "Taster.h"

EventQueue queue;

Led led1(LED1);
Led led2(LED2);

int main()
{
    led1.blinken(queue, 300ms);
    Taster taster(p14, queue, callback(&led2, &Led::umschalten));

    queue.dispatch_forever();
}

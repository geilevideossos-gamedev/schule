#include "Led.h"

Led::Led(PinName pin) : ausgang(pin)
{
}

void Led::umschalten()
{
    ausgang = !ausgang;
}

void Led::blinken(EventQueue &queue, std::chrono::milliseconds takt)
{
    queue.call_every(takt, callback(this, &Led::umschalten));
}

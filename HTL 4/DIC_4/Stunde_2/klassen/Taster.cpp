#include "Taster.h"

Taster::Taster(PinName pin, EventQueue &queue, Callback<void()> aktion)
    : eingang(pin, PullDown), queue(queue), letzteFlanke(0us), aktion(aktion)
{
    t.start();
    eingang.rise(callback(this, &Taster::flankeRauf));
    eingang.fall(callback(this, &Taster::flankeRunter));
}

void Taster::flankeRauf()
{
    queue.call(callback(this, &Taster::gedrueckt));
}

void Taster::flankeRunter()
{
    queue.call(callback(this, &Taster::losgelassen));
}

void Taster::gedrueckt()
{
    auto jetzt = t.elapsed_time();
    if (jetzt - letzteFlanke >= 20ms) {
        aktion();
    }
    letzteFlanke = jetzt;
}

void Taster::losgelassen()
{
    letzteFlanke = t.elapsed_time();
}

#include "mbed.h"
#include "C12832_lcd.h"
#include <chrono>
#include <cmath>

using namespace std::chrono;

#define TAKT_HZ 20000
#define F_MIN 50.0f
#define F_MAX 500.0f
const int size = 64;

static BufferedSerial pc(USBTX, USBRX, 115200);
FileHandle *mbed::mbed_override_console(int)
{
    return &pc;
}

class FastAnalogOut : public AnalogOut {
public:
    using AnalogOut::AnalogOut;

    void write_u16_isr(uint16_t wert)
    {
        analogout_write_u16(&_dac, wert);
    }
};

FastAnalogOut dac(p18);
AnalogIn pot2(p20);
Ticker takt;
C12832_LCD lcd;

uint16_t tab[size];
uint32_t phase = 0;
volatile uint32_t phasen_schritt = 0;

void takt_isr() {
    phase += phasen_schritt;
    dac.write_u16_isr(tab[phase >> 26]);
}

int main()
{
    for (int i = 0; i < size; i++) {
        float s = sinf(2.0f * 3.14159265f * i / size);
        tab[i] = (uint16_t)(32767.5f + 32767.0f * s);
    }

    lcd.set_auto_up(0);
    takt.attach(&takt_isr, 50us);

    int zaehler = 0;
    while (1) {
        float f = F_MIN + pot2.read() * (F_MAX - F_MIN);

        phasen_schritt = (uint32_t)(f / TAKT_HZ * 4294967296.0f);

        zaehler = zaehler + 1;
        if (zaehler >= 10)
        {
            zaehler = 0;
            lcd.cls();
            lcd.locate(0, 0);
            lcd.printf("Board 1: Signalg.");
            lcd.locate(0, 11);
            lcd.printf("Sinus f = %.1f Hz", f);
            lcd.locate(0, 22);
            lcd.printf("Pot 2: 50-500 Hz, p18");
            lcd.copy_to_lcd();
            printf("f = %.1f Hz\r\n", f);
        }
        ThisThread::sleep_for(50ms);
    }
}

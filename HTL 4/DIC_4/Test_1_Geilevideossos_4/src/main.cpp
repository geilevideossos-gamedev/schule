#include "mbed.h"
#include "C12832_lcd.h"
#include <chrono>

using namespace std::chrono;

#define MIN_AMPL 3000

static BufferedSerial pc(USBTX, USBRX, 115200);
FileHandle *mbed::mbed_override_console(int)
{
    return &pc;
}

class FastAnalogIn : public AnalogIn
{
public:
    using AnalogIn::AnalogIn;
    uint16_t read_u16_isr() {
        return analogin_read_u16(&_adc);
    }
};

FastAnalogIn ain(p17);
Ticker ticker;
Timer t;
C12832_LCD lcd;
DigitalOut led1(LED1);

volatile uint32_t flanken = 0;
volatile uint32_t flanke_zeit = 0;

volatile uint16_t min_wert = 0xFFFF;
volatile uint16_t max_wert = 0;

volatile uint16_t oben = 32768 + 3000;
volatile uint16_t unten = 32768 - 3000;

bool ist_oben = false;

void abtasten()
{
    uint16_t wert = ain.read_u16_isr();

    if(wert < min_wert) min_wert = wert;
    if(wert > max_wert) max_wert = wert;

    if(ist_oben == false && wert > oben)
    {
        ist_oben = true;
        flanke_zeit = (uint32_t)t.elapsed_time().count();
        flanken = flanken + 1;
    }
    else if(ist_oben == true && wert < unten)
    {
        ist_oben = false;
    }
}

void display(bool ok, float freq, float umin, float umax, uint32_t per)
{
    lcd.cls();
    lcd.locate(0, 0);
    lcd.printf("Board 2: Frequenzmessung");

    lcd.locate(0, 11);
    if(ok)
        lcd.printf("f = %.1f Hz", freq);
    else
        lcd.printf("f = --- (kein Signal)");

    lcd.locate(0, 22);
    lcd.printf("%.2f-%.2f V  %lu Per.", umin, umax, (unsigned long)per);
    lcd.copy_to_lcd();
}

int main()
{
    uint32_t alt_flanken = 0;
    uint32_t alt_zeit = 0;
    bool vorher_ok = false;

    lcd.set_auto_up(0);
    lcd.cls();
    lcd.copy_to_lcd();

    printf("\r\nBoard 2: Frequenzmessung an p17, Abtastrate 10 kHz\r\n");

    t.start();
    ticker.attach(&abtasten, 100us);

    while(1)
    {
        ThisThread::sleep_for(500ms);
        led1 = !led1;

        uint32_t anz, zeit;
        uint16_t mn, mx;

        {
            CriticalSectionLock lock;
            anz = flanken;
            zeit = flanke_zeit;
            mn = min_wert;
            mx = max_wert;
            min_wert = 0xFFFF;
            max_wert = 0;
        }

        uint32_t perioden = anz - alt_flanken;
        uint32_t dauer = zeit - alt_zeit;

        uint16_t ss;
        if(mx > mn)
            ss = mx - mn;
        else
            ss = 0;

        if(ss >= MIN_AMPL)
        {
            uint16_t mitte = mn + ss / 2;
            uint16_t hyst = ss / 10;

            CriticalSectionLock lock;
            oben = mitte + hyst;
            unten = mitte - hyst;
        }

        bool signal_da = false;
        if(ss >= MIN_AMPL && perioden > 0) signal_da = true;

        bool ok = false;
        if(signal_da && vorher_ok && dauer > 0) ok = true;

        float freq = 0;
        if(ok)
            freq = perioden * 1000000.0f / dauer;

        float umin = 0.0f;
        float umax = 0.0f;
        if(mx > mn)
        {
            umin = mn * 3.3f / 65535.0f;
            umax = mx * 3.3f / 65535.0f;
        }

        display(ok, freq, umin, umax, perioden);

        if(ok) {
            printf("f = %7.2f Hz  (%lu Perioden in %lu us)  U = %.2f..%.2f V\r\n", freq, (unsigned long)perioden, (unsigned long)dauer, umin, umax);
        } else {
            printf("kein Signal  (U = %.2f..%.2f V)\r\n", umin, umax);
        }

        alt_flanken = anz;
        alt_zeit = zeit;
        vorher_ok = signal_da;
    }
}

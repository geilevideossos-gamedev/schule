#include "mbed.h"
#include "C12832_lcd.h"

C12832_LCD lcd;
AnalogIn pot1(p19);
DigitalIn taster(p14, PullDown);
DigitalOut led1(LED1);

const int CODE[4] = {1, 2, 3, 4};

class Filter {
public:
    Filter(float b0, float b1, float a1);
    float calc_yn(float xn);

private:
    float m_b0;
    float m_b1;
    float m_a1;
    float m_w_alt;
};

Filter::Filter(float b0, float b1, float a1)
{
    m_b0 = b0;
    m_b1 = b1;
    m_a1 = a1;
    m_w_alt = 0;
}

float Filter::calc_yn(float xn)
{
    float wn = xn + m_a1 * m_w_alt;
    int yn = m_b0 * wn + m_b1 * m_w_alt;
    m_w_alt = wn;
    return yn;
}

int zifferLesen(float &potWert)
{
    potWert = 0.8f * potWert + 0.2f * pot1.read();
    int ziffer = (int)(potWert * 10);
    if (ziffer > 9) {
        ziffer = 9;
    }
    return ziffer;
}

void anzeigen(int eingabe[], int stelle, int ziffer)
{
    lcd.cls();
    lcd.locate(0, 0);
    lcd.printf("GESPERRT");
    lcd.locate(0, 10);
    lcd.printf("Stelle %d von 4", stelle + 1);
    lcd.locate(0, 20);
    lcd.printf("Code: ");
    for (int i = 0; i < stelle; i++) {
        lcd.printf("%d", eingabe[i]);
    }
    lcd.printf("%d", ziffer);
}

void meldung(const char *text)
{
    lcd.cls();
    lcd.locate(0, 10);
    lcd.printf("%s", text);
}

void entsperren()
{
    int eingabe[4];
    int stelle = 0;
    float potWert = pot1.read();
    int ziffer = zifferLesen(potWert);
    int alteZiffer = ziffer;
    int alterTaster = taster.read();

    Timer t;
    t.start();

    anzeigen(eingabe, stelle, ziffer);

    while (true) {
        ziffer = zifferLesen(potWert);
        int tasterJetzt = taster.read();

        if (ziffer != alteZiffer) {
            alteZiffer = ziffer;
            t.reset();
            anzeigen(eingabe, stelle, ziffer);
        }

        if (tasterJetzt == 1 && alterTaster == 0) {
            t.reset();
        }

        if (tasterJetzt == 0 && alterTaster == 1) {
            t.reset();
            eingabe[stelle] = ziffer;
            stelle++;

            if (stelle == 4) {
                bool richtig = true;
                for (int i = 0; i < 4; i++) {
                    if (eingabe[i] != CODE[i]) {
                        richtig = false;
                    }
                }
                if (richtig) {
                    return;
                }
                meldung("Falscher Code!");
                ThisThread::sleep_for(2s);
                stelle = 0;
                t.reset();
            }
            anzeigen(eingabe, stelle, ziffer);
        }
        alterTaster = tasterJetzt;

        if (stelle > 0 && t.elapsed_time() >= 10s) {
            meldung("Zeit abgelaufen!");
            ThisThread::sleep_for(1s);
            stelle = 0;
            t.reset();
            anzeigen(eingabe, stelle, ziffer);
        }

        ThisThread::sleep_for(20ms);
    }
}

int main()
{
    Timer laufzeit;
    laufzeit.start();

    led1 = 0;
    entsperren();
    led1 = 1;

    lcd.cls();
    lcd.locate(0, 0);
    lcd.printf("UNLOCKED");
    lcd.locate(0, 10);
    lcd.printf("Filter laeuft...");

    srand((unsigned int)laufzeit.elapsed_time().count());

    Filter filter(0.0615f, 0.0615f, 0.877f);

    printf("n\tx[n]\ty[n]\r\n");
    for (int n = 0; n < 100; n++) {
        int xn = rand() % 101;
        float yn = filter.calc_yn(xn);
        printf("%d\t%d\t%.3f\r\n", n, xn, yn);
    }

    lcd.locate(0, 20);
    lcd.printf("fertig");

    while (true) {
        ThisThread::sleep_for(1000ms);
    }
}


//filter geht nicht ganz der rest schon
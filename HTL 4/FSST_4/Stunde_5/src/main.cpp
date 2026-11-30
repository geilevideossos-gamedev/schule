#include "mbed.h"

BufferedSerial pc(USBTX, USBRX, 9600);
BusOut leds(LED1, LED2, LED3, LED4);

const char code[] = "4711";
int richtige = 0;
bool unlocked = false;


void sperren()
{
    richtige = 0;
    leds = 0b1111;
}

void pruefeZeichen(char c)
{
    if (c == code[richtige]) {
        richtige++;
        leds = 0b1111 << richtige;
    }
    else {
        sperren();
    }

    if(richtige == 4){
        unlocked = true;
    }
}

int main()
{
    pc.set_blocking(false);
    sperren();

    Timer timeout;
    Timer blink;
    timeout.start();
    blink.start();

    char c;

    while (1) {
        if (unlocked) {
            if (blink.elapsed_time() >= 500ms) {
                leds = !leds;
                blink.reset();
            }
        }
        else {
            if (pc.read(&c, 1) > 0 && c != '\r' && c != '\n') {
                pruefeZeichen(c);
                timeout.reset();
                blink.reset();
            }

            if (richtige > 0 && timeout.elapsed_time() >= 10s) {
                sperren();
            }
        }
    }
}
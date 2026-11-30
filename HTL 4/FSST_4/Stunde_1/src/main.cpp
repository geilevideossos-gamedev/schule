#include "mbed.h"

BufferedSerial pc(USBTX, USBRX, 9600);
DigitalOut led(LED1); // "led1" is a instaz (a object)  of the class DigitalOut
 


int main()
{
    pc.set_blocking(false);  

    printf("Hello World\n");

    Timer blink;
    blink.start();

    while (true) {

        if (blink.elapsed_time() >= 500ms) { // time beetwen switches (blinks)
            led = !led; // switches led from 1 to 0
            blink.reset();
        }
    }
}

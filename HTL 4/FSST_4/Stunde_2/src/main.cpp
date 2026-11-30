/*

    Vererbung C++

    Beispiel: "Erweiterung" von besteheden Klassen um neue/eigene Funktionen zu implimentieren 

    Es gibt die Klasse "Digitalout" 
    DigitalOut hat keine "blink - Funktion" --> neue Klasse, die wie Digitalout funktioniert aber auhc eine blink funktion "hat".

    Name: "myDigitalOut" - Klasse: ist ein (" is-a") DigitalOut - Klasse --> vererbung (wrapper = has - a)

    implementierung #1: write + sleeps --> nicht optimal da blockieren 

    implimentierung #2: threads -->nicht optimal 

    implimentierung #3: Die Klasse "kümmert sich selbst darum das blinken klappt"


*/

#include "mbed.h"
#include "MyDigitalOut.h"



int main()
{
    MyDigitalOut led( LED1 );
    MyDigitalOut led3( LED3 );

    led.blink( 3 );
    led3.blink( 5 );

    while (true) {
    }
}
#include "MyDigitalOut.h"

MyDigitalOut::MyDigitalOut( PinName pin ) : DigitalOut( pin )
{
    zaehler = 0;
}

void MyDigitalOut::blink( int anzahl )
{
    zaehler = anzahl * 2;
    write( 0 );
    ticker.attach( callback( this, &MyDigitalOut::umschalten ), 500ms );
}

void MyDigitalOut::umschalten()
{
    write( !read() );
    zaehler--;

    if (zaehler <= 0) {
        ticker.detach();
    }
}

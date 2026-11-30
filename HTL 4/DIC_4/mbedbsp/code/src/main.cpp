#include <mbed.h>
DigitalOut led1(LED1);
DigitalOut led2(LED2);
DigitalOut led3(LED3);
DigitalOut led4(LED4);

BufferedSerial pc(USBTX, USBRX,9600);
int main()
{
    led1 = led2 = led3 = led4 = 1;
    Timer t;
    int reihenfolge = 0;
    int code[4] = {5,4,9,2};
    char c;
    int code_eingegeben = NULL;
    char code_ausgabe[] = "Code eingeben: ";
    t.start();

    
    
    while(reihenfolge <4)
    {
        if(reihenfolge > 0 && t.elapsed_time() >10s)
        {
            
          led1 = led2 = led3 = led4 = 1;
           reihenfolge = 0;
        code_eingegeben = NULL;
            t.stop();
           t.reset();
        }

      if(!pc.readable())
      {    
        ThisThread::sleep_for(10ms);
        continue;
      }
      pc.write(code_ausgabe, strlen(code_ausgabe));
        pc.read(&c, 1);
        code_eingegeben = c - '0'; 
        
    if(code[reihenfolge] == code_eingegeben)
    {
        if(reihenfolge == 0)
        {
            led1 = 0;
        }
        if(reihenfolge == 1)
        {
            led2 = 0;
        }
        if(reihenfolge == 2)
        {
            led3 = 0;
        }
        if(reihenfolge == 3)
        {
            led4 = 0;
            reihenfolge = 0;
        }

        reihenfolge++;
        t.reset();
        t.start();

    }
    else
    {
        led1 = led2 = led3 = led4 = 1;
        reihenfolge = 0;
        code_eingegeben = NULL;
        t.stop();
        t.reset();
    }
   }



 
}
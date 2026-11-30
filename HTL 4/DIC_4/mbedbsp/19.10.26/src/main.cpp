#include <mbed.h>
#include "C12832_lcd.h"

DigitalIn down(p12);
DigitalIn up(p15);
DigitalIn center(p14);
DigitalIn links(p13);

void item_clicked(int item, char* menu[], C12832_LCD &lcd){
    printf("Item %s clicked\n", menu[item]);
    
    lcd.cls();
    lcd.locate(16, 0);
    lcd.printf("You selected: %s", menu[item]);

    while(1)
    {
        if(links.read() == 1)
        {
            lcd.cls();
            break;
        }
    }
}
void set_menue(int item, char* menu[], C12832_LCD &lcd, int x)
{
 while(1){
        if(down.read() == 0){
            item =item -1;
            ThisThread::sleep_for(100ms);
        }
        if(up.read() == 0){
           item = item +1;
            ThisThread::sleep_for(100ms);
        }
        if(item == 0)
        {
            lcd.locate(x, 0);
            lcd.printf("> %s", menu[item]);
        }
        else{
            lcd.locate(x, 0);
            lcd.printf("  %s", menu[0]);
        }
        if(item == 1)
        {
            lcd.locate(x, 8);
            lcd.printf("> %s", menu[item]);
        }
        else{
            lcd.locate(x, 8);
            lcd.printf("  %s", menu[1]);
        }
        if(item == 2)
        {
            lcd.locate(x, 16);
            lcd.printf("> %s", menu[item]);
        }
        else{
            lcd.locate(x, 16);
            lcd.printf("  %s", menu[2]);
        }
        if(item == 3)
        {
            lcd.locate(x, 24);
            lcd.printf("> %s", menu[item]);
        }
        else{
            lcd.locate(x, 24);
            lcd.printf("  %s", menu[3]);
        }
        if(item >3){
            item = 0;
        }
        if(item < 0){
            item = 3;
        }
        if(center.read() == 1){
            item_clicked(item, menu, lcd);
            ThisThread::sleep_for(100ms);

        }
    }
}

int main(){

    char* menu[] = {"Option 1", "Option 2", "Option 3", "Exit"};
    int item = 0;
        C12832_LCD lcd;
        lcd.cls();
        int x = 0;
        int y = 0;
        lcd.locate(x, y);
        lcd.set_font((unsigned char*)Small_6);
        for(int i = 0; i < 4; i++){
            lcd.printf("%s", menu[i]);
            lcd.locate(x, y += 8);
        }
        set_menue(item, menu, lcd, x);
       
}   
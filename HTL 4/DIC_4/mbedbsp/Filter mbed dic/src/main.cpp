#include "AVG3.h"
#include "mbed.h"
#include "MMA7660.h"
#include "C12832_lcd.h"

MMA7660 acc(p28, p27);
C12832_LCD lcd;

int main() {
  AVG3 AVG3_x;
  AVG3 AVG3_y;
  lcd.cls();
  while (true) {
         lcd.cls();
        auto pixel_x = acc.x() *128;
        auto pixel_y = acc.y() * 32;

        if(pixel_x > 64) pixel_x = 64;
        if(pixel_x < -64) pixel_x = -64;
        if(pixel_y > 16) pixel_y = 16;
        if(pixel_y < -16) pixel_y = -16;

        AVG3_x.addValue(pixel_x);
        AVG3_y.addValue(pixel_y);
        
        lcd.circle(- pixel_x +64, pixel_y+16, 2, 1);

        lcd.circle(- AVG3_x.getAVG3() +64 , AVG3_y.getAVG3() +8 , 2, 1);
        
       ThisThread::sleep_for(20ms);
    
  }
}
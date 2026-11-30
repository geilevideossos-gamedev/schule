#include "mbed.h"

#ifndef LM75B_H
#define LM75B_H

 
//Adresse des Sensors am Application Board
#define    LM75B_ADDR 0x90
 
//Register
#define    LM75B_Conf        0x01
#define    LM75B_Temp        0x00
#define    LM75B_Tos         0x03
#define    LM75B_Thyst       0x02

//Operation mode
#define    LM75B_NORMAL      0x00
#define    LM75B_SHUTDOWN    0x01

//Os
#define    LM75B_OS_COMP     0x00
#define    LM75B_OS_INT      (0x01 << 1)

#define    LM75B_OS_POL_HIGH (0x00 << 2)
#define    LM75B_OS_POL_LOW  0x01

#define    LM75B_OS_FAULT_1  0x00
#define    LM75B_OS_FAULT_2  (0x01 << 3)
#define    LM75B_OS_FAULT_4  (0x10 << 3)
#define    LM75B_OS_FAULT_6  (0x11 << 3)

class LM75B {
public:
    LM75B(PinName sda, PinName scl);
    
    float read();
    
    void set_threshold(float temp);
    void set_hysteresis(float temp);
    
    void set_config(int value);
    int read_config(int value = -1);
    
    float get_threshold();
    float get_hysteresis();
    
private:
    I2C i2c;
};

#endif
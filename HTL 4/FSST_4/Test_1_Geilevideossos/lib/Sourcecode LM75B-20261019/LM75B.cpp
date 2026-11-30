#include "LM75B.h"

LM75B::LM75B(PinName sda, PinName scl) : i2c(sda, scl) {
   set_config(LM75B_NORMAL);
}

float LM75B::read() {
    char data[2];
    data[0] = LM75B_Temp;
    data[1] = 0;
   
    i2c.write( LM75B_ADDR, data, 1, 1); // Send command string
    i2c.read( LM75B_ADDR, data, 2); // Read data from Temp Register 
    return (float)((data[0]<<8)| data[1]) / 256.0;
}

void LM75B::set_config(int data) {
    char cmd[2] ;
    cmd[0] = LM75B_Conf ;
    cmd[1] = data ;
    i2c.write(LM75B_ADDR, cmd, 2) ;
}

int LM75B::read_config(int value) {
    char config ;
    char cmd  = LM75B_Conf;
    i2c.write(LM75B_ADDR, &cmd, 1, 1) ;
    i2c.read(LM75B_ADDR, &config, 1) ;
    
    if (value == -1)
        return config;
    
    return value == (config & value);
}
    
void LM75B::set_threshold(float temp) {
    if (temp < -55.0)
        temp = -55.0;
    else if (temp > 125.0)
        temp = 125.0;
 
    short value = temp;
    value <<= 8;
    
    char cmd[3];
    cmd[0] = LM75B_Tos;
    cmd[1] = value >> 8;
    cmd[2] = value;
    
    i2c.write(LM75B_ADDR, cmd, 3);
}

void LM75B::set_hysteresis(float temp) {
    if (temp < -55.0)
        temp = -55.0;
    else if (temp > 125.0)
        temp = 125.0;
 
    short value = temp;
    value <<= 8;
    
    char cmd[3];
    cmd[0] = LM75B_Thyst;
    cmd[1] = value >> 8;
    cmd[2] = value;
    
    i2c.write(LM75B_ADDR, cmd, 3);
}
    
float LM75B::get_threshold() {
    short value;
    
    char buff[2];
    buff[0] = LM75B_Tos;
    i2c.write(LM75B_ADDR, buff, 1, 1);
    i2c.read(LM75B_ADDR, buff, 2);
    
    value =  ((buff[0] << 8) | buff[1]);
    return (float)value / 256.0f;
}

float LM75B::get_hysteresis() {
    short value;
    
    char buff[2];
    buff[0] = LM75B_Thyst;
    i2c.write(LM75B_ADDR, buff, 1, 1);
    i2c.read(LM75B_ADDR, buff, 2);
    
    value =  ((buff[0] << 8) | buff[1]);
    return (float)value / 256.0f;
}

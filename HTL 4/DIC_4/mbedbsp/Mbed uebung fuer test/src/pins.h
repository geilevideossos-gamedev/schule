#pragma once
#include "mbed.h"

// ---- Pinbelegung mbed Application Board (laut Aufdruck) ----
// LCD C12832A1Z
#define LCD_MOSI   p5
#define LCD_RESET  p6
#define LCD_SCK    p7
#define LCD_A0     p8
#define LCD_NCS    p11
// Zigbee (XBee) / WiFi (RN-XV)
#define XB_TX      p9
#define XB_RX      p10
#define XB_STATUS  p29
#define XB_NRESET  p30
// Joystick
#define JOY_DOWN   p12
#define JOY_LEFT   p13
#define JOY_CENTER p14
#define JOY_UP     p15
#define JOY_RIGHT  p16
// Analog
#define ANALOG_IN  p17
#define ANALOG_OUT p18
#define POT1       p19
#define POT2       p20
// PWM
#define PWM1       p21
#define PWM2       p22
// RGB-LED (aktiv low: 1.0 = aus)
#define LED_RED    p23
#define LED_GREEN  p24
#define LED_BLUE   p25
// Lautsprecher
#define SPEAKER    p26
// I2C
#define I2C_SCL    p27
#define I2C_SDA    p28
#define ACC_ADDR   0x98   // MMA7660 (8-bit Adresse)
#define TEMP_ADDR  0x90   // LM75B (8-bit Adresse; auf dem Board steht ca. 0x90 - ggf. anpassen)

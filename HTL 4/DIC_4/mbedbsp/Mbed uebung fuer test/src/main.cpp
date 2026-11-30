#include "mbed.h"
#include "pins.h"
#include "lcd.h"

BufferedSerial pc(USBTX, USBRX, 9600);          // USB-Konsole
BufferedSerial xbee(XB_TX, XB_RX, 9600);        // Zigbee / WiFi Modul
DigitalIn xbStatus(XB_STATUS);
DigitalOut xbReset(XB_NRESET);

DigitalIn joyUp(JOY_UP), joyDown(JOY_DOWN), joyLeft(JOY_LEFT),
          joyRight(JOY_RIGHT), joyCenter(JOY_CENTER);

AnalogIn  ain(ANALOG_IN), pot1(POT1), pot2(POT2);
AnalogOut aout(ANALOG_OUT);
PwmOut    pwm1(PWM1), pwm2(PWM2);
PwmOut    ledR(LED_RED), ledG(LED_GREEN), ledB(LED_BLUE);
PwmOut    speaker(SPEAKER);
I2C       i2c(I2C_SDA, I2C_SCL);
Lcd       lcd;

// --- MMA7660 Beschleunigungssensor ---
static void accInit() {
    char d[2] = {0x07, 0x01};      // MODE-Register: aktiv
    i2c.write(ACC_ADDR, d, 2);
}
static bool accRead(int &x, int &y, int &z) {
    char reg = 0x00, v[3];
    if (i2c.write(ACC_ADDR, &reg, 1, true)) return false;
    if (i2c.read(ACC_ADDR, v, 3)) return false;
    int a[3];
    for (int i = 0; i < 3; i++) {
        if (v[i] & 0x40) return false;          // Wert ungueltig
        a[i] = v[i] & 0x3F; if (a[i] > 31) a[i] -= 64;
    }
    x = a[0]; y = a[1]; z = a[2];
    return true;
}

// --- LM75B Temperatur in 1/10 Grad ---
static bool tempRead(int &tenths) {
    char reg = 0x00, v[2];
    if (i2c.write(TEMP_ADDR, &reg, 1, true)) return false;
    if (i2c.read(TEMP_ADDR, v, 2)) return false;
    int raw = ((v[0] << 8) | (uint8_t)v[1]) >> 5;   // 11 Bit
    if (raw & 0x400) raw -= 2048;
    tenths = raw * 125 / 100;                       // 0.125 Grad/LSB
    return true;
}

static void beep(int hz, int ms) {
    speaker.period(1.0f / hz);
    speaker = 0.5f;
    ThisThread::sleep_for(chrono::milliseconds(ms));
    speaker = 0.0f;
}

int main() {
    xbReset = 0; ThisThread::sleep_for(chrono::milliseconds(10)); xbReset = 1;     // Modul zuruecksetzen

    i2c.frequency(100000);
    accInit();
    lcd.init();

    pwm1.period_us(1000); pwm2.period_us(1000);
    ledR.period_us(1000); ledG.period_us(1000); ledB.period_us(1000);
    ledR = ledG = ledB = 1.0f;                 // aus (aktiv low)

    char demo[] = "mbed Application Board Demo\r\n";
    pc.write(demo, strlen(demo));
    beep(1000, 100);

    Timer t; t.start();
    int lastXb = 0, rxCount = 0, sawtooth = 0;
    char line[32];

    while (true) {
        // Eingaenge
        int tt = 0, x = 0, y = 0, z = 0;
        bool tOk = tempRead(tt), aOk = accRead(x, y, z);
        int p1 = (int)(pot1.read() * 100), p2 = (int)(pot2.read() * 100);
        int ainMv = (int)(ain.read() * 3300);

        // Ausgaenge
        pwm1 = pot1.read();                    // Pot1 -> PWM1
        pwm2 = pot2.read();                    // Pot2 -> PWM2
        sawtooth = (sawtooth + 1) % 100;
        aout = sawtooth / 100.0f * 0.9f;       // Saegezahn auf DAC (p18)
        if (aOk) {                             // Neigung -> RGB-LED
            ledR = 1.0f - fabsf((float)x) / 32.0f;
            ledG = 1.0f - fabsf((float)y) / 32.0f;
            ledB = 1.0f - fabsf((float)z) / 32.0f;
        }

        // Joystick
        const char *joy = "-";
        if (joyUp) joy = "UP"; else if (joyDown) joy = "DOWN";
        else if (joyLeft) joy = "LEFT"; else if (joyRight) joy = "RIGHT";
        else if (joyCenter) joy = "CENTER";
        if (joyCenter) beep(2000, 50);

        // XBee: alle 5 s senden, Empfang zaehlen
        char hello[] = "Hallo vom mbed!\r\n";
        if (t.read() - lastXb >= 5) { lastXb = (int)t.read(); xbee.write(hello, strlen(hello)); }
        char c;
        while (xbee.readable()) {
            if (xbee.read(&c, 1) > 0) {
                pc.write(&c, 1);
                rxCount++;
            }
        }

        // LCD
        lcd.clear();
        snprintf(line, sizeof line, "T:%d.%dC P1:%d P2:%d", tt / 10, abs(tt % 10), p1, p2);
        lcd.print(0, 0, tOk ? line : "TEMP FEHLER");
        snprintf(line, sizeof line, "X:%d Y:%d Z:%d", x, y, z);
        lcd.print(1, 0, aOk ? line : "ACC FEHLER");
        snprintf(line, sizeof line, "AIN:%dMV JOY:%s", ainMv, joy);
        lcd.print(2, 0, line);
        snprintf(line, sizeof line, "XB:%s RX:%d", xbStatus ? "OK" : "--", rxCount);
        lcd.print(3, 0, line);
        lcd.update();

        ThisThread::sleep_for(chrono::milliseconds(100));
    }
}

#include <mbed.h>


/*
int main()
{
    // Referenzen in C++
    int temperature = 25;
    int t2 = 50;

    // temp ist eine Referenz => es ist die Variable temperrature
    // Sie muss bei der Dekleration auch zugewiesen werden.
    // Danach ist sie nicht mehr veränderbar

    int& temp = temperature; 
    temp = 30;
    temp = t2;

    printf("temperature = %d\n",temperature);
}
*/

class Sensor{
public:
    Sensor(){
        printf("Sensor()\n");
    }

    virtual float read(){
        printf("read von Sensor\n");
        return 23.7;
    }

    virtual float read_virtual() = 0; //Virtuelle Funktion, die überladen werden MUSS (-> abstrakte  classe)
};

class TempSensor : public  Sensor
{
    public:
        TempSensor(){
            printf("TempSensor()\n");
        }
        
    // Die FUnktion read kann muss baernicht überladen werden 
    float read() override { // override sagt folgedes:check bitte, ob es diese Fkt in der bassiklasse überhaubt gibt.
        printf("read  vom TempSensor\n");
        return 13.2; //ohne retunr = undefined behavor akak schlecht

    }

    float read_virtual () override{
        printf("Read_virtual TempSensor\n");
        return 0;
    }
};

class LageSensor: public Sensor
{
public:
    LageSensor(){
        printf("LageSensor()\n");
    }
    // Die FUnktion read kann muss baernicht überladen werden 
    float read() override { // override sagt folgedes:check bitte, ob es diese Fkt in der bassiklasse überhaubt gibt.
        printf("read  vom TempSensor\n");
        return 13.2; //ohne retunr = undefined behavor akak schlecht

    }

    float read_virtual () override{
        printf("Read_virtual LageSensor\n");
        return 0;
    }
};

int main()
{

    TempSensor t1;
    LageSensor t2;

    Sensor* sensorArray[] = {&t1, &t2};

    float rat = t1.read();
    printf("rat = %f\n", rat);

    for (int i = 0; i < 2; i++){
        sensorArray[i]->read();
    }

    while(1){
        ThisThread::sleep_for(1000ms);
    }

    return 0;
}

//desturctor bla bla ich hab kein plan
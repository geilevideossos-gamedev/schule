#include "AVG3.h"

AVG3::AVG3(){
    for(int i = 0; i<3; i++)
    {
        list[i] = 0;
    }
}


void AVG3::addValue(float value){
    for(int i = 2; i >= 0; i--){

        list[i] = list[i-1];
    }
    list[0] = value;
}

float AVG3::getAVG3(){
    float s = 0;
    for(int i = 0; i < 3; i++)
    {
        s += list[i];
    }
    return (s/3);
}
void AVG3::reset(){
    for(int i = 0; i<3; i++)
    {
        list[i] = 0;
    }
}

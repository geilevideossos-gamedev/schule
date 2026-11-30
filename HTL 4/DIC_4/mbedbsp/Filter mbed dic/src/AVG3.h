#pragma once

class AVG3{
    public:
    
    AVG3();
    void addValue(float value);
    float getAVG3();
    void reset();
    private: 
    float list[3];
};